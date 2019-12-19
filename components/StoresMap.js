import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
    Dimensions,
    Platform,
    PermissionsAndroid,
    Alert,
    BackHandler
} from 'react-native';
import Svg, { G, Path, ClipPath, Rect, Text as SVGText } from 'react-native-svg';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import FilterModal from './common/FilterModal';
import DGToastMessage from './common/DGToastMessage';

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

const emptyRiceBowl = <Svg width="20" height="20" viewBox="0 0 151.842 143.115">
    <G id="Group_5" data-name="Group 5" transform="translate(-546.005 -49.217)">
        <G id="Group_4" data-name="Group 4" transform="translate(-5)">
            <Path id="Path_1" data-name="Path 1" d="M301.009,701.985c2.052-21.836,14.709-36.445,33.312-45.965,28.845-14.761,58.234-14.553,86.653.944,21.742,11.856,33.517,30.251,31.688,56.028-.875,12.342-2.109,24.516-6.842,36.126-6.676,16.376-18.179,27.866-34.867,33.463-22.8,7.647-45.845,7.51-68.691-.076-11.718-3.89-23.534-11.777-30.018-22.338-8.566-15.085-8.856-18.569-10.191-25.939C301.246,729.769,300.968,728.485,301.009,701.985Z" transform="translate(250 -595.924)" fill="#fff" />
        </G>
        <G id="Group_1" data-name="Group 1" transform="translate(415 -595.924)">
            <Path id="Path_1-2" data-name="Path 1" d="M301.009,701.985c2.052-21.836,14.709-36.445,33.312-45.965,28.845-14.761,58.234-14.553,86.653.944,21.742,11.856,33.517,30.251,31.688,56.028-.875,12.342-2.109,24.516-6.842,36.126-6.676,16.376-18.179,27.866-34.867,33.463-22.8,7.647-45.845,7.51-68.691-.076-11.718-3.89-23.534-11.777-30.018-22.338-8.566-15.085-8.856-18.569-10.191-25.939C301.246,729.769,300.968,728.485,301.009,701.985Zm77.257,22.708c2.568-.136,6.76-.091,10.875-.626,13-1.689,25.643-4.578,35.867-13.539,8.865-7.77,9.064-17.319.724-25.538a14.391,14.391,0,0,1-4.013-5.569c-2.4-7.013-7.439-10.878-14.8-11.407a7.656,7.656,0,0,1-5.539-2.658c-7.188-7.654-17.114-8.08-24.771-.933-2.155,2.011-3.523,1.91-5.986.65-5.733-2.932-11.664-2.776-17.044.967A11.118,11.118,0,0,1,346.206,668a16.277,16.277,0,0,0-16.958,12.594,19.925,19.925,0,0,1-4.006,7.316c-4.7,6-4.756,12.132-.493,18.433a27.172,27.172,0,0,0,8.771,8C346.81,722.323,361.481,724.592,378.266,724.693Z" transform="translate(-170)" fill="#817d7d" />
        </G>
    </G>
</Svg>

const offerNumberLabel = (numberOffers) => <Svg width="35" height="35" viewBox="0 0 47 43.678">
    <ClipPath id="clip-path">
        <Path id="Path_6" data-name="Path 6" d="M26.482-26H14.433c-3.327,0-7.2,1.72-8.645,3.841L.547-14.478c-1.447,2.121.077,3.841,3.4,3.841H16L19.4-6.8,29.886-22.159C31.333-24.28,29.809-26,26.482-26Z" transform="translate(0 26)" fill="#032e4a" clip-rule="evenodd" />
    </ClipPath>
    <ClipPath id="clip-path-2">
        <Path id="Path_3" data-name="Path 3" d="M191.11,286H173.037A9.063,9.063,0,0,0,164,295.037h0V313.11a9.063,9.063,0,0,0,9.037,9.037H191.11l9.037,7.531V295.037A9.063,9.063,0,0,0,191.11,286Z" transform="translate(-164 -286)" fill="#032e4a" />
    </ClipPath>
    <G id="shadow" transform="translate(16.567 24.098)" opacity="0.23" clipPath="url(#clip-path)">
        <Rect id="Rectangle_5" data-name="Rectangle 5" width="33.135" height="21.086" transform="translate(-2.259 1.506)" />
    </G>
    <G id="mark-2" data-name="mark" transform="translate(0 0)" clipPath="url(#clip-path-2)">
        <Rect id="Rectangle_4" data-name="Rectangle 4" width="39.912" height="49.702" transform="translate(-1.506 -2.259)" fill="#032e4a" />
    </G>
    <SVGText textAnchor="middle"
        x="18" y="24" fill={Styles.colors.textWhite} fontSize="18" fontFamily={Styles.fonts.mainFontRegular}>{numberOffers}</SVGText>
</Svg>

export default class StoreMap extends React.Component {

    state = {
        region: {
            latitude: 37.56650, // center of seoul latitude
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
        toastVisible: false,
    }
    exitAllow = false;
    blurListener = null;
    focusListener = null;
    locationWatcher = null;
    map = null;
    granted = null;


    handleBackPress = () => {
        if (Config.filterSearch) {
            Config.filterSearch = "";
            this.refreshList()
            return true;
        } else if (this.exitAllow) {
            BackHandler.exitApp();
        }
        this.toast2Seconds();
        this.exitAllow = true;
        setTimeout(() => {
            this.exitAllow = false
        }, 3000);
        return true;
    }
    // TODO i18n
    toast2Seconds = (message = 'Press back one more time to exit the app') => {
        if (this.timeOut) {
            clearTimeout(this.timeOut);
            this.setState({ toastMessage: "", toastVisible: false })
        }
        this.setState({ toastMessage: message, toastVisible: true })
        this.timeOut = setTimeout(() => {
            this.setState({ toastVisible: false, toastMessage: '' })
        }, 2500);
    }
    componentWillBlur = () => {
        Config.log(5, "AllStoresList: componentWillBlur")
        this.backHandler.remove()
    }
    componentDidMount() {
        Config.log(3, "StoreMap: componentDidMount.");
        if (Platform.OS === 'android') {
            PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION).then((granted) => {
                this.granted = granted === PermissionsAndroid.RESULTS.GRANTED;
            }).catch(() => this.granted = false);
        } else {
            // If the os is IOS, don't need to check permissions
            this.granted = true;
        }

        // Listen for any changes in the templates list.
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);  // Can't use an anonymous arrow function here, since we need the reference to remove, later.

        this.blurListener = this.props.navigation.addListener('willBlur', () => {
            Config.log(3, "StoreMap: willBlur.");
            if (this.locationWatcher !== null) {
                navigator.geolocation.clearWatch(this.locationWatcher);
                navigator.geolocation.stopObserving();
                this.locationWatcher = null;
                this.componentWillBlur
            }
        });

        this.focusListener = this.props.navigation.addListener('didFocus', () => {
            Config.log(3, "StoreMap: didFocus. Config.lat: ", Config.lat, "lon: ", Config.lon);
            if (Config.newLat !== 0 && Config.newLon !== 0 && this.map) {
                this.map.getMapRef().animateToRegion({
                    latitude: Config.newLat,
                    longitude: Config.newLon,
                    latitudeDelta: ZOOMED_LATITUDE_DELTA,
                    longitudeDelta: ZOOMED_LONGITUDE_DELTA,
                }, 1000);
                Config.newLat = 0;
                Config.newLon = 0;
            }
        });

        Config.log(5, "StoreMap: didFocus: locationWatcher:", this.locationWatcher);

        this.generatePoints();
    }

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

        Config.filterSearch = Config.filterSearch.trim();
        ApiConn.getStores([]);  // Get new list of uploads from the API server!
    }

    offersUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "StoreMap: offersUpdatedHandler: handler: List updated.");

        this.generatePoints();

        this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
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
        this.setState({ region: inRegion, });
    }

    filterPressed = () => {
        Config.log(3, "StoresMap: filterPressed.");

        this.setState({ filterVisible: true });
    }

    closeFilter = (inFilters) => {
        Config.log(3, "StoresMap: closeFilter.");
        this.setState({ filterVisible: false, refreshing: true, });

        ApiConn.getStores([]);  // Get new list of uploads from the API server!
    }

    markerClick(pin) {
        Config.log(3, "StoresMap: markerClick.");
        Config.log(5, "StoresMap: markerClick: pin", pin);

        this.setState({ focusedItem: pin.id, refreshToggle: !this.state.refreshToggle, });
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

    moveToUserPosition() {
        const newRegion = {
            latitude: Config.lat,
            longitude: Config.lon,
            latitudeDelta: ZOOMED_LATITUDE_DELTA,
            longitudeDelta: ZOOMED_LONGITUDE_DELTA,
        };
        this.map.mapview.animateToRegion(newRegion, 500);
    }

    focusMapToUserPosition() {
        if (this.locationWatcher) {
            this.moveToUserPosition();
        } else {
            this.locationWatcher = navigator.geolocation.watchPosition(
                (position) => {
                    // Update the app's copies of the lat/lon.
                    Config.lat = position.coords.latitude;
                    Config.lon = position.coords.longitude;
                    this.moveToUserPosition();
                },
                (error) => {
                    Config.log(1, "StoreMap: focusMapToUserPosition: CATCH:", error);
                    this.handleLocationError(error)
                }
            );
        }
    }

    async startWatchPosition() {
        if (this.granted) {
            this.focusMapToUserPosition()
        } else {
            // If you try to access user's location when you don't have a permission,
            // the app sometimes crashes on Android. Check if you have the permission first.
            this.promptForLocationPermission()
        }
    }

    renderMyLocationButton() {
        return (
            <TouchableOpacity
                style={styles.myLocationWrapper}
                onPress={() => {
                    // start watching user's position when he clicks the GPS button
                    this.startWatchPosition()
                }}
            >
                <DGText style={styles.myLocationIcon}>{'\uf05b'}</DGText>
            </TouchableOpacity>
        );
    }

    renderCluster = (cluster, onPress) => {

        return (
            <Marker
                identifier={`cluster-${cluster.clusterId}`}
                coordinate={cluster.coordinate}
                onPress={onPress}
                tracksViewChanges={false}
            >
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
            thisIcon = emptyRiceBowl;
        }
        else {
            thisIcon = offerNumberLabel(pin.numOffers);
        }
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
                tracksViewChanges={false}
                onPress={() => this.markerClick(pin)}
                onCalloutPress={() => { if (Platform.OS === 'ios') return; else { this.props.navigation.navigate("StoreOffers", { store_id: pin.id, }); } }}
            >
                {thisIcon}
                {iosCallOut}
            </Marker>
        );
    }

    renderHeaderTitle() {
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
    }

    promptForLocationOff() {
        Alert.alert(
            Config.i18n("alertLocationOffTitle"),
            Config.i18n("alertLocationOffText"),
            [
                {
                    text: Config.i18n("alertOk"), onPress: () => { }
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
                    text: Config.i18n("alertOk"), onPress: () => { }
                },
            ]
        )
    }

    handleLocationError = async error => {
        switch (error.code) {
            case 1: {
                this.promptForLocationPermission()
                break;
            }
            case 2: {
                // error code 2 : POSITION_UNAVAILABLE
                this.promptForLocationOff()
                break;
            }
            case 3: {
                // error code 3 : TIMEOUT
                break;
            }
            default: {
                break;
            }
        }
    }

    render() {
        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={this.renderHeaderTitle()}
                    right={{
                        icon: Config.images.filterIcon,
                        onPress: this.filterPressed,
                    }}
                />
                {this.state.toastVisible ? <DGToastMessage message={this.state.toastMessage} /> : null}

                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    <ClusteredMapView
                        ref={(ref) => { this.map = ref; }}
                        provider={"google"}
                        style={styles.mapWrapper}
                        data={this.state.pins}
                        renderMarker={this.renderMarker}
                        renderCluster={this.renderCluster}
                        initialRegion={this.state.region}
                        showsUserLocation={true}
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
        width: 34,
        height: 34,
        padding: 8,
        borderWidth: 1,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: Styles.colors.textBlue,
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: "red",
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
    pinMarkerClusterIcon: {
        width: 40,
        height: 38,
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
