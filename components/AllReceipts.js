import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Image,
    FlatList,
    Alert,
} from 'react-native';

import { NavigationActions } from 'react-navigation';
import Analytics from 'appcenter-analytics';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
import DGText from './common/DGText';

import ApiConn from './services/ApiConn';

// Display component for choosing a number.
export default class AllReceipts extends React.Component {

    state = {
        refreshing: false,
        refreshToggle: false,
    }

    // allReceipts = [];
    allReceipts = null;

    focusListener = null;

    componentDidMount() {
        Config.log(3, "AllReceipts: componentDidMount.");

        this.focusListener = this.props.navigation.addListener('willFocus', () => { this.receiptsFocused(); });

        if (Config.sessionToken !== "") {
            // Config.addFavoritesListener(this.receiptsUpdatedHandler);  // Listen for changes in the receipts list.

            this.refreshList();
        }
    }

    componentWillUnmount() {
        Config.log(3, "AllReceipts: componentWillUnmount.");

        this.focusListener.remove();

        // if (Config.sessionToken !== "") {
        //     Config.removeFavoritesListener(this.receiptsUpdatedHandler);
        // }
    }

    // receiptsUpdatedHandler = () => {
    //     Config.log(3, "AllReceipts: receiptsUpdatedHandler: handler: List updated.");

    //     // this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
    //     // this.refreshList();  // So that the numbers update, as well.
    // }

    receiptsFocused() {
        if (Config.sessionToken === "") {
            Alert.alert(
                Config.i18n("notLoggedInReceiptsTitle"),
                Config.i18n("notLoggedInReceiptsText"),
                [
                    {
                        text: Config.i18n("alertCancel"), onPress: async () => {
                            Config.log(5, "AllReceipts: componentDidMount: Not logged in, pressed Cancel!");

                            this.props.navigation.goBack();
                        }
                    },
                    {
                        text: Config.i18n("alertLogin"), onPress: async () => {
                            Config.log(5, "AllReceipts: componentDidMount: Not logged in, pressed Login!");

                            Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "Login" })], 0);
                        }
                    },
                ]
            );
        }
        else {
            this.refreshList();
        }
    }

    refreshList() {
        Config.log(3, "AllReceipts: refreshList.");

        this.setState({ refreshing: true, });

        ApiConn.getAllReceipts()
            .then((results) => {
                Config.log(5, "AllReceipts: refreshList: results:", results);

                this.allReceipts = results.reverse().filter((item) => item.order_status_code !== "C");  // Reverse to have the newer ones on top.

                this.setState({
                    refreshing: false,
                    refreshToggle: !this.state.refreshToggle,
                });
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: getAllReceipts", { "Error": JSON.stringify(error) });
                Config.log(1, "AllReceipts: refreshList: CATCH: error:", error);
                this.setState({ refreshing: false, });
            });
    }

    renderListItem(inItem) {
        const thisItem = inItem.item;
        Config.log(5, "AllReceipts: renderListItem: thisItem:", thisItem);

        const itemPic = (Config.exists("image_path", thisItem)) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        return (
            <TouchableOpacity
                style={[styles.itemWrapper, Styles.common.dropShadowShallow]}
                // onPress={() => this.props.navigation.navigate("OfferDetail", { store_id: thisItem.store_id, product_id: thisItem.product_id, order_id: thisItem.order_id, refresh: () => { }, })}
                onPress={() => this.props.navigation.navigate("OfferDetail", { receipt_code: thisItem.receipt_code, })}
            >
                <View style={styles.itemLeftWrapper}>
                    <Image style={[Styles.common.itemPic, styles.itemPic]} source={itemPic} />
                </View>
                <View style={styles.itemRightWrapper}>
                    <View style={styles.itemRightUpperWrapper}>
                        <DGText style={styles.itemNameText}>{thisItem.offer_qty}x {thisItem.product_name}</DGText>
                    </View>
                    <View style={styles.itemRightLowerWrapper}>
                        <View style={styles.itemDetailsWrapper}>
                            {/* <DGText style={styles.itemPickupText}>{Config.i18n("storePickup")} {thisItem.pickup_start_time} - {thisItem.pickup_end_time}</DGText> */}
                            <DGText style={styles.itemSoldTimeText}>{Config.i18n("purchasedDate")} {thisItem.sold_datetime}</DGText>
                            <DGText style={styles.numOffersText}>{Config.i18nName(thisItem.store_name)}</DGText>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceLeftWrapper}>
                                <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price])}</DGText>
                            </View>
                            <View style={styles.itemPriceRightWrapper}>
                                {/* <DGText style={styles.itemPriceDiscount}>-{thisItem.discount}%</DGText> */}
                                {/* <DGText style={styles.itemPriceOriginal}>{Config.i18n("currencyFormat", [thisItem.original_price])}</DGText> */}
                            </View>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    render() {
        Config.log(3, "AllReceipts: render.");

        let mainBody = null;
        if (this.state.refreshing || (this.allReceipts !== null && this.allReceipts.length > 0)) {
            mainBody = (
                <FlatList
                    style={styles.flatList}
                    data={this.allReceipts}
                    renderItem={(item) => this.renderListItem(item)}
                    keyExtractor={(item, index) => index.toString()}
                    extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                    onRefresh={() => this.refreshList()}  // For pull-down refreshing.
                    refreshing={this.state.refreshing}
                />
            );
        }
        else {
            mainBody = (
                <DGText style={styles.noitemsText}>{Config.i18n("allReceiptsNoItemsText")}</DGText>
            );
        }

        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={Config.i18n("allReceiptsHeader")}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    {mainBody}
                </View>
            </View >
        );
    }
}

const styles = StyleSheet.create({
    mainBody: {
        paddingBottom: 0,
    },
    flatList: {
        // marginTop: 10,
        // paddingHorizontal: 5,
        width: '100%',
        // backgroundColor: 'yellow',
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
        // fontSize: 20,
        fontSize: 16,
    },
    itemRightLowerWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // backgroundColor: 'yellow',
    },
    itemDetailsWrapper: {
        flex: 1,
    },
    itemPricesWrapper: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: 82,
        // backgroundColor: 'pink',
    },
    itemPriceLeftWrapper: {
        // borderWidth: 1, borderColor: 'red',
    },
    itemPriceSale: {
        fontFamily: Styles.fonts.mainFontBold,
        // fontSize: 20,
        fontSize: 18,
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
    itemSoldTimeText: {
        fontSize: 12,
    },
    noitemsText: {
        width: 250,
        textAlign: 'center',
        padding: 10,
        margin: 20,
        borderWidth: 1,
        borderColor: Styles.colors.disabledGrey,
        borderRadius: 10,
    },
});