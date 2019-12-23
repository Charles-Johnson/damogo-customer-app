import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    FlatList,
    Image,
    BackHandler,
} from 'react-native';
import Analytics from 'appcenter-analytics';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
// import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGFavorites from './common/DGFavorites';
import FilterModal from './common/FilterModal';
import DGPopUpNews from "./common/DGPopUpNews";
import DGToastMessage from './common/DGToastMessage';

import ApiConn from './services/ApiConn';

export default class AllStoresList extends React.Component {
    state = {
        refreshing: false,
        refreshToggle: false,
        refreshToggleFavs: false,  // Using separate one, because refreshToggle is also tied to the Flatlist.
        filterVisible: false,
        showEmpty: false,
        toastVisible: false,
        toastMessage: ''

    }
    exitAllow = false;
    allFilters = null;
    backHandler = null;
    timeOut;
    blurListener;

    handleBackPress = () => {
        console.log("handleBackPress: this.exitAllow: ", this.exitAllow)
        if (Config.filterSearch) {
            Config.filterSearch = "";
            this.setState({ refreshToggle: !this.state.refreshToggle }, () => { this.refreshList(); })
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
    componentWillBlur = () => {
        Config.log(5, "AllStoresList: componentWillBlur")
        this.backHandler.remove()
    }
    componentDidMount() {
        Config.log(3, "AllStoresList: componentDidMount.");
        this.blurListener = this.props.navigation.addListener('willBlur', this.componentWillBlur);
        this.focusListener = this.props.navigation.addListener('didFocus', () => {
            this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
        });
        // console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa: ", Config.news.article_seen)
        // Listen for any changes in the templates list.
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);  // Can't use an anonymous arrow function here, since we need the reference to remove, later.

        Config.addFavoritesListener(this.favoritesUpdatedHandler);  // Listen for changes in the favorites list.

        // TODO:
        if (typeof Config.newStoreNotification === 'function') {
            Config.notificationNavigation();  // If there was a notification that opened the app, do whatever it needs.
            Config.notificationNavigation = null;
        }

        // Get templates from API server from beginning.
        // this.refreshList();  // Moved this to the splash screen and login, to make the app appear more responsive when this screen loads.
    }

    componentWillUnmount() {
        Config.log(3, "AllStoresList: componentWillUnmount.");
        this.backHandler.remove()
        this.blurListener.remove()
        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);  // Should be the same function and reference as when it was added, prior.

        Config.removeFavoritesListener(this.favoritesUpdatedHandler);
    }

    offersUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "AllStoresList: offersUpdatedHandler: handler: List updated.");

        this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, showEmpty: (Config.allOffers.length === 0) });  // Stop the spinner! Refresh page with results!
    };

    favoritesUpdatedHandler = () => {
        Config.log(3, "AllStoresList: favoritesUpdatedHandler: handler: List updated.");

        this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
        // this.refreshList();  // Update the list so that the numbers update, as well.
    };

    refreshList = () => {
        Config.log(3, "AllStoresList: refreshList.");

        this.setState({ refreshing: true, showEmpty: false, });  // Start the spinner!
        // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!

        Config.filterSearch = Config.filterSearch.trim();
        ApiConn.getStores([]);  // Get new list of uploads from the API server!
    };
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

    filterPressed = () => {
        Config.log(3, "AllStoresList: filterPressed.");
        Analytics.trackEvent("Filter clicked");

        this.setState({ filterVisible: true });
    };

    closeFilter = () => {
        Config.log(3, "AllStoresList: closeFilter.");
        Config.log(5, "AllStoresList: closeFilter: filters:", JSON.parse(Config.filters));
        Analytics.trackEvent("Filter closed", { "Filters": Config.filters });

        // this.allFilters = inFilters;

        this.setState({ filterVisible: false });

        this.refreshList();
    };

    renderHeaderTitle() {
        // Config.log(3, "AllStoresList: renderHeaderTitle.");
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
                iconRightWrapperStyle={{ width: 20 }}
                iconRightClick={() => { Config.filterSearch = ""; this.refreshList(); }}
                maxLength={50}
            />
        );
    }

    renderListItem = (listItem) => {
        // Config.log(5, "AllStoresList: renderListItem: listItem.item:", listItem.item);

        const thisItem = listItem.item;

        let tilePic = Config.exists('image_path', thisItem) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let rating = 5;  // For alpha, all reviews are 5 stars!
        // let rating = thisItem.rating;
        // if (!isNaN(rating)) { rating = Math.round(parseFloat(rating) * 10) / 10; }  // Try to make the rating only have 1 decimal place.
        // Config.log(5, "AllStoresList: renderListItem: rating:", rating);

        let tileOverlay = null;
        let picOverlay = null;
        if (parseInt(thisItem.discount) === 0) {  // Using discount to see if the icon needs to be greyed out. Sold out offers have 0 discount.
            let totalText = Config.i18n("overlaySoldOut");  // Assuming it is sold out.
            if (thisItem.sold_offer_qty === 0) { totalText = Config.i18n("overlayNoOffers"); } // However, there may have never been offers to begin with.

            tileOverlay = (<View style={styles.thisItemNoItemsOverlay} />);

            picOverlay = (
                <View style={styles.thisPicNoItemsOverlay}>
                    <DGText style={styles.itemPriceSale}>{totalText}</DGText>
                </View>
            );
        }
        else {
            // picOverlay = (
            //     <View style={styles.tilePicPriceOverlay}>
            //         {/* <DGText style={styles.tileStoreNameText}>{Config.i18nName(thisItem.store_name)}</DGText> */}
            //         <View style={styles.itemPriceLeftWrapper}>
            //             <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price])}</DGText>
            //         </View>
            //         <View style={styles.itemPriceRightWrapper}>
            //             <DGText style={styles.itemPriceDiscount}>-{Math.round(thisItem.discount)}%</DGText>
            //             <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [thisItem.original_price])}</DGText>
            //         </View>
            //     </View>
            // );

            picOverlay = (
                <View style={styles.tilePicPriceOverlay}>
                    <View style={styles.itemDiscountRibbon}>
                        <View style={styles.itemPriceRibbonMain}>
                            <DGText style={styles.itemPriceDiscount}>{Math.round(thisItem.discount)}%</DGText>
                        </View>
                        <View style={styles.itemPriceRibbonBottom}>
                            {/* <View style={styles.itemPriceRibbonTail} />
                            <View style={[styles.itemPriceRibbonTail, styles.itemPriceRibbonTailRight]} /> */}
                        </View>
                    </View>
                    <View style={styles.itemPriceOriginalWrapper}>
                        <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [thisItem.original_price])}</DGText>
                    </View>
                    <View style={styles.itemPriceSaleWrapper}>
                        <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price])}</DGText>
                    </View>
                </View>
            );
        }

        // const pickupText = Config.i18n("storePickup") + " " + Config.i18nTime(thisItem.pickup_start_time) + " - " + Config.i18nTime(thisItem.pickup_end_time);
        const pickupText = Config.exists('pickup_start_time', thisItem) && Config.exists('pickup_end_time', thisItem)
            ?
            (<React.Fragment>
                <DGText style={styles.tileStoreHoursIcon}>{'\uf017'}</DGText>
                <DGText style={styles.tileStoreHoursText}>{Config.i18nTime(thisItem.pickup_start_time)}</DGText>
                <DGText style={styles.tileStoreHoursText}> - </DGText>
                <DGText style={styles.tileStoreHoursText}>{Config.i18nTime(thisItem.pickup_end_time)}</DGText>
            </React.Fragment>
            )
            : null;

        return (
            <TouchableOpacity
                style={[Styles.common.dropShadowShallow, styles.tileOuterWrapper]}
                onPress={() => {
                    this.props.navigation.navigate("StoreOffers", { store_id: thisItem.store_id, });
                    Analytics.trackEvent("Store clicked", { "store name": thisItem.store_name, "orders": thisItem.offer_qty });
                }}>
                <View style={styles.tileInnerWrapper}>
                    <View style={styles.tileUpper}>
                        <Image style={styles.tilePic} source={tilePic} />
                        {picOverlay}
                    </View>
                    <View style={styles.tileLower}>
                        <View style={styles.tileLowerTop}>
                            <View style={styles.tileStoreNameWrapper}>
                                <DGText style={styles.tileStoreNameText}>{Config.i18nName(thisItem.store_name)}</DGText>
                            </View>
                            <View style={styles.tileStoreHours}>
                                {pickupText}
                                {/* <DGText style={styles.tileStoreHoursText}>{Config.i18n("storePickup")} </DGText> */}
                                {/* <DGText style={styles.tileStoreHoursIcon}>{'\uf017'}</DGText> */}
                                {/* <DGText style={styles.tileStoreHoursText}>{Config.i18nTime(thisItem.pickup_start_time)}</DGText>
                                <DGText style={styles.tileStoreHoursText}> - </DGText>
                                <DGText style={styles.tileStoreHoursText}>{Config.i18nTime(thisItem.pickup_end_time)}</DGText> */}
                                {/* <DGText style={styles.tileStoreHoursText} numberOfLines={1}>{pickupText}</DGText> */}
                            </View>
                        </View>
                        <View style={styles.tileLowerBottom}>
                            <View style={styles.tileLowerLeft}>
                                <View style={styles.tileStoreLeftWrapper}>
                                    {/* <View style={styles.tileStoreRatingWrapper}>
                                        <DGText style={styles.tileStoreRatingIcon}>{'\uf005'}</DGText>
                                        <DGText style={styles.tileStoreRatingText}>{rating}</DGText>
                                    </View> */}
                                    <View style={styles.tileFavoritesWrapper}>
                                        <DGFavorites
                                            style={styles.tileFavorites}
                                            iconStyle={styles.tileFavoritesIcon}
                                            store={thisItem}
                                            refreshHandler={this.refreshList}
                                        />
                                    </View>
                                </View>
                            </View>
                            <View style={styles.tileLowerRight}>
                                <View style={styles.tileNumbersWrapper}>
                                    <DGText style={styles.tileNumbersText}>{thisItem.offer_qty}</DGText>
                                    <DGText style={styles.tileCaptionText}>{Config.i18n("storeOffers")}</DGText>
                                </View>
                                <View style={styles.tileNumbersWrapper}>
                                    <DGText style={styles.tileNumbersText}>{(thisItem.distance > 99) ? '99+' : thisItem.distance}</DGText>
                                    <DGText style={styles.tileCaptionText}>{Config.i18n("storeDistance")}</DGText>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
                {tileOverlay}
            </TouchableOpacity>
        );
    }

    render() {
        Config.log(5, "AllStoresList: render,");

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
                {/* TODO: detect visible or not */}
                {/* 2 condition screen seen and article seen for close and close forever */}
                {/* {(JSON.parse(Config.news).article_seen === "no") ? < DGPopUpNews /> : null} */}
                {this.state.toastVisible ? <DGToastMessage message={this.state.toastMessage} /> : null}
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    {(this.state.filterVisible) ? (
                        <FilterModal
                            filters={this.allFilters}
                            onClose={this.closeFilter}
                        />
                    ) : null}
                    {(this.state.showEmpty) ? (
                        <TouchableOpacity
                            style={{ marginTop: 20 }}
                            onPress={this.filterPressed}>
                            <View>
                                <DGText style={styles.reminderText}>
                                    {Config.i18n("emptyOffersList")}
                                </DGText>
                            </View>
                        </TouchableOpacity>
                    ) : (
                            <FlatList
                                style={styles.flatList}
                                data={Config.allOffers}
                                renderItem={this.renderListItem}
                                keyExtractor={(item, index) => index.toString()}
                                extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                                onRefresh={this.refreshList}  // For pull-down refreshing.
                                refreshing={this.state.refreshing}
                                numColumns={1}
                            />
                        )}
                </View>
            </View >
        );
    }
}

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: 'rgb(240, 255, 255)'
    },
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
        padding: 3,
        paddingBottom: 0,
        // backgroundColor: 'red',
    },
    flatList: {
        // padding: 10,  // Padding on the FlatList cancels out the centering. Annoying.
        width: '100%',
        // backgroundColor: 'lime',
    },
    tileOuterWrapper: {
        flex: 1 / 2,  // To fix the last row, if there are not enough components to fill the row.
        borderTopWidth: 0,  // Sometimes the drop shadow doesn't show unless there's a border.
        elevation: 5,
        margin: 10,
        // marginVertical: 5,
    },
    tileInnerWrapper: {
        flex: 1,
        // margin: 5,
        // padding: 5,
        // width: '50%',
        // backgroundColor: 'cyan',
        padding: 5,
        // borderWidth: 1, borderColor: Styles.colors.separatorGrey,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    tileUpper: {
        // height: 125,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'pink',
    },
    tilePic: {
        height: 150,
        // height: 200,
        width: '100%',
        // backgroundColor: 'green',
    },
    thisItemNoItemsOverlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: Styles.colors.whiteOverlay,  // Overlay now is on the whole tile, not just the pic.
        justifyContent: 'center',
        alignItems: 'center',
    },
    thisPicNoItemsOverlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        // backgroundColor: Styles.colors.whiteOverlay,  // Overlay now is on the whole tile, not just the pic.
        justifyContent: 'center',
        alignItems: 'center',
    },
    thisPicNoItemsText: {
        marginTop: 50,
        color: Styles.colors.textWhite,
        // color: Styles.colors.textBlue,
    },
    tilePicPriceOverlay: {
        position: 'absolute',
        height: '100%',
        width: '100%',
        // backgroundColor: Styles.colors.whiteOverlay,
        // justifyContent: 'center',
        // alignItems: 'center',
        // flexDirection: 'row',
        // bottom: 10,
        // height: 30,
    },
    itemDiscountRibbon: {
        position: 'absolute',
        top: 0,
        left: 10,
        width: 26,
        height: 60,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    itemPriceRibbonMain: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 25,
        width: '100%',
        backgroundColor: Styles.colors.backgroundBlue,
    },
    itemPriceRibbonBottom: {
        // flexDirection: 'row',
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderRightWidth: 13,
        borderRightColor: Styles.colors.backgroundBlue,
        borderLeftWidth: 13,
        borderLeftColor: Styles.colors.backgroundBlue,
        borderBottomWidth: 13,
        borderBottomColor: 'transparent',
    },
    // itemPriceRibbonTail: {
    //     width: 0,
    //     height: 0,
    //     backgroundColor: 'transparent',
    //     borderStyle: 'solid',
    //     borderRightWidth: 13,
    //     borderRightColor: 'transparent',
    //     borderTopWidth: 13,
    //     borderTopColor: Styles.colors.backgroundBlue,
    // },
    // itemPriceRibbonTailRight: {
    //     transform: [{ rotate: '180deg' }],
    // },
    itemPriceDiscount: {
        textAlign: 'center',
        fontSize: 11,
        color: Styles.colors.textWhite,
        // textAlign: 'right',
        // paddingRight: 5,
        // fontSize: 10,
    },
    itemPriceSaleWrapper: {
        position: 'absolute',
        bottom: 5,
        right: 10,
        backgroundColor: Styles.colors.backgroundBlue,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 7,
        // paddingVertical: 0,
        borderRadius: 20,
        // borderWidth: 1, borderColor: 'red',
        // justifyContent: 'flex-end',
        // alignItems: 'flex-end',
    },
    noOffersOverlayWrapper: {
        position: 'absolute',
        // transform: [{ rotate: '45deg' }],
        backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 2,
        borderRadius: 20,
    },
    itemPriceSale: {
        // fontFamily: Styles.fonts.mainFontBold,
        // marginRight: 5,
        fontSize: 20,
        color: Styles.colors.textWhite,
        // backgroundColor: 'red',
        // lineHeight: 30,
        // color: Styles.colors.textBlue,
        // color: Styles.colors.textWhite,
    },
    itemPriceOriginalWrapper: {
        position: 'absolute',
        bottom: 27,
        right: 7,
        backgroundColor: Styles.colors.backgroundWhite,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
        // paddingVertical: 3,
        borderRadius: 20,
        // borderWidth: 1, borderColor: 'green',
    },
    itemPriceOriginal: {
        fontSize: 12,
        // lineHeight: 20,
        textDecorationLine: 'line-through',
        textDecorationStyle: 'solid',
        color: Styles.colors.textBlue,
        // textDecorationColor: 'red',
    },
    tileStoreNameText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    tileLower: {
        // flexDirection: 'row',
        // height: 90,
        paddingTop: 5,
        // backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'yellow',
    },
    tileLowerTop: {

    },
    tileLowerBottom: {
        flexDirection: 'row',
        // backgroundColor: 'pink',
    },
    tileLowerLeft: {
        // flex: 1,
        width: 60,
        marginRight: 5,
        // backgroundColor: 'yellow',
    },
    tileStoreLeftWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    tileStoreHoursIcon: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 12,
        marginRight: 5,
    },
    tileStoreRatingWrapper: {
        // flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tileStoreRatingIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        color: Styles.colors.lightBlue2,
        fontSize: 14,
        // marginRight: 5,
    },
    tileStoreRatingText: {
        color: Styles.colors.lightBlue2,
        fontSize: 12,
    },
    tileStoreHours: {
        flexDirection: 'row',
    },
    tileStoreHoursText: {
        fontSize: 12,
    },
    tileFavoritesWrapper: {
        // position: 'absolute',
        // top: 20,
        // right: 30,
        // marginLeft: 15,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: 'green',
    },
    tileFavorites: {
        // flexDirection: 'row',
    },
    tileFavoritesIcon: {
        fontSize: 16,
    },
    tileLowerRight: {
        flex: 1,
        // height: '100%',
        flexDirection: 'row',
        // justifyContent: 'space-around',
        justifyContent: 'flex-end',
        alignItems: 'center',
        // backgroundColor: 'cyan',
    },
    tileNumbersWrapper: {
        // flex: 1,
        // height: '100%',
        marginLeft: 5,
        justifyContent: 'center',
        alignItems: 'center',
        // width: 30,
        // backgroundColor: 'green',
    },
    tileNumbersText: {
        fontFamily: Styles.fonts.mainFontBold,
        // fontSize: 20,
        fontSize: 18,
    },
    tileCaptionText: {
        // fontFamily: Styles.fonts.mainFontBold,
        fontSize: 10,
    },
    reminderText: {
        width: 250,
        textAlign: 'center',
    },
});