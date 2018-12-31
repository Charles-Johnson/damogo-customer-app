import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Image,
    FlatList,
} from 'react-native';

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

    componentDidMount() {
        Config.log(3, "AllReceipts: componentDidMount.");

        this.refreshList();
    }

    refreshList() {
        Config.log(3, "AllReceipts: refreshList.");

        this.setState({ refreshing: true, });

        ApiConn.getAllReceipts()
            .then((results) => {
                Config.log(5, "AllReceipts: refreshList: results:", results);

                this.allReceipts = results;

                this.setState({
                    refreshing: false,
                    refreshToggle: !this.state.refreshToggle,
                });
            })
            .catch((error) => {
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
                onPress={() => this.props.navigation.navigate("OfferDetail", { store_id: thisItem.store_id, product_id: thisItem.product_id, order_id: thisItem.order_id, refresh: () => { }, })}
            >
                <View style={styles.itemLeftWrapper}>
                    <Image style={[Styles.common.itemPic, styles.itemPic]} source={itemPic} />
                </View>
                <View style={styles.itemRightWrapper}>
                    <View style={styles.itemRightUpperWrapper}>
                        <DGText style={styles.itemNameText}>{thisItem.num_offers}x {thisItem.product_name}</DGText>
                    </View>
                    <View style={styles.itemRightLowerWrapper}>
                        <View>
                            {/* <DGText style={styles.itemPickupText}>{Config.i18n("storePickup")} {thisItem.pickup_start_time} - {thisItem.pickup_end_time}</DGText> */}
                            <DGText style={styles.itemSoldTimeText}>{Config.i18n("itemsSold")} {thisItem.sold_datetime}</DGText>
                            <DGText style={styles.numOffersText}>{thisItem.store_name}</DGText>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceLeftWrapper}>
                                <DGText style={styles.itemPriceSale}>{Config.i18n("currencySymbolPrefix")}{thisItem.sale_price}{Config.i18n("currencySymbolPostfix")}</DGText>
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
        Config.log(3, "AllReceipts: render.");

        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={Config.i18n("allReceiptsHeader")}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    <FlatList
                        style={styles.flatList}
                        data={this.allReceipts}
                        renderItem={(item) => this.renderListItem(item)}
                        keyExtractor={(item, index) => index.toString()}
                        extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                        onRefresh={() => this.refreshList()}  // For pull-down refreshing.
                        refreshing={this.state.refreshing}
                    />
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
        fontSize: 20,
    },
    itemRightLowerWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    itemPricesWrapper: {
        flexDirection: 'row',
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
    itemSoldTimeText: {
        fontSize: 12,
    },
});