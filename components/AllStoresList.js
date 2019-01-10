import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    FlatList,
    Image,
    Picker,
} from 'react-native';

import Styles from './common/Styles';
import Config from './common/Config';
import Header from './common/Header';
// import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGFavorites from './common/DGFavorites';
import FilterModal from './common/FilterModal';

import ApiConn from './services/ApiConn';

export default class AllStoresList extends React.Component {
    state = {
        refreshing: false,
        refreshToggle: false,
        refreshToggleFavs: false,  // Using separate one, because refreshToggle is also tied to the Flatlist.
        searchStr: "",
        filterVisible: false,
    }

    allFilters = null;

    componentDidMount() {
        Config.log(3, "AllStoresList: componentDidMount.");

        // Listen for any changes in the templates list.
        Config.addOffersUpdatedListener(this.offersUpdatedHandler);  // Can't use an anonymous arrow function here, since we need the reference to remove, later.

        Config.addFavoritesListener(this.favoritesUpdatedHandler);  // Listen for changes in the favorites list.

        // Get templates from API server from beginning.
        this.refreshList();
    }

    componentWillUnmount() {
        Config.log(3, "AllStoresList: componentWillUnmount.");

        Config.removeOffersUpdatedListener(this.offersUpdatedHandler);  // Should be the same function and reference as when it was added, prior.

        Config.removeFavoritesListener(this.favoritesUpdatedHandler);
    }

    offersUpdatedHandler = () => {  // Have to bind here, since the function reference has to be the same when adding and removing.
        Config.log(3, "AllStoresList: offersUpdatedHandler: handler: List updated.");

        this.setState({ refreshToggle: !this.state.refreshToggle, refreshing: false, });  // Stop the spinner! Refresh page with results!
    }

    favoritesUpdatedHandler = () => {
        Config.log(3, "AllStoresList: favoritesUpdatedHandler: handler: List updated.");

        this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
        // this.refreshList();  // Update the list so that the numbers update, as well.
    }

    refreshList() {
        Config.log(3, "AllStoresList: refreshList.");

        this.setState({ refreshing: true, });  // Start the spinner!
        // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!
        ApiConn.getStores([]);  // Get new list of uploads from the API server!
    }


    allUnits = [(<Picker.Item label={Config.i18n("neighborhoodPickerPlaceholder")} value={0} key={0} />)];  // For the neighborhood picker.

    filterPressed() {
        Config.log(3, "AllStoresList: filterPressed.");

        this.setState({ filterVisible: true });
    }

    closeFilter(inFilters) {
        // Config.log(3, "AllStoresList: closeFilter.");
        Config.log(5, "AllStoresList: closeFilter: inFilters:", inFilters);

        this.allFilters = inFilters;

        this.setState({ filterVisible: false });
    }

    renderHeaderTitle() {
        // Config.log(3, "AllStoresList: renderHeaderTitle.");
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

    renderListItem(listItem) {
        // Config.log(5, "AllStoresList: renderListItem: listItem.item:", listItem.item);

        const thisItem = listItem.item;

        let tilePic = Config.exists('image_path', thisItem) ? { uri: Config.apiUrl + thisItem.image_path, } : Config.images.noFoodPic;

        let rating = thisItem.rating;
        if (!isNaN(rating)) { rating = Math.round(parseFloat(rating) * 10) / 10; }  // Try to make the rating only have 1 decimal place.
        // Config.log(5, "AllStoresList: renderListItem: rating:", rating);

        return (
            <TouchableOpacity
                style={styles.tileOuterWrapper}
                onPress={() => this.props.navigation.navigate("StoreOffers", { store_id: thisItem.store_id, })}
            >
                <View style={styles.tileInnerWrapper}>
                    <View style={styles.tileUpper}>
                        <Image style={styles.tilePic} source={tilePic} />
                        <View style={styles.tileFavoritesWrapper}>
                            <DGFavorites
                                store={thisItem}
                            // onPress={(newNum) => { thisItem.num_favorites = newNum; }}
                            />
                        </View>
                        <View style={styles.tilePicOverlay}>
                            <DGText style={styles.tileStoreNameText}>{thisItem.store_name}</DGText>
                        </View>
                    </View>
                    <View style={styles.tileLower}>
                        <View style={styles.tileLowerLeft}>
                            <View style={styles.tileStoreHours}>
                                {/* <DGText style={styles.tileStoreHoursText}>{Config.i18n("tilePickup")} </DGText> */}
                                <DGText style={styles.tileStoreHoursIcon}>{'\uf017'}</DGText>
                                {/* <DGText style={styles.tileStoreHoursText}>{thisItem.pickup_start_time}</DGText>
                                <DGText style={styles.tileStoreHoursText}> - </DGText>
                                <DGText style={styles.tileStoreHoursText}>{thisItem.pickup_end_time}</DGText> */}
                                <DGText style={styles.tileStoreHoursText}>{thisItem.open_hours}</DGText>
                            </View>
                            <View style={styles.tileStoreLeftWrapper}>
                                <DGText style={styles.tileStoreRatingIcon}>{'\uf005'}</DGText>
                                <DGText style={styles.tileStoreRatingText}>{rating}</DGText>
                            </View>
                        </View>
                        <View style={styles.tileLowerRight}>
                            <View style={styles.tileNumbersWrapper}>
                                <DGText style={styles.tileNumbersText}>{thisItem.num_offers}</DGText>
                                <DGText style={styles.tileCaptionText}>{Config.i18n("storeOffers")}</DGText>
                            </View>
                            <View style={styles.tileNumbersWrapper}>
                                <DGText style={styles.tileNumbersText}>{(thisItem.distance > 99) ? '99+' : thisItem.distance}</DGText>
                                <DGText style={styles.tileCaptionText}>{Config.i18n("storeDistance")}</DGText>
                            </View>
                        </View>
                    </View>
                </View>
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
                        onPress: () => this.filterPressed(),
                    }}
                />
                <View style={[Styles.common.mainBody, styles.mainBody]}>
                    {(this.state.filterVisible) ? (
                        <FilterModal
                            filters={this.allFilters}
                            onClose={(inFilters) => this.closeFilter(inFilters)}
                        />
                    ) : null}
                    <FlatList
                        style={styles.flatList}
                        data={Config.allOffers}
                        renderItem={(item) => this.renderListItem(item)}
                        keyExtractor={(item, index) => index.toString()}
                        extraData={this.state.refreshToggle}  // Have the FlatList watch this for refresh.
                        onRefresh={() => this.refreshList()}  // For pull-down refreshing.
                        refreshing={this.state.refreshing}
                        numColumns={2}
                    />
                </View>
            </View >
        );
    }
}

const styles = StyleSheet.create({
    searchHeader: {
        fontSize: 12,
    },
    mainBody: {
        padding: 10,
        paddingBottom: 0,
        // backgroundColor: 'red',
    },
    flatList: {
        // padding: 10,  // Padding on the FlatList cancels out the centering. Annoying.
        width: '100%',
        // backgroundColor: 'lime',
    },
    tileOuterWrapper: {
        flex: 1,
        // margin: 5,
        // padding: 5,
        // width: '50%',
        // backgroundColor: 'cyan',
        margin: 5,
        padding: 5,
        // borderWidth: 1, borderColor: Styles.colors.separatorGrey,
        borderTopWidth: 0,  // Sometimes the drop shadow doesn't show unless there's a border.
        elevation: 5,
        backgroundColor: Styles.colors.backgroundWhite,
    },
    tileInnerWrapper: {
    },
    tileUpper: {
        // height: 125,
        // backgroundColor: 'pink',
    },
    tilePic: {
        height: 125,
        // height: 200,
        width: '100%',
        // backgroundColor: 'green',
    },
    tileFavoritesWrapper: {
        position: 'absolute',
        top: 10,
        left: 10,
    },
    tilePicOverlay: {
        position: 'absolute',
        bottom: 10,
        width: '100%',
        height: 30,
        backgroundColor: Styles.colors.whiteOverlay,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tileStoreNameText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 16,
    },
    tileLower: {
        flexDirection: 'row',
        height: 40,
        paddingTop: 5,
        // backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'yellow',
    },
    tileLowerLeft: {
        flex: 1,
        marginRight: 5,
    },
    tileStoreLeftWrapper: {
        flexDirection: 'row',
    },
    tileStoreHoursIcon: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 12,
        marginRight: 5,
    },
    tileStoreRatingIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        color: Styles.colors.lightBlue2,
        fontSize: 11,
        marginRight: 5,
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
    tileLowerRight: {
        flex: 1,
        height: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        // backgroundColor: 'yellow',
    },
    tileNumbersWrapper: {
        flex: 1,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        // width: 30,
        // backgroundColor: 'green',
    },
    tileNumbersText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
    },
    tileCaptionText: {
        // fontFamily: Styles.fonts.mainFontBold,
        fontSize: 10,
    },
});