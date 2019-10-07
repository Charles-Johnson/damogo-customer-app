import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    FlatList,
    Image,
    Linking,
    Platform,
    Alert,
    ActionSheetIOS
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
// import DGTextInput from './common/DGTextInput';
// import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';
import DGFavorites from './common/DGFavorites';

export default class StoreOffers extends React.Component {
    state = {
        refreshing: false,
        refreshToggle: false,
        refreshToggleFavs: false,  // Using separate one, because refreshToggle is also tied to the Flatlist.
    }

    store_id = this.props.navigation.state.params.store_id;
    gotStoreDetails = false;  // This is to only show the loading screen once at the beginning. The Flatlist has its own spinner.
    store = {};
    offers = [];
    total_offers = 0;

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

    notificationsUpdatedHandler = (data) => {
        Config.log(3, "StoreOffers: notificationsUpdatedHandler: handler: List updated.");

        if (Config.exists('type', data) && (data.type === "CANCELLED" || data.type === "NEWOFFER")) {
            // First, close other dialog/modals.
            this.refreshList();
        }
    }

    refreshList() {
        Config.log(3, "StoreOffers: refreshList.");

        this.setState({ refreshing: true, });

        ApiConn.getStoreOffers(this.store_id)
            .then((results) => {
                Config.log(5, "StoreOffers: refreshList: getStoreOffers: results:", results);

                this.gotStoreDetails = true;

                if (Config.exists('store', results)) {
                    this.store = results.store;
                }

                if (Config.exists('offers', results) && Array.isArray(results.offers)) {
                    this.offers = results.offers;

                    this.total_offers = 0;
                    for (let i = 0; i < this.offers.length; i++) {
                        this.total_offers += this.offers[i].offer_qty;
                    }

                    this.offers = this.offers.concat(results.sold_out);
                }

                this.setState({ refreshing: false, refreshToggle: !this.state.refreshToggle, });
            })
            .catch((error) => {
                Config.log(1, "StoreOffers: refreshList: getStoreOffers: CATCH: error:", error);
            });
    }

    renderListItem(inItem) {
        const thisItem = inItem.item;
        Config.log(5, "StoreOffers: renderListItem: thisItem:", thisItem);

        const itemPic = (Config.exists("image_path", thisItem)) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let unitText = "";
        if (thisItem.unit !== "") {
            if (Config.exists(thisItem.unit, Config.i18n("unitOptions"))) {
                // unitText = " (" + Config.i18n("unitOptions")[thisItem.unit] + ")";
                unitText = " - " + Config.i18n("unitOptions")[thisItem.unit];
            }
            else {
                // unitText = " (" + thisItem.unit + ")";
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
                            <DGText style={styles.numOffersText}>{thisItem.offer_qty} {Config.i18n("itemsAvailable")}</DGText>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceRightWrapper}>
                                {/* <DGText style={styles.itemPriceDiscount}>-{thisItem.discount}%</DGText> */}
                                <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [thisItem.original_price])}</DGText>
                            </View>
                            <View style={styles.itemPriceLeftWrapper}>
                                <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price])}</DGText>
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
                    onPress={() => this.props.navigation.navigate("OfferDetail", { store_id: this.store_id, product_id: thisItem.product_id, refreshStoreOffers: () => this.refreshList(), })}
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
    detectSNS(link) {
        if (link.includes('instagram')) return <DGText style={styles.homepageBrand}>{'\uf16d'}</DGText>
        else if (link.includes('facebook')) return <DGText style={styles.homepageBrand}>{'\uf09a'}</DGText>
        else return <DGText style={styles.homepageSolid}>{'\uf0c1'}</DGText>
    }
    linkingHandlerPhone(url) {
        let handledUrl = ""
        if (Platform.OS === 'android') {
            handledUrl = `tel:${url.replace(/\D+/g, "")}`
        }
        else {
            handledUrl = `telprompt:${url.replace(/\D+/g, "")}`
        }
        Linking.openURL(handledUrl).catch(err => {
            Config.log(3, "Catched openURL url: ", err);
        });
    }
    linkingHandlerApps(url) {
        // 3 ways to open FB application:
        // appLink = `fb://profile/${faceBookId}`
        // appLink = `fb://facewebmodal/f?href=https://www.facebook.com/pages/Arabic-House/535388983181812`
        // appLink = `fb://page/535388983181812`

        let appLink = url;
        // if (url.includes('instagram')) {
        //     let lastSlash = url.replace(/\/$/, "");
        //     let splitted = lastSlash.split('/');
        //     let username = splitted[splitted.length - 1];
        //     appLink = `instagram://user?username=${username}` // Android works
        // }
        // else if (url.includes('facebook')) {
        //     if (url.includes('id=')) {
        //         let sliced = url.slice(url.indexOf('id='))
        //         let faceBookId = sliced.replace(/\D+/, "");
        //         appLink = `fb://profile/${faceBookId}` // android works
        //     } else if (url.includes('pages')) {
        //         let lastSlash = url.replace(/\/$/, "");
        //         let splitted = lastSlash.split('/');
        //         let username = splitted[splitted.length - 1];
        //         appLink = `fb://page/${username}` // android works
        //     }
        //     else if (url.includes('https')) {
        //         appLink = `fb://facewebmodal/f?href=${url}` // android works
        //     }
        //     // other ways most likely will fail
        // } else {
        //     if (appLink) {
        //         if (appLink.includes('http://')) { }
        //         else if (appLink.includes('https://')) { }
        //         else {
        //             appLink = `http://${appLink}`
        //         }
        //     }
        // }
        // console.log("OPEN final? appLink: ", appLink)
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
                Config.log(3, "Catched canopen error: ", error);
            });

    }
    renderStoreDetails() {
        // Store pic or default pic.        
        const storePic = (Config.exists("image_path", this.store)) ? { uri: Config.apiUrl + this.store.image_path, } : Config.images.noFoodPic;

        // Ratings
        let rating = 5;  // For alpha, all reviews are 5 stars!
        // let rating = this.store.rating;
        // if (!isNaN(rating)) { rating = Math.round(parseFloat(rating) * 10) / 10; }  // Try to make the rating only have 1 decimal place.

        // Stars. Convert number to nearest number of stars or half stars.
        const percentStars = ((Math.round((rating / 5) * 10)) * 10) + "%";  // Rounded to the nearest 10's %
        // Config.log(5, "StoreOffers: renderStoreDetails: percentStars:", percentStars);

        // Header for the list of offers.
        // const flatListHeader = (
        //     <View style={styles.lowerHeader}>
        //         <DGText style={styles.offerTotalNum}>{this.total_offers}</DGText>
        //         <DGText style={styles.offerTotalText}>{Config.i18n("storeOffers")}</DGText>
        //     </View>
        // );

        let descriptionWrapper = null;
        if (this.store.description !== null && this.store.description !== '') {
            descriptionWrapper = (<DGText style={styles.descriptionText}>{this.store.description}</DGText>);
        }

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
                        <DGText style={styles.timesIcon}>{'\uf017'}</DGText>
                        <DGText style={styles.timesText}>{this.store.open_hours} | {this.store.open_days}</DGText>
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
                                store={this.store}
                                simpleWord={true}
                            // onPress={(newNum) => { this.store.num_favorites = newNum; }}
                            />
                        </View>
                    </View>
                </View>
                <View style={[styles.mid, Styles.common.dropShadowShallow]}>
                    <TouchableOpacity
                        style={{
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                        onPress={() => {
                            // var url = Platform.OS === 'android' ? `geo:${this.store.lat},${this.store.lon}` : `maps:${this.store.lat},${this.store.lon}?q='Label'`;
                            // Linking.canOpenURL(url)
                            //     .then(supported => {
                            //         if (supported) {
                            //             Linking.openURL(url);
                            //         } else {
                            //             console.log('Don\'t know how to open URI: ' + url);
                            //         }
                            //     })
                            //     .catch(error => {
                            //         Config.log(3, "Catched canopen error: ", error);
                            //     });

                            ActionSheetIOS.showActionSheetWithOptions(
                                {
                                    options: ['Cancel', 'KakaoMap', 'Naver Maps', 'T Map', 'Apple Maps'],
                                    // destructiveButtonIndex: 1,
                                    cancelButtonIndex: 0,
                                },
                                (buttonIndex) => {
                                    if (buttonIndex === 1) {
                                        Linking.canOpenURL(`kakaomap://look?p=${this.store.lat},${this.store.lon}`)
                                            .then(supported => {
                                                if (supported) {
                                                    Linking.openURL(`kakaomap://look?p=${this.store.lat},${this.store.lon}`);
                                                } else {
                                                    Config.log(3, 'Don\'t know how to open URI: ');
                                                }
                                            })
                                            .catch(error => {
                                                Config.log(3, "Catched canopen error: ", error);
                                            });
                                    } else if (buttonIndex === 2) {
                                        Linking.canOpenURL(`nmap://place?lat=${this.store.lat}&lng=${this.store.lon}&name=${this.store.store_name}`)
                                            .then(supported => {
                                                if (supported) {
                                                    Linking.openURL(`nmap://place?lat=${this.store.lat}&lng=${this.store.lon}&name=${this.store.store_name}`);
                                                } else {
                                                    Config.log(3, 'Don\'t know how to open URI: ');
                                                }
                                            })
                                            .catch(error => {
                                                Config.log(3, "Catched canopen error: ", error);
                                            });
                                    } else if (buttonIndex === 3) {
                                        Linking.canOpenURL(`tmap://${this.store.lat},${this.store.lon}`)
                                            .then(supported => {
                                                if (supported) {
                                                    Linking.openURL(`tmap://search?query=강남역`);
                                                } else {
                                                    Config.log(3, 'Don\'t know how to open URI: ');
                                                }
                                            })
                                            .catch(error => {
                                                Config.log(3, "Catched canopen error: ", error);
                                            });
                                    } else if (buttonIndex === 4) {
                                        Linking.canOpenURL(`maps:${this.store.lat},${this.store.lon}`)
                                            .then(supported => {
                                                if (supported) {
                                                    Linking.openURL(`maps:${this.store.lat},${this.store.lon}?q=${this.store.store_name}`);
                                                } else {
                                                    Config.log(3, 'Don\'t know how to open URI: ');
                                                }
                                            })
                                            .catch(error => {
                                                Config.log(3, "Catched canopen error: ", error);
                                            });
                                        // `maps:${this.store.lat},${this.store.lon}?q='Label'`
                                    }
                                },
                            );
                        }}>
                        <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 15 }}>{'\uf5eb'}</DGText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.midLeft}
                        onPress={() => {
                            Config.newLat = parseFloat(this.store.lat);
                            Config.newLon = parseFloat(this.store.lon);
                            this.props.navigation.navigate('StoresMap')
                        }}>
                        <View style={styles.distanceWrapper}>
                            <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
                            <DGText style={styles.distanceText}>{this.store.distance}{Config.i18n("storeDistance")}</DGText>
                        </View>
                        <DGText style={styles.postalAddressText}>{this.store.postal_address}</DGText>
                    </TouchableOpacity>
                    <View style={styles.midRight}>
                        {/* <DGText style={styles.phoneNum}>{this.store.phone_num}</DGText> */}
                        <TouchableOpacity
                            style={{ flex: 1, justifyContent: 'center' }}
                            onPress={() => this.linkingHandlerPhone(this.store.phone_num)}>
                            <DGText style={styles.homepageSolid}>
                                {'\uf095'}
                            </DGText>
                        </TouchableOpacity>

                        {/* <DGText style={styles.homepage}>{this.store.homepage}</DGText> */}

                        <TouchableOpacity
                            style={{ flex: 1, justifyContent: 'center' }}
                            onPress={() => this.linkingHandlerApps(this.store.homepage)}>
                            {this.detectSNS(this.store.homepage)}
                        </TouchableOpacity>

                    </View>
                </View>
                {descriptionWrapper}
            </View >
        );

        let noOffersText = null;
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

        let bodyView = null;
        if (this.gotStoreDetails) {
            bodyView = this.renderStoreDetails();
        }
        else {
            return (<LoadingPopup />);
        }

        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="back"
                    title={Config.i18nName(this.store.store_name)}
                // right={{
                //     icon: '\uf1e0',
                //     onPress: () => { Config.log(3, "StoreOffers: render: Header: right icon pressed."); },
                // }}
                />
                {bodyView}
            </View >
        );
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
        width: 114,
        // backgroundColor: 'green',
    },
    ratingStars: {
        fontFamily: Styles.fonts.awesomeSolid,
        height: 20,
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
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRightWidth: 0.5,
        borderRightColor: Styles.colors.lightGrey,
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
        flex: 1,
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
