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
import DGFavorites from './common/DGFavorites';

import ApiConn from './services/ApiConn';


// Display component for choosing a number.
export default class AllFavorites extends React.Component {

    state = {
        refreshing: false,
        refreshToggle: false,
        // refreshToggleFavs: false,
    }

    // allFavorites = [];
    allFavorites = null;

    focusListener = null;

    componentDidMount() {
        Config.log(3, "AllFavorites: componentDidMount.");

        this.focusListener = this.props.navigation.addListener('willFocus', () => { this.favoritesFocused(); });

        if (Config.sessionToken !== "") {
            Config.addFavoritesListener(this.favoritesUpdatedHandler);  // Listen for changes in the favorites list.

            // Get templates from API server from beginning.
            this.refreshList();
        }
    }

    componentWillUnmount() {
        Config.log(3, "AllFavorites: componentWillUnmount.");

        this.focusListener.remove();

        if (Config.sessionToken !== "") {
            Config.removeFavoritesListener(this.favoritesUpdatedHandler);
        }
    }

    favoritesUpdatedHandler = () => {
        Config.log(3, "AllFavorites: favoritesUpdatedHandler: handler: List updated.");

        // this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
        // this.refreshList();  // So that the numbers update, as well.
    }

    favoritesFocused() {
        if (Config.sessionToken === "") {
            Alert.alert(
                Config.i18n("notLoggedInFavoritesTitle"),
                Config.i18n("notLoggedInFavoritesText"),
                [
                    {
                        text: Config.i18n("alertCancel"), onPress: async () => {
                            Config.log(5, "AllFavorites: componentDidMount: Not logged in, pressed Cancel!");

                            this.props.navigation.goBack();
                        }
                    },
                    {
                        text: Config.i18n("alertLogin"), onPress: async () => {
                            Config.log(5, "AllFavorites: componentDidMount: Not logged in, pressed Login!");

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

    favoritePressed(inStoreId) {
        for (let i = 0; i < this.allFavorites.length; i++) {
            if (this.allFavorites[i].store_id === inStoreId) {
                this.allFavorites.splice(i, 1);
            }
        }

        this.setState({ refreshToggle: !this.state.refreshToggle, });
    }

    refreshList() {
        Config.log(3, "AllFavorites: refreshList.");

        this.setState({ refreshing: true, });

        ApiConn.getAllFavorites()
            .then((results) => {
                Config.log(5, "AllFavorites: refreshList: results:", results);

                this.allFavorites = results;

                this.setState({
                    refreshing: false,
                    refreshToggle: !this.state.refreshToggle,
                });
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: getAllFavorites", { "Error": JSON.stringify(error) });
                Config.log(1, "AllFavorites: refreshList: CATCH: error:", error);
                this.setState({ refreshing: false, });
            });
    }

    renderListItem(inItem) {
        const thisItem = inItem.item;
        Config.log(5, "AllFavorites: renderListItem: thisItem:", thisItem);

        const itemPic = (Config.exists("image_path", thisItem)) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let rating = 5;  // For alpha, all reviews are 5 stars!
        // let rating = thisItem.rating;
        // if (!isNaN(rating)) { rating = Math.round(parseFloat(rating) * 10) / 10; }  // Try to make the rating only have 1 decimal place.
        // Config.log(5, "AllFavorites: renderListItem: rating:", rating);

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
                        <DGText style={styles.itemNameText}>{Config.i18nName(thisItem.store_name)}</DGText>
                    </View>
                    <View style={styles.itemRightLowerWrapper}>
                        <View style={styles.itemRightDetailsWrapper}>
                            <DGText style={styles.itemPickupText} numberOfLines={1}>{thisItem.postal_address}</DGText>
                            <DGText style={styles.itemPickupText} numberOfLines={1}>{thisItem.open_days} - {thisItem.open_hours}</DGText>
                            {/* <DGText style={styles.itemSoldTimeText}>{Config.i18n("itemsSold")} {thisItem.sold_datetime}</DGText> */}
                            <View style={styles.ratingWrapper}>
                                <DGText style={styles.ratingIcon}>{'\uf005'}</DGText>
                                <DGText style={styles.ratingText}>{rating}</DGText>
                            </View>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View style={styles.itemPriceLeftWrapper}>
                                {/* <DGText style={styles.itemPriceSale}>{Config.i18n("currencyFormat", [thisItem.sale_price)]}</DGText> */}
                                <DGFavorites
                                    style={styles.favoritesWrapper}
                                    // iconStyle={{ backgroundColor: 'pink', }}
                                    // textStyle={{ backgroundColor: 'tan', }}
                                    store={thisItem}
                                    // store={thisItem}
                                    onPress={() => { this.favoritePressed(thisItem.store_id); }}
                                />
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
        Config.log(3, "AllFavorites: render.");

        let mainBody = null;
        if (this.state.refreshing || (this.allFavorites !== null && this.allFavorites.length > 0)) {
            mainBody = (
                <FlatList
                    style={styles.flatList}
                    data={this.allFavorites}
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
                <DGText style={styles.noitemsText}>{Config.i18n("allFavoritesNoItemsText")}</DGText>
            );
        }

        return (
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header style={styles.headerText}
                    left="drawer"
                    title={Config.i18n("allFavoritesHeader")}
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
        // justifyContent: 'space-between',
    },
    itemRightDetailsWrapper: {
        flex: 1,
        // backgroundColor: 'cyan',
    },
    itemPricesWrapper: {
        flexDirection: 'row',
        // marginRight: 10,
        // width: 55,
        // backgroundColor: 'yellow',
        // borderWidth: 1, borderColor: 'blue',
    },
    // itemPriceLeftWrapper: {
    //     // borderWidth: 1, borderColor: 'red',
    // },
    // itemPriceSale: {
    //     fontFamily: Styles.fonts.mainFontBold,
    //     fontSize: 20,
    //     color: Styles.colors.textBlue,
    // },
    // itemPriceRightWrapper: {
    //     // borderWidth: 1, borderColor: 'green',
    // },
    // itemPriceDiscount: {
    //     fontSize: 10,
    // },
    // itemPriceOriginal: {
    //     fontSize: 14,
    //     lineHeight: 14,
    //     textDecorationLine: 'line-through',
    //     textDecorationStyle: 'solid',
    //     // textDecorationColor: 'red',
    // },
    itemPickupText: {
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
        // width: 25,
        flex: 1,
        // justifyContent: 'flex-start',
        // alignItems: 'flex-start',
        // backgroundColor: 'green',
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