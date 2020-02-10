import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    FlatList,
    Image,
    Linking,
    Platform,
    ActionSheetIOS,
    Modal,
    TouchableWithoutFeedback
} from 'react-native';
import Analytics from 'appcenter-analytics';
import DGToastMessage from './common/DGToastMessage';
import Styles from './common/Styles';
import Config, { Notification } from './common/Config';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';

import { Offer, Store, StoreOffersType } from './models';

import ApiConn from './services/ApiConn';
import DGFavorites from './common/DGFavorites';
import { UnitOptions } from './common/Lang';

export type Listener = { remove: () => void };
export type Navigation<T> = {
    state: {
        params: T;
    };
    navigate: (route: Route, params?: object) => void;
    addListener: (event: "willFocus" | "didFocus" | "willBlur" | "didBlur", callBack: () => void) => Listener;
    goBack: () => void;
    reset<U>(actions: { type: 'Navigation/NAVIGATE'; routeName: string; params?: U }[], key: number): void;
}

type Route = "OfferDetail" | "StoresMap" | "StoreOffers" | "DGFirstData";

type Props = {
    navigation: Navigation<{ store_id: number }>;
}

type State = {
    refreshing: boolean;
    refreshToggle: boolean;
    refreshToggleFavs: boolean;
    toastVisible: boolean;
    toastMessage: string;
    directionAndroidModal: boolean;
}

export default class StoreOffers extends React.Component<Props, State> {
    state = {
        refreshing: false,
        refreshToggle: false,
        refreshToggleFavs: false,  // Using separate one, because refreshToggle is also tied to the Flatlist.
        toastVisible: false,
        toastMessage: '',
        directionAndroidModal: false
    }

    store_id = this.props.navigation.state.params.store_id;
    store?: Store;
    offers: Offer[] = [];
    total_offers = 0;
    timeOut?: number;
    androidList: Array<string> = [
        Config.i18n('actionSheetCancel'),
        Config.i18n('actionSheetKakaoMap'),
        Config.i18n('actionSheetNaverMap'),
        Config.i18n('actionSheetGoogleMap'),
    ];
    androidListCancel: string = this.androidList.shift()!

    componentDidMount() {
        Config.log(3, "StoreOffers: componentDidMount. this.store_id:", this.store_id);

        Config.addFavoritesListener(this.favoritesUpdatedHandler);  // Listen for changes in the favorites list.

        Config.addNotificationsListener(this.notificationsUpdatedHandler);  // Listen for notifications.

        // Get templates from API server from beginning.
        this.refreshList();
    }

    componentWillUnmount() {
        Config.log(3, "StoreOffers: componentWillUnmount.");

        Config.removeFavoritesListener(this.favoritesUpdatedHandler);

        Config.removeNotificationsListener(this.notificationsUpdatedHandler);
    }

    favoritesUpdatedHandler = () => {
        Config.log(3, "StoreOffers: favoritesUpdatedHandler: handler: List updated.");

        this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
        // this.refreshList();  // So that the numbers update, as well.
    }

    notificationsUpdatedHandler = (data: Notification) => {
        Config.log(3, "StoreOffers: notificationsUpdatedHandler: handler: List updated.");

        if (data.type && (data.type === "CANCELLED" || data.type === "NEWOFFER")) {
            // First, close other dialog/modals.
            this.refreshList();
        }
    }

    refreshList() {
        Config.log(3, "StoreOffers: refreshList.");

        this.setState({ refreshing: true, });

        ApiConn.getStoreOffers(this.store_id)
            .then((results: StoreOffersType) => {
                Config.log(5, "StoreOffers: refreshList: getStoreOffers: results:", results);

                if (results.store) {
                    this.store = results.store;
                }

                if (results.offers) {
                    this.offers = results.offers;

                    this.total_offers = 0;
                    for (let i = 0; i < this.offers.length; i++) {
                        // Datetime string from the server is in UTC but the app assumes it's local time
                        // You need to add time zone manually
                        this.offers[i].sell_by_date = Config.convertUTCDateToLocalDate(this.offers[i].sell_by_date)
                        this.total_offers += this.offers[i].offer_qty;
                    }

                    this.offers = this.offers.concat(results.sold_out);
                }

                this.setState({ refreshing: false, refreshToggle: !this.state.refreshToggle, });
            })
            .catch((error: Error) => {
                Analytics.trackEvent("ERROR: StoreOffers: refreshList: getStoreOffers ", { "Error": JSON.stringify(error) });
                Config.log(1, "StoreOffers: refreshList: getStoreOffers: CATCH: error:", error);
            });
    }

    renderListItem(inItem: { item: Offer }) {
        const thisItem = inItem.item;
        Config.log(5, "StoreOffers: renderListItem: thisItem:", thisItem);

        const itemPic = thisItem.image_path ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let unitText = "";
        if (thisItem.unit) {
            const unitOptions = Config.i18nUnitOptions();
            if (unitOptions[thisItem.unit as UnitOptions]) {
                unitText = " - " + unitOptions[thisItem.unit as UnitOptions];
            }
            else {
                unitText = " - " + thisItem.unit;
            }
        }

        const itemBody = (
            <View style={styles.itemBodyWrapper}>
                <View style={styles.itemLeftWrapper}>
                    <Image style={[Styles.common.itemPic, styles.itemPic]} source={itemPic} />
                </View>
                <View style={styles.itemRightWrapper}>
                    <View style={styles.itemRightUpperWrapper}>
                        <DGText style={styles.itemNameText}>{thisItem.product_name}{unitText}</DGText>
                    </View>
                    <View style={styles.itemRightLowerWrapper}>
                        <View>
                            <DGText style={styles.itemPickupText}>{Config.i18n("storePickup")} {Config.i18nTime(thisItem.pickup_start_time)} - {Config.i18nTime(thisItem.pickup_end_time)}</DGText>
                            <DGText>{thisItem.offer_qty} {Config.i18n("itemsAvailable")}</DGText>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceRightWrapper}>
                                {/* <DGText style={styles.itemPriceDiscount}>-{thisItem.discount}%</DGText> */}
                                <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [thisItem.original_price.toString()])}</DGText>
                            </View>
                            <View style={styles.itemPriceLeftWrapper}>
                                <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price.toString()])}</DGText>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        );

        if (thisItem.offer_state === 'U') {
            return (
                <TouchableOpacity
                    style={[styles.itemWrapper, Styles.common.dropShadowShallow]}
                    onPress={() => {
                        Analytics.trackEvent("Item pressed", { "Item": `${this.store_id} ${thisItem.product_name}` });
                        this.props.navigation.navigate("OfferDetail", { store_id: this.store_id, product_id: thisItem.product_id, sell_by_date: thisItem.sell_by_date, refreshStoreOffers: () => this.refreshList(), })
                    }
                    }
                >
                    {itemBody}
                </TouchableOpacity>
            );
        }
        else {
            return (
                <View style={[styles.itemWrapper, Styles.common.dropShadowShallow]}>
                    <View style={styles.itemDisabledWrapper}>
                        <View style={[Styles.common.itemPic, styles.itemPicSoldoutWrapper]}>
                            <DGText style={styles.itemPicSoldoutText}>{Config.i18n("overlaySoldOut")}</DGText>
                        </View>
                    </View>
                    {itemBody}
                </View>
            );
        }

    }
    detectSNS(link?: string) {
        if (link) {
            if (link.includes('instagram')) return <DGText style={styles.homepageBrand}>{'\uf16d'}</DGText>
            else if (link.includes('facebook')) return <DGText style={styles.homepageBrand}>{'\uf09a'}</DGText>
        }
        else return <DGText style={styles.homepageSolid}>{'\uf0c1'}</DGText>
    }
    linkingHandlerPhone(url: string) {
        Analytics.trackEvent("Call clicked", { "Phone Number": url });

        let handledUrl = ""
        if (Platform.OS === 'android') {
            handledUrl = `tel:${url.replace(/\D+/g, "")}`
        }
        else {
            handledUrl = `telprompt:${url.replace(/\D+/g, "")}`
        }
        Linking.openURL(handledUrl).catch(err => {
            Analytics.trackEvent("ERROR: Call clicked", { "Error": JSON.stringify(err) });
            Config.log(3, "Catched openURL url: ", err);
        });
    }
    linkingHandlerApps(url?: string) {
        Analytics.trackEvent("SNS clicked", { "URL": url ? url : `No address. Store id: ${this.store_id}` });
        if (!url) {
            return
        }
        let appLink = url;
        if (url.includes('instagram') || url.includes('facebook')) {
            if (url.includes('https://')) { }
            else appLink = `https://${url}`
        }
        else {
            if (url.includes('http://') || url.includes('https://')) { }
            else {
                appLink = `https://${appLink}`
            }
        }
        Linking.canOpenURL(appLink)
            .then(supported => {
                if (!supported) {
                    Config.log(3, "Not supported url: ", appLink);
                } else {
                    Linking.openURL(appLink).catch(err => {
                        Config.log(3, "Catched openURL url: ", err);
                    });
                }
            })
            .catch(error => {
                Analytics.trackEvent("ERROR: SNS clicked", { "Error": JSON.stringify(error) });
                Config.log(3, "Catched canopen error: ", error);
            });

    }

    toast2Seconds = (message = Config.i18n("alertErrorEmail")) => {
        if (this.timeOut) {
            clearTimeout(this.timeOut);
            this.setState({ toastMessage: "", toastVisible: false })
        }
        this.setState({ toastMessage: message, toastVisible: true })
        this.timeOut = setTimeout(() => {
            this.setState({ toastVisible: false, toastMessage: '' })
        }, 2500);
    }
    getDirectionAndroid = (index: number) => {
        let encodedName = encodeURIComponent(Config.i18nName(this.store!.store_name))
        this.setVisibleDirectionAndroid(false);
        Analytics.trackEvent("Get direction Android", { "type": this.androidList[index] });
        if (index === 0) {
            Linking.openURL(`kakaomap://look?p=${this.store!.lat},${this.store!.lon}`)
                .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [this.androidList[index]])))
        } else if (index === 1) {
            Linking.openURL(`nmap://place?lat=${this.store!.lat}&lng=${this.store!.lon}&name=${encodedName}`)
                .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [this.androidList[index]])))
        } else if (index === 2) {
            Linking.openURL(`https://maps.google.com/?q=loc:${this.store!.lat},+${this.store!.lon}+(${encodedName}))`)
                .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [this.androidList[index]])))
        }
    }
    getDirectionIOS = (store: Store) => {
        let encodedName = encodeURIComponent(Config.i18nName(store.store_name))
        const allMapOptions = [Config.i18n('actionSheetCancel'), Config.i18n('actionSheetKakaoMap'), Config.i18n('actionSheetNaverMap'), Config.i18n('actionSheetTMap'), Config.i18n('actionSheetGoogleMap')]
        ActionSheetIOS.showActionSheetWithOptions(
            {
                options: allMapOptions,
                // destructiveButtonIndex: 1,
                cancelButtonIndex: 0,
            },
            (buttonIndex) => {
                Analytics.trackEvent("Get direction iOS", { "type": allMapOptions[buttonIndex] });
                if (buttonIndex === 1) {
                    Linking.openURL(`kakaomap://look?p=${store.lat},${store.lon}`)
                        .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [allMapOptions[buttonIndex]])))
                } else if (buttonIndex === 2) {
                    Linking.openURL(`nmap://place?lat=${store.lat}&lng=${store.lon}&name=${encodedName}`)
                        .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [allMapOptions[buttonIndex]])))
                } else if (buttonIndex === 3) {
                    Linking.openURL(`tmap://?rGoName=${encodedName}&rGoX=${store.lon}&rGoY=${store.lat}`)
                        .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [allMapOptions[buttonIndex]])))
                } else if (buttonIndex === 4) {
                    Linking.openURL(`https://maps.google.com/?q=loc:${store.lat},+${store.lon}+(${encodedName}))&api=1`)
                        .catch((e) => this.toast2Seconds(Config.i18n("toastMessageInstall", [allMapOptions[buttonIndex]])))
                }
            },
        );
    }
    setVisibleDirectionAndroid(val: boolean) {
        this.setState({ directionAndroidModal: val })
    }
    renderStoreDetails(store: Store) {
        // Store pic or default pic.        
        const storePic = store.image_path ? { uri: Config.apiUrl + store.image_path, } : Config.images.noFoodPic;

        // Ratings
        let rating = 5;  // For alpha, all reviews are 5 stars!

        // Stars. Convert number to nearest number of stars or half stars.
        const percentStars = ((Math.round((rating / 5) * 10)) * 10) + "%";  // Rounded to the nearest 10's %

        let descriptionWrapper: JSX.Element | null = null;
        if (store.description !== null && store.description !== '') {
            descriptionWrapper = (<DGText style={styles.descriptionText}>{store.description}</DGText>);
        }

        // Business hours
        let timesIcon: JSX.Element | null = null;
        let openHoursString = '';
        let openDaysString = '';
        if (store.open_hours) openHoursString = store.open_hours;
        if (store.open_days) {
            if (openHoursString === '') {
                openDaysString = store.open_days;
            } else {
                // add a bar separator only when open_hours exists
                openDaysString = ' | ' + store.open_days;
            }
        }
        // if this store has open_hours or open_days prop, show the timer icon
        if (openHoursString !== '' || openDaysString !== '') timesIcon = <DGText style={styles.timesIcon}>{'\uf017'}</DGText>;

        const flatListHeader = (
            <View style={styles.listHeader}>
                <View style={styles.upper}>
                    <View style={styles.picWrapper}>
                        <Image style={styles.pic} source={storePic} />
                        <View style={styles.picOverlay}>
                            <DGText style={styles.offerTotalNum}>{this.total_offers}</DGText>
                            <DGText style={styles.offerTotalText}>{Config.i18n("storeOffers")}</DGText>
                        </View>
                    </View>
                    <View style={styles.timesWrapper}>
                        {/* <DGText style={styles.timesIcon}>{'\uf017'}</DGText>
                        <DGText style={styles.timesText}>{this.store.open_hours} | {this.store.open_days}</DGText> */}
                    </View>
                    <View style={styles.ratingAndFavsWrapper}>
                        <View style={styles.ratingWrapper}>
                            <DGText style={styles.ratingStars}>{'\uf005\uf005\uf005\uf005\uf005'}</DGText>
                            <DGText numberOfLines={1} ellipsizeMode='clip' style={[styles.ratingStars, styles.filledStars, { width: percentStars }]}>{'\uf005\uf005\uf005\uf005\uf005'}</DGText>
                        </View>
                        <View style={styles.favoritesWrapper}>
                            <DGFavorites
                                style={styles.favorites}
                                iconStyle={styles.favoritesIcon}
                                store={store}
                                simpleWord={true}
                            />
                        </View>
                    </View>
                </View>
                <View style={[styles.mid, Styles.common.dropShadowShallow]}>
                    <TouchableOpacity
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            flex: 1,
                            borderRightWidth: 0.5,
                            borderRightColor: Styles.colors.lightGrey,
                        }}
                        onPress={() => {
                            // this.toast2Seconds()
                            Platform.OS === 'android' ?
                                this.setVisibleDirectionAndroid(true) : this.getDirectionIOS(store)
                        }}>
                        <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20 }}>{'\uf5eb'}</DGText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.midLeft}
                        onPress={() => {
                            Analytics.trackEvent("Address clicked from Offers", { "Store": Config.i18nName(store.store_name) });

                            Config.newLat = parseFloat(String(store.lat));
                            Config.newLon = parseFloat(String(store.lon));
                            this.props.navigation.navigate('StoresMap')
                        }}>
                        <View style={styles.distanceWrapper}>
                            <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
                            <DGText>{store.distance.toFixed(1)}{Config.i18n("storeDistance")}</DGText>
                        </View>
                        <DGText style={styles.postalAddressText}>{store.postal_address}</DGText>
                    </TouchableOpacity>
                    <View style={styles.midRight}>
                        {/* <DGText style={styles.phoneNum}>{this.store.phone_num}</DGText> */}
                        {(() => {
                            const { phone_num } = store; phone_num && <TouchableOpacity
                                style={{ flex: 1, justifyContent: 'center' }}
                                onPress={() => this.linkingHandlerPhone(phone_num)}>
                                <DGText style={styles.homepageSolid}>
                                    {'\uf095'}
                                </DGText>
                            </TouchableOpacity>
                        })()}

                        {/* <DGText style={styles.homepage}>{this.store.homepage}</DGText> */}

                        <TouchableOpacity
                            style={{ flex: 1, justifyContent: 'center' }}
                            onPress={() => this.linkingHandlerApps(store.homepage)}>
                            {this.detectSNS(store.homepage)}
                        </TouchableOpacity>

                    </View>
                </View>
                {descriptionWrapper}
            </View >
        );

        let noOffersText: JSX.Element | null = null;
        if (this.offers.length === 0) {
            noOffersText = (
                <View style={styles.noOffersWrapper}>
                    <DGText style={styles.reminderText}>{Config.i18n("storeNoOffersList")}</DGText>
                </View>
            );
        }

        return (
            <View style={[Styles.common.mainBody, styles.mainBody]}>
                {/* <View style={styles.lower}> */}
                {/* {flatListHeader} */}
                <FlatList
                    style={styles.flatList}
                    data={this.offers}
                    renderItem={(item) => this.renderListItem(item)}
                    keyExtractor={(item, index) => index.toString()}
                    extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                    onRefresh={() => this.refreshList()}  // For pull-down refreshing.
                    refreshing={this.state.refreshing}
                    // numColumns={2}
                    ListHeaderComponent={flatListHeader}  // To have the store details scroll up, along with the list.
                    ListFooterComponent={noOffersText}
                />
                {/* </View> */}
            </View>
        );
    }

    render() {
        Config.log(3, "StoreOffers: render.");
        if (this.store) {
            return (
                <View style={Styles.common.mainContainer}>
                    {this.state.toastVisible ? <DGToastMessage message={this.state.toastMessage} /> : null}
                    <Header
                        left="back"
                        title={Config.i18nName(this.store.store_name)}
                    />
                    <Modal
                        animationType="fade"
                        transparent={true}
                        visible={this.state.directionAndroidModal}>
                        <TouchableOpacity
                            activeOpacity={1}
                            onPressOut={() => { this.setVisibleDirectionAndroid(false) }}
                            style={{ alignItems: 'center', justifyContent: 'center', height: '100%', backgroundColor: '#00000070' }}>
                            <TouchableWithoutFeedback >
                                <View style={{ width: '80%', backgroundColor: Styles.colors.backgroundWhite, alignItems: 'center', borderRadius: 10 }}>
                                    {this.androidList.map((item, index) => {
                                        return (
                                            <TouchableOpacity
                                                style={{ height: 50, width: '100%', padding: 10, borderBottomColor: Styles.colors.separatorGrey, borderBottomWidth: 0.5, alignItems: 'center', justifyContent: 'center' }}
                                                onPress={() => { this.getDirectionAndroid(index) }}
                                                key={index}>
                                                <DGText style={{ color: Styles.colors.textBlue }}>{item}</DGText>
                                            </TouchableOpacity>)
                                    })}
                                    {
                                        <TouchableOpacity
                                            style={{ height: 50, width: '100%', padding: 10, alignItems: 'center', borderRadius: 10, justifyContent: 'center' }}
                                            onPress={() => { this.setVisibleDirectionAndroid(false) }}>
                                            <DGText style={{ color: 'red' }}>{this.androidListCancel}</DGText>
                                        </TouchableOpacity>}
                                </View>
                            </TouchableWithoutFeedback>
                        </TouchableOpacity>
                    </Modal>
                    {this.renderStoreDetails(this.store)}
                </View >
            );
        }
        else {
            return (<LoadingPopup />);
        }
    }
}

const styles = StyleSheet.create({
    mainBody: {
        paddingBottom: 0,
    },
    upper: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        // paddingTop: 20,
        paddingBottom: 10,
        // paddingHorizontal: 30,
        // backgroundColor: 'pink',
    },

    listHeader: {
        width: '100%',
    },

    picWrapper: {
        width: '100%',
        // borderRadius: 10,
        height: 210,
        justifyContent: 'flex-start',
        alignItems: 'center',
        // backgroundColor: Styles.colors.backgroundWhite,
    },
    pic: {
        height: 200,
        width: '100%',
        // borderRadius: 10,
        backgroundColor: Styles.colors.lightGrey,
    },
    picOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 20,
        backgroundColor: Styles.colors.lightBlue1,
        // backgroundColor: 'pink',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 30,
        paddingVertical: 5,
        borderRadius: 10,
        // borderWidth: 1, borderColor: 'red',
    },
    offerTotalNum: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 30,
        marginRight: 10,
        // color: Styles.colors.textWhite,
    },
    offerTotalText: {
        fontSize: 18,
        color: Styles.colors.textWhite,
    },

    timesWrapper: {
        flexDirection: 'row',
        marginTop: 10,
        marginBottom: 5,
        // backgroundColor: 'blue',
    },
    timesIcon: {
        fontFamily: Styles.fonts.awesomeRegular,
        marginRight: 5,
        paddingTop: 3,
    },
    ratingAndFavsWrapper: {
        flexDirection: 'row',
    },
    ratingWrapper: {
        minWidth: 114,
        // backgroundColor: 'green',
    },
    ratingStars: {
        fontFamily: Styles.fonts.awesomeSolid,
        minHeight: 20,
        width: '100%',
        color: Styles.colors.disabledGrey,
        fontSize: 20,
    },
    filledStars: {
        position: 'absolute',
        top: 0,
        color: Styles.colors.textBlue,
        // height: 30,
        // backgroundColor: 'red',
    },
    favoritesWrapper: {
        // position: 'absolute',
        // top: 20,
        // right: 30,
        marginLeft: 30,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'green',
    },
    favorites: {
        flexDirection: 'row',
    },
    favoritesIcon: {
        fontSize: 22,
    },
    mid: {
        flexDirection: 'row',
        marginHorizontal: 10,
        padding: 10,
        borderRadius: 10,
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'blue',
        marginBottom: 10,
    },
    midLeft: {
        flex: 3,
        justifyContent: 'center',
        alignItems: 'center',
        borderRightWidth: 0.5,
        borderRightColor: Styles.colors.lightGrey,
        paddingHorizontal: 10
    },
    distanceWrapper: {
        flexDirection: 'row',
    },
    distanceIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        marginRight: 5,
    },
    postalAddressText: {
        color: Styles.colors.disabledGrey,
        fontSize: 12,
        lineHeight: 14,
        textAlign: 'center',
    },
    midRight: {
        flex: 2,
        justifyContent: 'space-around',
        alignItems: 'center',
        flexDirection: 'row'
    },
    homepageRegular: {
        lineHeight: 16,
        textAlign: 'center',
        fontFamily: Styles.fonts.awesomeRegular,
    },
    homepageSolid: {
        lineHeight: 16,
        textAlign: 'center',
        fontFamily: Styles.fonts.awesomeSolid,
    },
    homepageBrand: {
        lineHeight: 16,
        textAlign: 'center',
        fontFamily: Styles.fonts.awesomeBrands,
    },
    descriptionText: {
        textAlign: 'center',
        marginVertical: 5,
        // fontSize: 14,
        paddingHorizontal: 20,
    },
    lower: {
        flex: 1,
        marginTop: 10,
        width: '100%',
        paddingHorizontal: 5,
        // backgroundColor: 'cyan',
    },
    lowerHeader: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },

    flatList: {
        // marginTop: 10,
        // paddingHorizontal: 5,
        width: '100%',
        // backgroundColor: 'yellow',
    },
    itemWrapper: {
        margin: 5,
        padding: 5,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    itemDisabledWrapper: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        backgroundColor: Styles.colors.whiteOverlay,
        justifyContent: 'center',
        padding: 5,
    },
    itemPicSoldoutWrapper: {
        alignSelf: 'flex-start',
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'yellow',
    },
    itemPicSoldoutText: {
        // textAlign: 'center',
        // paddingLeft: 17,
        color: Styles.colors.textBlue,
    },
    itemBodyWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        // width: '100%',
        // padding: 5,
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
        fontSize: 16,
    },
    itemRightLowerWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    itemPricesWrapper: {
        // flexDirection: 'row',
        // borderWidth: 1, borderColor: 'red',
    },
    itemPriceLeftWrapper: {
        // borderWidth: 1, borderColor: 'red',
    },
    itemPriceSale: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        // color: Styles.colors.textBlue,
        color: Styles.colors.pricesColor2,
    },
    itemPriceRightWrapper: {
        // borderWidth: 1, borderColor: 'green',
    },
    itemPriceDiscount: {
        fontSize: 10,
    },
    itemPriceOriginal: {
        textAlign: 'right',
        fontSize: 14,
        lineHeight: 14,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        // textDecorationColor: 'red',
    },
    itemPickupText: {
        fontSize: 12,
    },
    itemSellByDateText: {
        fontSize: 12
    },
    noOffersWrapper: {
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    reminderText: {
        width: 250,
        textAlign: 'center',
    },
});
