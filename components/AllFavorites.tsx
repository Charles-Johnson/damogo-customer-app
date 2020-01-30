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
import Config, { Store } from './common/Config';
import Header from './common/Header';
import DGText from './common/DGText';
import DGFavorites from './common/DGFavorites';

import ApiConn from './services/ApiConn';
import { Navigation, Listener } from './StoreOffers';

type Props = {
    navigation: Navigation<{}>;
}

type State = {
    refreshing: boolean;
    refreshToggle: boolean;
}

// Display component for choosing a number.
export default class AllFavorites extends React.Component<Props, State> {

    state = {
        refreshing: false,
        refreshToggle: false,
    }

    allFavorites: Store[] = [];

    focusListener: Listener | null = null;

    componentDidMount() {
        Config.log(3, "AllFavorites: componentDidMount.");

        this.focusListener = this.props.navigation.addListener('willFocus', () => { this.favoritesFocused(); });

        if (Config.sessionToken !== "") {
            // Get templates from API server from beginning.
            this.refreshList();
        }
    }

    componentWillUnmount() {
        Config.log(3, "AllFavorites: componentWillUnmount.");

        this.focusListener && this.focusListener.remove();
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

                            Config.mainNavigation && Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "Login" })], 0);
                        }
                    },
                ]
            );
        }
        else {
            this.refreshList();
        }
    }

    favoritePressed(inStoreId: number) {
        for (let i = 0; i < this.allFavorites.length; i++) {
            if (this.allFavorites[i].store_id === inStoreId) {
                this.allFavorites.splice(i, 1);
            }
        }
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

    renderListItem(inItem: { item: Store }) {
        const thisItem = inItem.item;
        Config.log(5, "AllFavorites: renderListItem: thisItem:", thisItem);

        const itemPic = (Config.exists("image_path", thisItem)) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let rating = 5;  // For alpha, all reviews are 5 stars!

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
                            <View style={styles.ratingWrapper}>
                                <DGText style={styles.ratingIcon}>{'\uf005'}</DGText>
                                <DGText style={styles.ratingText}>{rating}</DGText>
                            </View>
                        </View>
                        <View style={styles.itemPricesWrapper}>
                            <View>
                                <DGFavorites
                                    style={styles.favoritesWrapper}
                                    store={thisItem}
                                    onPress={() => { this.favoritePressed(thisItem.store_id); }}
                                />
                            </View>
                            <View>
                            </View>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    }

    render() {
        Config.log(3, "AllFavorites: render.");

        let mainBody: JSX.Element | null = null;
        if (this.state.refreshing || this.allFavorites.length > 0) {
            mainBody = (
                <FlatList
                    style={styles.flatList}
                    data={this.allFavorites}
                    renderItem={(item) => this.renderListItem(item)}
                    keyExtractor={(item: Store) => item.store_id.toString()}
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
            <View style={Styles.common.mainContainer}>
                <Header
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