import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
    Image,
    FlatList,
    // Animated,
    Dimensions,
    Platform,
    PermissionsAndroid,
    Alert
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
// import DGPopupView from './common/DGPopupView';
// import DGFavorites from './common/DGFavorites';
import DGDraggableView from './common/DGDraggableView';
// import LoadingPopup from './common/LoadingPopup';
// import DGText from './common/DGText';
// import DGTextInput from './common/DGTextInput';
// import DGFavorites from './common/DGFavorites';
import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';

import { Marker, Callout } from 'react-native-maps';
import ClusteredMapView from 'react-native-maps-super-cluster'
// import withNavigationFocus from 'react-navigation/src/views/withNavigationFocus';

let { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;
// const LATITUDE_DELTA = 0.0922;
const LATITUDE_DELTA = 0.2;  // Higher numbers zoom out.
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
// const ZOOMED_LATITUDE_DELTA = 0.001;
const ZOOMED_LATITUDE_DELTA = 0.01; // zomm level when the user clicks my location button
const ZOOMED_LONGITUDE_DELTA = ZOOMED_LATITUDE_DELTA * ASPECT_RATIO;

const ITEM_WIDTH = 200;

export default class StoreMap extends React.Component {

    state = {
        region: {
            latitude: 37.56650, // center of seoul latitude
            // latitude: 37.485789,  // To move the map view a little higher, we use a point a little south of typical Seoul center.
            longitude: 126.9780,
            latitudeDelta: LATITUDE_DELTA,
            longitudeDelta: LONGITUDE_DELTA,
        },
        pins: [],
        refreshing: false,
        refreshToggle: false,
        searchStr: "",
        filterVisible: false,
        focusedItem: 1,
        // currLocationOpacity: new Animated.Value(1),
    }

    blurListener = null;
    focusListener = null;
    locationWatcher = null;
    map = null;

    componentDidMount() {
        Config.log(3, "StoreMap: componentDidMount.");

        // Listen for any changes in the templates list.
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);  // Can't use an anonymous arrow function here, since we need the reference to remove, later.

        this.blurListener = this.props.navigation.addListener('willBlur', () => {
            Config.log(3, "StoreMap: willBlur.");
            if (this.locationWatcher !== null) {
                // Config.log(5, "StoreMap: willBlur: clearing out the locationWatcher:", this.locationWatcher);
                navigator.geolocation.clearWatch(this.locationWatcher);
                navigator.geolocation.stopObserving();
                this.locationWatcher = null;
            }
        });

        this.focusListener = this.props.navigation.addListener('didFocus', () => {
            Config.log(3, "StoreMap: didFocus. Config.lat: ", Config.lat, "lon: ", Config.lon);

            // Moved this part to renderMyLocationButton
            // this.locationWatcher = navigator.geolocation.watchPosition(
            //     (position) => {
            //         Config.log(5, "StoreMap: watchPosition: position:", position);
            //         // Update the app's copies of the lat/lon.
            //         Config.lat = position.coords.latitude;
            //         Config.lon = position.coords.longitude;

            //         // Update the map.
            //         // this.setState({
            //         //     region: {
            //         //         latitude: position.coords.latitude,
            //         //         longitude: position.coords.longitude,
            //         //         latitudeDelta: LATITUDE_DELTA,
            //         //         longitudeDelta: LONGITUDE_DELTA,
            //         //     }
            //         // });

            //     },
            //     (error)=>{
            //         Config.log(1, "StoreMap: watchPosition: error:", error);
            //         // this.handleLocationError(error)
            //     }
            // );
            if (Config.newLat !== 0 && Config.newLon !== 0 && this.map) {
                this.map.getMapRef().animateToRegion({
                    latitude: Config.newLat,
                    longitude: Config.newLon,
                    latitudeDelta: ZOOMED_LATITUDE_DELTA,
                    longitudeDelta: ZOOMED_LONGITUDE_DELTA,
                }, 1000);
                Config.newLat = 0;
                Config.newLon = 0;
                // console.log("RESETTED latlon to 0:", Config.newLat, Config.newLon)
            }
            // else if (this.map && Config.newLat === 0 && Config.newLon === 0) {
            //     this.map.getMapRef().animateToRegion({
            //         latitude: Config.lat,
            //         longitude: Config.lon,
            //         latitudeDelta: ZOOMED_LATITUDE_DELTA,
            //         longitudeDelta: ZOOMED_LONGITUDE_DELTA,
            //     }, 1000);
            // }

        });

        Config.log(5, "StoreMap: didFocus: locationWatcher:", this.locationWatcher);

        this.generatePoints();

        // this.pulseCurrLocation(0);
    }

    // pulseCurrLocation(direction) {
    //     Animated.timing(this.state.currLocationOpacity, {
    //         toValue: direction,
    //         duration: 500,
    //         useNativeDriver: true,
    //     })
    //         .start(() => {
    //             if (direction === 1) this.pulseCurrLocation(0);
    //             else this.pulseCurrLocation(1);
    //         });
    // }

    componentWillUnmount() {
        Config.log(3, "StoreMap: componentWillUnmount.");
        if (this.locationWatcher !== null) navigator.geolocation.clearWatch(this.locationWatcher);

        this.blurListener.remove();
        this.focusListener.remove();

        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);  // Should be the same function and reference as when it was added, prior.
    }

    refreshList = () => {
        Config.log(3, "StoreMap: refreshList.");

        this.setState({ refreshing: true, });  // Start the spinner!
        // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!

        Config.filterSearch = Config.filterSearch.trim();
        ApiConn.getStores([]);  // Get new list of uploads from the API server!
    }

    offersUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "StoreMap: offersUpdatedHandler: handler: List updated.");

        this.generatePoints();

        this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
        // this.map.forceUpdate();  // Force map to redraw. (Kludgy.)
    }

    generatePoints = () => {
        Config.log(3, "StoresMap: generatePoints.");
        let allPoints = [];
        Config.allOffers.map((thisItem, index) => {
            allPoints.push({
                itemIdx: index,
                id: thisItem.store_id,
                name: Config.i18nName(thisItem.store_name),
                type: thisItem.store_type,
                numOffers: thisItem.offer_qty,
                postalAddress: thisItem.postal_address,
                location: {
                    latitude: parseFloat(thisItem.lat),
                    longitude: parseFloat(thisItem.lon),
                }
            });
        });

        this.setState({ pins: allPoints, });
    }

    onRegionChange = (inRegion) => {
        Config.log(3, "StoresMap: onRegionChange.");
        // this.state.region.setValue(region);
        this.setState({ region: inRegion, });
    }

    filterPressed = () => {
        Config.log(3, "StoresMap: filterPressed.");

        this.setState({ filterVisible: true });
    }

    closeFilter = (inFilters) => {
        Config.log(3, "StoresMap: closeFilter.");

        // this.allFilters = inFilters;

        this.setState({ filterVisible: false, refreshing: true, });

        // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!
        ApiConn.getStores([]);  // Get new list of uploads from the API server!
    }

    markerClick(pin) {
        Config.log(3, "StoresMap: markerClick.");
        Config.log(5, "StoresMap: markerClick: pin", pin);

        this.setState({ focusedItem: pin.id, refreshToggle: !this.state.refreshToggle, });

        // this.flatListRef.scrollToIndex({ animated: true, index: pin.itemIdx, viewOffset: 0, viewPosition: 0.5 });
    }

    viewabilityConfig = { itemVisiblePercentThreshold: 75, };
    onViewableItemsChanged = ({ viewableItems, changed }) => {
        Config.log(3, "StoresMap: onViewableItemsChanged.");
        Config.log(5, "StoresMap: onViewableItemsChanged: viewableItems:", viewableItems);
        // Config.log(5, "StoresMap: onViewableItemsChanged: changed", changed);

        const newRegion = {
            latitude: parseFloat(viewableItems[0].item.lat),
            longitude: parseFloat(viewableItems[0].item.lon),
            latitudeDelta: ZOOMED_LATITUDE_DELTA,
            longitudeDelta: ZOOMED_LONGITUDE_DELTA,
        }

        // Config.log(5, "StoresMap: onViewableItemsChanged: this.map:", this.map);

        // Config.log(5, "StoresMap: onViewableItemsChanged: animateToRegion newRegion:", newRegion);
        this.map.getMapRef().animateToRegion(newRegion, 500);
    }

    focusMapToUserPosition(){
        if (this.locationWatcher !== null) {
            // Config.log(5, "StoreMap: willBlur: clearing out the locationWatcher:", this.locationWatcher);
            navigator.geolocation.clearWatch(this.locationWatcher);
            navigator.geolocation.stopObserving();
            this.locationWatcher = null;
        }
        this.locationWatcher = navigator.geolocation.watchPosition(
            (position) => {
                // Update the app's copies of the lat/lon.
                Config.lat = position.coords.latitude;
                Config.lon = position.coords.longitude;
                const newRegion = {
                    latitude: Config.lat,
                    longitude: Config.lon,
                    latitudeDelta: ZOOMED_LATITUDE_DELTA,
                    longitudeDelta: ZOOMED_LONGITUDE_DELTA,
                };
                setTimeout(() => this.map.mapview.animateToRegion(newRegion, 500), 10);
            },
            (error)=>{
                Config.log(1, "StoreMap: focusMapToUserPosition: CATCH:", error);
                this.handleLocationError(error)
            }
        );
    }

    async startWatchPosition(){
        if(Platform.OS==='android'){
            // If you try to access user's location when you don't have a permission,
            // the app sometimes crashes on Android. Check if you have the permission first.
            const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                this.focusMapToUserPosition()
            } else {
                this.promptForLocationPermission()
            }
        }else{
            // If the os is IOS, just try to access the user's location.
            this.focusMapToUserPosition()           
        }
    }

    renderMyLocationButton() {
        return (
            <TouchableOpacity
                style={styles.myLocationWrapper}
                onPress={()=>{
                    // start watching user's position when he clicks the GPS button
                    this.startWatchPosition()
                }}
            >
                <DGText style={styles.myLocationIcon}>{'\uf05b'}</DGText>
            </TouchableOpacity>
        );
    }

    renderCluster = (cluster, onPress) => {
        Config.log(5, "StoresMap: renderCluster: cluster:", cluster);
        // You can use pointCount to calculate cluster size scaling and apply it to "style" prop?

        return (
            <Marker identifier={`cluster-${cluster.clusterId}`} coordinate={cluster.coordinate} onPress={onPress}>
                <View style={styles.clusterContainer}>
                    <Text style={styles.clusterText}>{cluster.pointCount}</Text>
                </View>
            </Marker>
        );
    }

    renderMarker = (pin) => {
        Config.log(5, "StoresMap: renderMarker: pin:", pin);
        let thisIcon = null;
        // if (pin.numOffers > 0) availOffersPin = styles.pinMarkerWrapperEnabled;
        if (pin.numOffers === 0) {
            thisIcon = (
                <View style={[styles.pinMarkerWrapper, styles.pinMarkerWrapperDisabled]}>
                    <Image style={styles.pinMarkerNoOffersIcon} source={Config.images.filterIconPinNoOffers} resizeMode='contain' />
                </View>
            );
        }
        else {
            thisIcon = (
                <View style={styles.pinMarkerWrapper}>
                    <Image style={styles.pinMarkerIcon} source={Config.images.filterIconPin} resizeMode='contain' />
                    <DGText style={styles.pinMarkerIconText}>{pin.numOffers}</DGText>
                </View>
            );
        }
        // if (pin.numOffers > 0) thisIcon = Config.images["filterIcon-" + pin.type + "-enabled"];
        // else thisIcon = Config.images["filterIcon-" + pin.type];

        let iosCallOut = null;
        if (Platform.OS === 'ios') {
            iosCallOut = (
                <Callout
                    style={styles.pinCallout}
                    onPress={() => { this.props.navigation.navigate("StoreOffers", { store_id: pin.id, }); }}
                >
                    <View>
                        <DGText style={styles.pinCalloutTitle}>{pin.name}</DGText>
                        {/* {(pin.postalAddress && pin.postalAddress !== "") ? <DGText style={styles.pinCalloutText}>{pin.postalAddress}</DGText> : null} */}
                        <DGText style={styles.pinCalloutText}>{pin.numOffers} {Config.i18n("storeOffers")}</DGText>
                    </View>
                </Callout>
            );
        }

        return (
            <Marker
                key={pin.id}
                title={pin.name}
                description={pin.numOffers + " " + Config.i18n("storeOffers")}
                coordinate={pin.location}
                // pinColor={Styles.colors.textBlue}
                onPress={() => this.markerClick(pin)}
                onCalloutPress={() => { if (Platform.OS === 'ios') return; else { this.props.navigation.navigate("StoreOffers", { store_id: pin.id, }); } }}
            >
                {thisIcon}
                {iosCallOut}
                {/* <Callout style={styles.pinCallout}>
                    <View style={styles.pinCalloutText}>
                        <DGText style={styles.pinCalloutTitle}>{pin.name}</DGText>
                        {(pin.postalAddress && pin.postalAddress !== "") ? <DGText style={styles.pinCalloutText}>{pin.postalAddress}</DGText> : null}
                        <DGText style={styles.pinCalloutText}>{pin.numOffers} {Config.i18n("storeOffers")}</DGText>
                    </View>
                </Callout> */}
            </Marker>
        );
    }

    renderHeaderTitle() {
        // Config.log(3, "StoresMap: renderHeaderTitle.");
        return (
            <DGTextInput
                styleWrapper={styles.searchHeader}
                style={styles.searchText}
                placeholder={Config.i18n("headerSearchPlaceholder")}
                onChangeText={(inStr) => { Config.filterSearch = inStr; this.setState({ refreshToggle: !this.state.refreshToggle, }); }}
                onEndEditing={this.refreshList}
                value={Config.filterSearch}
                icon={'\uf002'}
                iconWrapperStyle={{ width: 25, paddingLeft: 7, }}
                iconRight={'\uf00d'}
                iconRightWrapperStyle={{ width: 20, }}
                iconRightClick={() => { Config.filterSearch = ""; this.refreshList(); }}
                maxLength={50}
            />
        );
    }
    navigateToPressedStore = (store) => {
        this.map.mapview.animateToRegion({
            latitude: parseFloat(store.lat),
            longitude: parseFloat(store.lon),
            latitudeDelta: ZOOMED_LATITUDE_DELTA,
            longitudeDelta: ZOOMED_LONGITUDE_DELTA,
        }, 1000)
        // console.log(store)
        // console.log("MAP?: ", this.map)

        // this.map.getMapRef().animateToRegion({
        //     latitude: parseFloat(store.lat),
        //     longitude: parseFloat(store.lon),
        //     latitudeDelta: ZOOMED_LATITUDE_DELTA,
        //     longitudeDelta: ZOOMED_LONGITUDE_DELTA,
        // }, 1000);
    }
    renderListItem = (inItem) => {
        const thisItem = inItem.item;
        // Config.log(5, "StoresMap: renderListItem: thisItem:", thisItem);

        const itemPic = (Config.exists("image_path", thisItem)) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        // let rating = thisItem.rating;
        // if (!isNaN(rating)) { rating = Math.round(parseFloat(rating) * 10) / 10; }  // Try to make the rating only have 1 decimal place.
        // Config.log(5, "StoresMap: renderListItem: rating:", rating);

        // let priceArea = null;
        // let itemPicOverlay = null;
        let itemOverlay = null;
        if (parseInt(thisItem.discount) === 0) {
            // let totalText = Config.i18n("overlaySoldOut");
            // if (thisItem.sold_offer_qty === 0) { totalText = Config.i18n("overlayNoOffers"); }

            // priceArea = (
            //     <View style={styles.itemNoneWrapper}>
            //         <DGText style={styles.itemNoneText}>{totalText}</DGText>
            //     </View>
            // );

            // itemPicOverlay = (<View style={styles.itemPicOverlay}></View>);
            itemOverlay = (<View style={styles.itemOverlay}></View>);
        }
        // else {
        //     priceArea = (
        //         <View style={styles.itemPriceWrapper}>
        //             <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price])}</DGText>
        //             <DGText style={styles.itemPriceDiscount}>-{Math.round(thisItem.discount)}%</DGText>
        //             <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [thisItem.original_price])}</DGText>
        //         </View>
        //     );
        // }

        let focusedItemStyle = null;
        let focusedTextStyle = null;
        if (this.state.focusedItem === thisItem.store_id) {
            focusedItemStyle = styles.itemFocused;
            focusedTextStyle = styles.itemTextFocused;
        }

        return (
            <TouchableOpacity
                style={styles.itemWrapper}
                // onPress={() => this.props.navigation.navigate("StoreOffers", { store_id: thisItem.store_id, })}
                onPress={() => this.navigateToPressedStore(thisItem)}
            >
                {itemOverlay}
                <View style={styles.itemPicWrapper}>
                    {/* {itemPicOverlay} */}
                    <Image
                        style={[Styles.common.itemPic, styles.itemPic]}
                        source={itemPic}
                        resizeMode='cover'
                    />
                </View>
                <View style={[styles.itemDetailsWrapper, focusedItemStyle]}>
                    <View style={styles.itemNameWrapper}>
                        <DGText style={styles.itemNameText}>{Config.i18nName(thisItem.store_name)}</DGText>
                    </View>
                    <View style={styles.itemInfoWrapper}>
                        <DGText style={[styles.itemDistance, focusedTextStyle]}>{(thisItem.distance > 99) ? '99+' : thisItem.distance}{Config.i18n("storeDistance")}</DGText>
                        <DGText style={[styles.itemOfferQtyIcon, focusedTextStyle]}>{'\uf02c'}</DGText>
                        <DGText style={[styles.itemOfferQty, focusedTextStyle]}>{thisItem.offer_qty}</DGText>
                        {/* {priceArea} */}
                    </View>
                </View>

                {/* <View style={styles.itemNameWrapper}>
                    <DGText style={styles.itemNameText}>{Config.i18nName(thisItem.store_name)}</DGText>
                </View>
                <View style={styles.itemDetailsWrapper}>
                    <View style={styles.itemInfoWrapper}>
                        <DGText style={styles.itemDistance}>{(thisItem.distance > 99) ? '99+' : thisItem.distance} {Config.i18n("storeDistance")}</DGText>
                        {priceArea}
                    </View>
                    <View style={styles.itemPicWrapper}>
                        {itemPicOverlay}
                        <Image
                            style={[Styles.common.itemPic, styles.itemPic]}
                            source={itemPic}
                            resizeMode='cover'
                        />
                    </View>
                </View> */}
                {/* <View style={styles.itemLeftWrapper}>
                    <Image style={[Styles.common.itemPic, styles.itemPic]} source={itemPic} />
                </View>
                <View style={styles.itemRightWrapper}>
                    <View style={styles.itemRightUpperWrapper}>
                        <DGText style={styles.itemNameText}>{Config.i18nName(thisItem.store_name)}</DGText>
                    </View>
                    <View style={styles.itemRightLowerWrapper}>
                        <View style={styles.itemInfoWrapper}>
                            <DGText style={styles.itemPickupText}>{thisItem.postal_address}</DGText>
                            <DGText style={styles.itemPickupText}>{thisItem.open_days} - {thisItem.open_hours}</DGText>
                            <View style={styles.itemPickupLine}>
                                <View style={styles.ratingWrapper}>
                                    <DGText style={styles.ratingIcon}>{'\uf005'}</DGText>
                                    <DGText style={styles.ratingText}>{rating}</DGText>
                                </View>
                                <DGText style={styles.itemDistance}>{thisItem.distance} {Config.i18n("storeDistance")}</DGText>
                            </View>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceLeftWrapper}>
                                <DGText style={styles.itemNumOffersNum}>{thisItem.offer_qty}</DGText>
                                <DGText style={styles.itemNumOffersCap}>{Config.i18n("storeOffers")}</DGText>
                            </View>
                            <View style={styles.itemPriceRightWrapper}>
                            </View>
                        </View>
                    </View>
                </View> */}
            </TouchableOpacity>
        );
    }

    promptForLocationOff() {
        Alert.alert(
            Config.i18n("alertLocationOffTitle"),
            Config.i18n("alertLocationOffText"),
            [
                {
                    text: Config.i18n("alertOk"), onPress: () => {}
                },
            ]
        )
    }

    promptForLocationPermission() {
        Alert.alert(
            Config.i18n("alertLocationPermissionTitle"),
            Config.i18n("alertLocationPermissionText"),
            [
                {
                    text: Config.i18n("alertOk"), onPress: () => {}
                },
            ]
        )
    }

    handleLocationError = async error=>{
        switch(error.code){
            case 1:{
                // error code 1 : PERMISSION_DENIED
                // if(Platform.OS==='android'){
                    // this.startWatchPosition()
                // }else{
                    this.promptForLocationPermission()
                // }
                break;
            }
            case 2:{
                // error code 2 : POSITION_UNAVAILABLE
                this.promptForLocationOff()
                break;
            }
            case 3:{
                // error code 3 : TIMEOUT
                break;
            }
            default:{
                break;
            }
        }
    }

    render() {
        const itemPic = Config.images.noFoodPic

        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={this.renderHeaderTitle()}
                    right={{
                        // icon: '\uf0b0',
                        icon: Config.images.filterIcon,
                        onPress: this.filterPressed,
                    }}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    {/* <DGPopupView */}
                    <DGDraggableView
                        initialDrawerPosition={400}
                        allowLowerThanInitial={true}
                        // allowHigherThanInitial={true}
                        offsetHeight={24 + 50}  // Statusbar + Header
                        renderContainerView={() => (
                            <ClusteredMapView
                                ref={(ref) => { this.map = ref; }}
                                provider={"google"}
                                style={styles.mapWrapper}
                                data={this.state.pins}
                                renderMarker={this.renderMarker}
                                renderCluster={this.renderCluster}
                                // region={this.state.region}
                                // onRegionChange={this.onRegionChange}
                                initialRegion={this.state.region}
                                showsUserLocation={true}
                            // showsMyLocationButton={true}
                            // mapPadding={{ top: 10, right: 20, bottom: 10, left: 20, }}
                            // showsCompass={true}
                            // showsScale={true}
                            >
                                {/* <Marker coordinate={{ latitude: Config.lat, longitude: Config.lon }}>
                                    <Animated.View style={[
                                        styles.pinMarkerWrapper,
                                        styles.pinMarkerWrapperEnabled,
                                        { opacity: this.state.currLocationOpacity, }
                                    ]}></Animated.View>
                                </Marker> */}
                            </ClusteredMapView>)}
                    // renderDrawerView={() => ((Config.allOffers.length > 0) ?
                    //     (<FlatList
                    //         ref={(ref) => { this.flatListRef = ref; }}
                    //         style={styles.flatList}
                    //         horizontal={true}
                    //         showsHorizontalScrollIndicator={false}
                    //         // onViewableItemsChanged={this.onViewableItemsChanged}
                    //         // viewabilityConfig={this.viewabilityConfig}
                    //         data={Config.allOffers}
                    //         renderItem={this.renderListItem}
                    //         keyExtractor={(item, index) => index.toString()}
                    //         extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                    //         onRefresh={this.generatePoints}  // For pull-down refreshing.
                    //         refreshing={this.state.refreshing}
                    //         ListHeaderComponent={() => { return (<View style={styles.gapWrapper}></View>); }}
                    //         ListFooterComponent={() => { return (<View style={styles.gapWrapper}></View>); }} />)
                    //     : (<TouchableOpacity
                    //         style={[styles.itemWrapper, Styles.common.dropShadowShallow, { flex: 1, backgroundColor: Styles.colors.darkBlue1, alignItems: 'center', justifyContent: 'center' }]}
                    //         onPress={this.filterPressed}>
                    //         <DGText style={[styles.itemNameText, { textAlign: 'center', }]}>{Config.i18n("emptyOffersList")}</DGText>
                    //     </TouchableOpacity>)
                    // )}
                    />
                    {this.renderMyLocationButton()}
                </View>
                {(this.state.filterVisible) ? (
                    <FilterModal
                        filters={this.allFilters}
                        onClose={this.closeFilter}
                    />
                ) : null}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    searchHeader: {
        flex: 1,
        // width: '100%',
        fontSize: 12,
    },
    searchText: {
        flex: 1,
        fontSize: 12,
    },
    mainBody: {
        paddingBottom: 0,
        // borderWidth: 1, borderColor: 'red',
    },
    mapWrapper: {
        // ...StyleSheet.absoluteFillObject,
        flex: 1,
        width: '100%',
        justifyContent: 'flex-start',
        alignItems: 'center',
        borderWidth: 1, borderColor: 'green',
    },

    clusterContainer: {
        width: 30,
        height: 30,
        padding: 6,
        borderWidth: 1,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: Styles.colors.textBlue,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    clusterText: {
        fontSize: 13,
        color: Styles.colors.textBlue,
        fontWeight: '500',
        textAlign: 'center',
    },

    flatList: {
        // marginTop: 10,
        // paddingHorizontal: 5,
        // width: '100%',
        // backgroundColor: 'yellow',
        // backgroundColor: Styles.colors.backgroundWhite,
        backgroundColor: Styles.colors.whiteOverlay,
    },

    gapWrapper: {
        width: ((width - ITEM_WIDTH) / 2) - 5,  // The last 5 is to diregard the left margin on the first item and right margin on the last.
    },

    itemWrapper: {
        // flexDirection: 'row',
        alignItems: 'flex-start',
        position: 'relative',
        width: ITEM_WIDTH,
        // padding: 5,
        // margin: 5,
        marginBottom: 5,
        marginHorizontal: 5,
        borderRadius: 10,
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'pink',
    },
    itemOverlay: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        borderRadius: 10,
        zIndex: 500,
        backgroundColor: Styles.colors.whiteOverlay,
        // borderBottomRightRadius: 10,
    },
    itemDetailsWrapper: {
        // flexDirection: 'row',
        // height: '100%',
        width: '100%',
        flex: 2,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.darkBlue2,
        borderBottomRightRadius: 10,
        borderBottomLeftRadius: 10,
    },
    itemFocused: {
        backgroundColor: Styles.colors.medBlue1,
    },
    itemNameWrapper: {
        // position: 'absolute',
        // top: 0,
        // backgroundColor: Styles.colors.darkBlue1,
        // borderTopLeftRadius: 10,
        // borderTopRightRadius: 10,
        // flex: 1,
        // width: '100%',
        // height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'pink',
    },
    itemNameText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
        color: Styles.colors.textWhite,
        // backgroundColor: 'yellow',
    },
    itemTextFocused: {
        color: Styles.colors.lightBlue1,
    },
    itemInfoWrapper: {
        // position: 'absolute',
        // left: 0,
        // height: '100%',
        // width: 85,
        paddingHorizontal: 10,
        flexDirection: 'row',
        marginTop: 5,
        // backgroundColor: Styles.colors.darkBlue1,
        // borderTopLeftRadius: 10,
        // borderBottomLeftRadius: 10,
    },
    itemDistance: {
        // fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        color: Styles.colors.midGrey2,
        // marginTop: 30,
        textAlign: 'center',
    },
    itemOfferQtyIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 10,
        color: Styles.colors.midGrey2,
        paddingTop: 3,
        marginLeft: 10,
        marginRight: 5,
    },
    itemOfferQty: {
        fontSize: 14,
        color: Styles.colors.midGrey2,
    },
    itemNoneWrapper: {
        marginTop: 5,
        alignItems: 'center',
    },
    itemNoneText: {
        fontSize: 18,
        color: Styles.colors.textWhite,
        textAlign: 'center',
    },
    itemPriceWrapper: {
        marginTop: 5,
        alignItems: 'flex-end',
    },
    itemPriceSale: {
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
    itemPriceDiscount: {
        fontSize: 12,
        color: Styles.colors.textWhite,
    },
    itemPriceOriginal: {
        fontSize: 14,
        color: Styles.colors.textWhite,
    },
    itemPicWrapper: {
        flex: 3,
        width: '100%',
        // height: '100%',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        overflow: 'hidden',  // Workaround: borderTopRightRadius and borderTopLeftRadius on Image for iOS.
    },
    itemPic: {
        flex: 1,
        width: '100%',
        // height: '100%',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
    },

    pinMarkerWrapper: {
        // backgroundColor: Styles.colors.midGrey3,
        // padding: 5,
        // height: 25,
        // width: 25,
        // borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    pinMarkerWrapperEnabled: {
        height: 15,
        width: 15,
        borderRadius: 10,
        backgroundColor: Styles.colors.darkBlue1,
        position: 'relative',
        zIndex: 100,
    },
    pinMarkerWrapperDisabled: {
        height: 20,
        width: 20,
        borderRadius: 10,
        backgroundColor: Styles.colors.darkGrey,
    },
    pinMarkerText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 14,
        color: Styles.colors.textWhite,
    },
    pinMarkerIcon: {
        width: 35,
        height: 35,
    },
    pinMarkerIconText: {
        position: 'absolute',
        top: 7,
        // left: 10,
        textAlign: 'center',
        paddingRight: 7,
        color: Styles.colors.textWhite,
        fontSize: 14,
    },
    pinMarkerNoOffersIcon: {
        width: 20,
        height: 19,
    },
    pinCallout: {
        // width: 50,
        flex: 1,
        position: 'relative',
    },
    pinCalloutTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    pinCalloutText: {
        fontSize: 16,
        color: Styles.colors.darkGrey,
    },

    myLocationWrapper: {
        position: 'absolute',
        top: 20,
        right: 10,
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Styles.colors.backgroundWhite,
        justifyContent: 'center',
        alignItems: 'center',
    },
    myLocationIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        color: Styles.colors.backgroundBlue,
        fontSize: 20,
    },
});
