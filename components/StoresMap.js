import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
    Image,
    FlatList,
    Dimensions,
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGFavorites from './common/DGFavorites';
import DGDraggableView from './common/DGDraggableView';
// import LoadingPopup from './common/LoadingPopup';
// import DGText from './common/DGText';
// import DGTextInput from './common/DGTextInput';
// import DGFavorites from './common/DGFavorites';
import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';

import { Marker, Callout } from 'react-native-maps';
import ClusteredMapView from 'react-native-maps-super-cluster'
import { stringToBytes } from './services/QRGenerator';

let { width, height } = Dimensions.get('window');
const ASPECT_RATIO = width / height;
// const LATITUDE_DELTA = 0.0922;
const LATITUDE_DELTA = 0.45;  // Higher numbers zoom out.
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

export default class StoreMap extends React.Component {

    state = {
        region: {
            latitude: 37.56650,
            longitude: 126.9780,
            latitudeDelta: LATITUDE_DELTA,
            longitudeDelta: LONGITUDE_DELTA,
        },
        pins: [],
        refreshing: false,
        refreshToggle: false,
        searchStr: "",
        filterVisible: false,
    }

    blurListener = null;
    focusListener = null;
    locationWatcher = null;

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
            Config.log(3, "StoreMap: didFocus.");
            this.locationWatcher = navigator.geolocation.watchPosition(
                (position) => {
                    Config.log(5, "StoreMap: watchPosition: position:", position);
                    // Update the app's copies of the lat/lon.
                    Config.lat = position.coords.latitude;
                    Config.lon = position.coords.longitude;

                    // Update the map.
                    // this.setState({
                    //     region: {
                    //         latitude: position.coords.latitude,
                    //         longitude: position.coords.longitude,
                    //         latitudeDelta: LATITUDE_DELTA,
                    //         longitudeDelta: LONGITUDE_DELTA,
                    //     }
                    // });

                    this.setState({
                        region: {
                            latitude: 37.5665,
                            longitude: 126.9780,
                            latitudeDelta: LATITUDE_DELTA,
                            longitudeDelta: LONGITUDE_DELTA,
                        }
                    });
                }
            );
            // Config.log(5, "StoreMap: didFocus: locationWatcher:", this.locationWatcher);
        });

        this.generatePoints();
    }

    componentWillUnmount() {
        Config.log(3, "StoreMap: componentWillUnmount.");
        if (this.locationWatcher !== null) navigator.geolocation.clearWatch(this.locationWatcher);

        this.blurListener.remove();
        this.focusListener.remove();

        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);  // Should be the same function and reference as when it was added, prior.
    }

    offersUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "StoreMap: offersUpdatedHandler: handler: List updated.");

        this.generatePoints();

        // this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
    }

    generatePoints() {
        let allPoints = [];
        Config.allOffers.map((thisItem, index) => {
            allPoints.push({
                itemIdx: index,
                id: thisItem.store_id,
                name: thisItem.store_name,
                numOffers: thisItem.num_offers,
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
        this.setState({ region: inRegion, })
    }

    filterPressed() {
        Config.log(3, "StoresMap: filterPressed.");

        this.setState({ filterVisible: true });
    }

    closeFilter(inFilters) {
        // Config.log(3, "StoresMap: closeFilter.");
        Config.log(5, "StoresMap: closeFilter: inFilters:", inFilters);

        this.allFilters = inFilters;

        this.setState({ filterVisible: false });
    }

    markerClick(inIdx) {
        Config.log(3, "StoresMap: markerClick.");

        this.flatListRef.scrollToIndex({ animated: true, index: inIdx, });
    }

    renderCluster = (cluster, onPress) => {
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
        let availOffersPin = null;
        if (pin.numOffers > 0) availOffersPin = styles.pinMarkerWrapperEnabled;

        return (
            <Marker
                key={pin.id}
                title={pin.name}
                description={pin.numOffers + " " + Config.i18n("storeOffers")}
                coordinate={pin.location}
                pinColor={Styles.colors.textBlue}
                onPress={() => this.markerClick(pin.itemIdx)}
            >
                <View style={[styles.pinMarkerWrapper, availOffersPin]}>
                    <DGText style={styles.pinMarkerText}>{'\uf2e7'}</DGText>
                </View>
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
                style={styles.searchHeader}
                placeholder={Config.i18n("headerSearchPlaceholder")}
                onChangeText={(inStr) => { this.setState({ searchStr: inStr }); }}
                value={this.state.searchStr}
                icon={'\uf002'}
            />
        );
    }

    renderListItem(inItem) {
        const thisItem = inItem.item;
        // Config.log(5, "StoresMap: renderListItem: thisItem:", thisItem);

        const itemPic = (Config.exists("image_path", thisItem)) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let rating = thisItem.rating;
        if (!isNaN(rating)) { rating = Math.round(parseFloat(rating) * 10) / 10; }  // Try to make the rating only have 1 decimal place.
        // Config.log(5, "StoresMap: renderListItem: rating:", rating);

        return (
            <TouchableOpacity
                style={[styles.itemWrapper, Styles.common.dropShadowShallow]}
                onPress={() => this.props.navigation.navigate("StoreOffers", { store_id: thisItem.store_id, })}
            >
                <View style={styles.itemLeftWrapper}>
                    <Image style={[Styles.common.itemPic, styles.itemPic]} source={itemPic} />
                </View>
                <View style={styles.itemRightWrapper}>
                    <View style={styles.itemRightUpperWrapper}>
                        <DGText style={styles.itemNameText}>{thisItem.store_name}</DGText>
                    </View>
                    <View style={styles.itemRightLowerWrapper}>
                        <View style={styles.itemInfoWrapper}>
                            <DGText style={styles.itemPickupText}>{thisItem.postal_address}</DGText>
                            <DGText style={styles.itemPickupText}>{thisItem.open_days} - {thisItem.open_hours}</DGText>
                            {/* <DGText style={styles.itemSoldTimeText}>{Config.i18n("itemsSold")} {thisItem.sold_datetime}</DGText> */}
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
                                {/* <DGText style={styles.itemPriceSale}>{Config.i18n("currencySymbolPrefix")}{thisItem.sale_price}{Config.i18n("currencySymbolPostfix")}</DGText> */}
                                {/* <DGFavorites
                                    style={styles.favoritesWrapper}
                                    store={thisItem}
                                    // store={thisItem}
                                    onPress={() => { this.favoritePressed(thisItem.store_id); }}
                                /> */}
                                <DGText style={styles.itemNumOffersNum}>{thisItem.num_offers}</DGText>
                                <DGText style={styles.itemNumOffersCap}>{Config.i18n("storeOffers")}</DGText>
                            </View>
                            <View style={styles.itemPriceRightWrapper}>
                                {/* <DGText style={styles.itemPriceDiscount}>-{thisItem.discount}%</DGText> */}
                                {/* <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencySymbolPrefix")}{thisItem.original_price}{Config.i18n("currencySymbolPostfix")}</DGText> */}
                            </View>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    render() {
        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={this.renderHeaderTitle()}
                    right={{
                        icon: '\uf0b0',
                        onPress: () => this.filterPressed(),
                    }}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    <DGDraggableView
                        // initialDrawerPosition={0.09}
                        initialDrawerPosition={450}
                        offsetHeight={24 + 50}  // Statusbar + Header
                        renderContainerView={() => (
                            // <View><Text>CONTAINER</Text></View>
                            <ClusteredMapView
                                ref={map => { this.map = map }}
                                style={styles.mapWrapper}
                                data={this.state.pins}
                                renderMarker={this.renderMarker}
                                renderCluster={this.renderCluster}
                                // region={this.state.region}
                                // onRegionChange={this.onRegionChange}
                                initialRegion={this.state.region}
                            >
                                {/* <Marker coordinate={{ latitude: 44.710968, longitude: 10.640131 }} pinColor={'#65bc46'} /> */}
                            </ClusteredMapView>
                        )}
                        renderDrawerView={() => (
                            // <View><Text>DRAWER</Text></View>
                            <FlatList
                                ref={(ref) => { this.flatListRef = ref; }}
                                style={styles.flatList}
                                data={Config.allOffers}
                                renderItem={(item) => this.renderListItem(item)}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                                onRefresh={() => this.generatePoints()}  // For pull-down refreshing.
                                refreshing={this.state.refreshing}
                            />
                        )}
                        renderInitDrawerView={() => (
                            // <DGText style={styles.drawerSeparatorIcon}>{'\uf141'}</DGText>
                            <View style={styles.drawerSeparator}>
                                <View style={styles.gripsWrapper}>
                                    <View style={styles.grip}></View>
                                    <View style={styles.grip}></View>
                                </View>
                            </View>
                        )}
                    />
                </View>
                {(this.state.filterVisible) ? (
                    <FilterModal
                        filters={this.allFilters}
                        onClose={(inFilters) => this.closeFilter(inFilters)}
                    />
                ) : null}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    searchHeader: {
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
    // container: {
    //     flex: 1,
    //     alignItems: 'center',
    //     justifyContent: 'center',
    //     backgroundColor: '#F5FCFF',
    // },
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

    drawerSeparator: {
        height: 25,
        width: '100%',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: Styles.colors.darkGrey,
        // borderTopWidth: 1,
        // borderTopColor: Styles.colors.darkGrey,
        // borderBottomWidth: 0.5,
        // borderBottomColor: Styles.colors.darkGrey,
        // backgroundColor: Styles.colors.backgroundWhite,
        backgroundColor: Styles.colors.backgroundBlue,
        // borderWidth: 1, borderColor: 'red',
    },
    // drawerSeparatorIcon: {
    //     fontFamily: Styles.fonts.awesomeSolid,
    //     fontSize: 20,
    //     // color: Styles.colors.darkGrey,
    //     color: Styles.colors.textWhite,
    //     // borderWidth: 1, borderColor: 'red',
    // },
    gripsWrapper: {
        // height: '100%',
        height: 15,
        width: 50,
        borderWidth: 1,
        borderColor: Styles.colors.textWhite,
        borderRadius: 5,
        paddingVertical: 2,
        paddingHorizontal: 5,
        justifyContent: 'space-around',
    },
    grip: {
        width: '100%',
        height: 2,
        backgroundColor: Styles.colors.textWhite,
    },

    flatList: {
        // marginTop: 10,
        // paddingHorizontal: 5,
        width: '100%',
        // backgroundColor: 'yellow',
        backgroundColor: Styles.colors.backgroundWhite,
    },
    itemWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        // width: '100%',
        // padding: 5,
        margin: 5,
        padding: 5,
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'pink',
    },
    itemLeftWrapper: {},
    itemPic: {},
    itemRightWrapper: {
        flex: 1,
        marginLeft: 10,
        // borderWidth: 1, borderColor: 'cyan',
    },
    itemRightUpperWrapper: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        // borderWidth: 1, borderColor: 'blue',
    },
    itemNameText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
    },
    itemRightLowerWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    itemPricesWrapper: {
        flexDirection: 'row',
        marginHorizontal: 10,
        // borderWidth: 1, borderColor: 'blue',
    },
    itemPriceLeftWrapper: {
        // borderWidth: 1, borderColor: 'red',
    },
    itemPriceSale: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        color: Styles.colors.textBlue,
    },
    itemPriceRightWrapper: {
        // borderWidth: 1, borderColor: 'green',
    },
    itemPriceDiscount: {
        fontSize: 10,
    },
    itemPriceOriginal: {
        fontSize: 14,
        lineHeight: 14,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        // textDecorationColor: 'red',
    },
    itemInfoWrapper: {
        // width: '100%',
        flex: 1,
    },
    itemPickupLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        // backgroundColor: 'green',
    },
    itemPickupText: {
        fontSize: 12,
    },
    itemDistance: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 12,
    },
    itemNumOffersNum: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        textAlign: 'center',
    },
    itemNumOffersCap: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 12,
    },
    ratingWrapper: {
        flexDirection: 'row',
    },
    ratingIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        color: Styles.colors.lightBlue2,
        fontSize: 11,
        marginRight: 5,
    },
    ratingText: {
        color: Styles.colors.lightBlue2,
        fontSize: 12,
    },
    favoritesWrapper: {
        // backgroundColor: 'green',
    },
    pinMarkerWrapper: {
        backgroundColor: Styles.colors.midGrey3,
        padding: 5,
        // height: 25,
        // width: 25,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pinMarkerWrapperEnabled: {
        backgroundColor: Styles.colors.backgroundBlue,
    },
    pinMarkerText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 14,
        color: Styles.colors.textWhite,
    },
    pinCallout: {
        // width: 50,
        // flex: 1,
        // position: 'relative',
    },
    pinCalloutTitle: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 12,
    },
    pinCalloutText: {
        fontSize: 12,
    },
});