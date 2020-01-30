import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Modal,
    Image,
    Switch,
    // Picker,
    // TimePickerAndroid,
    Platform,
    Dimensions,
    ScrollView,
} from 'react-native';

import RNPickerSelect from 'react-native-picker-select'

import Analytics from 'appcenter-analytics';
import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import DGButton from './DGButton';

import ApiConn from '../services/ApiConn';

import { handleBackground } from '../HOC';
export default class FilterModal extends React.Component {
    state = {
        refreshToggle: false,
        pickup_start_time: "18:00",  // Starting values.
        pickup_end_time: "22:00",  // Starting values.
        storesEnabled: ["REST", "GROC", "COFF", "BAKE"],  // Starting values.
        showFavoritesOnly: false,
        showAvailableOnly: false,
        filterLocationByMe: true,
        showOnlyHood: "",
    }

    // All the kinda of stores.
    storeOptions = [
        { code: "REST", icon: "\uf2e7" },
        { code: "GROC", icon: "\uf094" },
        { code: "COFF", icon: "\uf0f4" },
        { code: "BAKE", icon: "\uf54e" },
    ];

    // allUnits = [(<Picker.Item label="Getting neighborhoods..." value={0} key={0} />)];  // For the neighborhood picker.
    allUnits = [{ label: "Getting neighborhoods...", value: 0, }];  // For the neighborhood picker.

    componentDidMount() {
        Config.log(3, "FilterModal: componentDidMount.");
        // Fill the neighborhood picker, while the modal is loading/loaded.
        ApiConn.getNeighborhoods()  // Get list from API.
            .then((unitOptions) => {
                if (unitOptions !== null && Array.isArray(unitOptions) && unitOptions.length > 0) {
                    Config.log(5, "FilterModal: componentDidMount: getNeighborhoods: SUCCESS: unitOptions:", unitOptions);

                    this.allUnits = [];  // Empty out the current contents (eg. default values)
                    for (let i = 0; i < unitOptions.length; i++) {  // Fill the picker options array.
                        const newOption = unitOptions[i]["name_" + Config.lang];
                        const value = unitOptions[i].id
                        Config.log(5, "VALUE: ", value);
                        // Config.log(5, "unitOptions[i]", unitOptions[i], "Config.lang", Config.lang, "newOption:", newOption);
                        // this.allUnits.push(<Picker.Item label={newOption} value={value} key={newOption} />);
                        this.allUnits.push({ label: newOption, value: value, });
                    }
                    this.setState({ toggleRefresh: !this.state.toggleRefresh });  // Force refresh.
                }
            })
            .catch((err) => {
                Analytics.trackEvent("ERROR: getNeighborhoods", { "Error": JSON.stringify(err) });
                Config.log(1, "FilterModal: componentDidMount: getNeighborhoods: CATCH: err:", err);
            });

        let filtersParsed = JSON.parse(Config.filters)
        Config.log(5, "FilterModal: componentDidMount: filters:", filtersParsed);
        if (Config.exists("filters", Config) && filtersParsed !== null && filtersParsed !== undefined) {
            Config.log(1, "FilterModal: ComponentDidMount: if exists(filters) = TRUE: Config.filters: ", filtersParsed)
            // let newState = {};
            // if (Config.exists("pickup_start_time", Config.filters)) newState.pickup_start_time = Config.filters.pickup_start_time;
            // if (Config.exists("pickup_end_time", Config.filters)) newState.pickup_end_time = Config.filters.pickup_end_time;
            // if (Config.exists("storesEnabled", Config.filters)) newState.storesEnabled = Config.filters.storesEnabled;
            // if (Config.exists("showFavoritesOnly", Config.filters)) newState.showFavoritesOnly = Config.filters.showFavoritesOnly;
            // if (Config.exists("showAvailableOnly", Config.filters)) newState.showAvailableOnly = Config.filters.showAvailableOnly;
            // if (Config.exists("filterLocationByMe", Config.filters)) newState.filterLocationByMe = Config.filters.filterLocationByMe;
            // if (Config.exists("showOnlyHood", Config.filters)) newState.showOnlyHood = Config.filters.showOnlyHood;

            this.setState({
                ...this.state,
                ...filtersParsed
            }, () => {
                Config.log(1, "FilterModal: ComponentDidMount: newState: ", filtersParsed)
                Config.log(1, "FilterModal: ComponentDidMount: this.state: ", this.state)
            });
        }
    }

    modalSelectPressed(inName) {
        Config.log(3, "FilterModal: modalSelectPressed: inName:", inName);

        const currPos = this.state.storesEnabled.indexOf(inName);
        if (currPos === -1) {
            this.setState({ storesEnabled: [...this.state.storesEnabled, inName], });  // Using spread operator while creating new array.
        }
        else {
            let tempArray = [...this.state.storesEnabled];  // Creating copy of state before changing it.
            tempArray.splice(currPos, 1);
            this.setState({ storesEnabled: tempArray, });  // Put the new array in to state.
        }
        this.setState({ toggleRefresh: !this.state.toggleRefresh, });
    }

    resetToDefault() {
        this.setState(Config.defaultFilters);
    }

    modalClosing() {
        let newFiltersToAsync = {};
        let newFiltersToConfig = {};

        let newStores = [];
        for (let i = 0; i < this.state.storesEnabled.length; i++) {
            newStores.push(this.state.storesEnabled[i].substr(0, 4));  // Only get the first 4 characters. These are the codes in the DB.
        }
        let oldFilters = JSON.parse(Config.filters);
        newFiltersToConfig.storesEnabled = newStores;

        // if (this.state.pickup_start_time !== "") newFilters.pickup_start_time = this.state.pickup_start_time;
        // if (this.state.pickup_end_time !== "") newFilters.pickup_end_time = this.state.pickup_end_time;
        newFiltersToAsync.showFavoritesOnly = this.state.showFavoritesOnly;
        newFiltersToAsync.showAvailableOnly = this.state.showAvailableOnly;
        newFiltersToConfig.filterLocationByMe = this.state.filterLocationByMe;
        newFiltersToConfig.showOnlyHood = this.state.showOnlyHood;

        Config.setToStorage("filters", JSON.stringify(newFiltersToAsync))
            .then(() => {
                let mergeObj = JSON.stringify({ ...newFiltersToAsync, ...newFiltersToConfig });
                Config.filters = mergeObj;
                Config.log(1, "FilterModal: modalClosing: SettedToStorage: ", JSON.stringify(newFiltersToAsync))
                Config.log(1, "FilterModal: modalClosing: SettedToConfig: ", JSON.stringify({ ...newFiltersToAsync, ...newFiltersToConfig }))
                Config.log(1, "FilterModal: modalClosing: FINAL VERSION: Config.filters: ", Config.filters)
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: modalClosing setToStorage", { "Error": JSON.stringify(error) });
                // this.setState({ refreshing: false, });
                Config.log(5, "FilterModal: modalClosing: setToStorage: error:", error);
            })
        this.props.onClose();
    }

    justCloseModal() {
        this.props.onClose();
    }

    // async timePressed(inTime) {
    //     Config.log(3, "FilterModal: timePressed.");
    //     try {
    //         const timeArr = this.state[inTime].split(":");
    //         const { action, hour, minute } = await TimePickerAndroid.open({
    //             hour: parseInt(timeArr[0]),
    //             minute: parseInt(timeArr[1]),
    //             is24Hour: true, // Will display '2 PM'
    //         });
    //         if (action !== TimePickerAndroid.dismissedAction) {
    //             let newObj = {};
    //             newObj[inTime] = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
    //             this.setState(newObj);  // Force refresh to show new time.
    //         }
    //     } catch ({ code, message }) {
    //         Config.log(1, "FilterModal: timePressed: Cannot open time picker:", message);
    //     }
    // }

    render() {
        // Config.log(3, "FilterModal: renderFilterModal.");
        // Config.log(5, "FilterModal: renderFilterModal: this.allUnits:", this.allUnits);
        const fullWidth = Dimensions.get('window').width; //full width

        let allStores = [];
        for (let i = 0; i < this.storeOptions.length; i++) {
            // Styles for selected items.
            let selectItemEnabledBack = null;
            let selectItemEnabledTextIcon = null;
            let selectItemEnabledTextCaption = null;

            if (this.state.storesEnabled.indexOf(this.storeOptions[i].code) !== -1) {
                selectItemEnabledBack = styles.modalSelectEnabledBack;
                selectItemEnabledTextIcon = styles.modalSelectEnabledText;
                selectItemEnabledTextCaption = styles.modalSelectEnabledCaption;
            }

            allStores.push(
                <TouchableOpacity style={styles.modalSelectItemWrapper} onPress={() => this.modalSelectPressed(this.storeOptions[i].code)} key={i}>
                    <View style={[styles.modalSelectIconWrapper, selectItemEnabledBack]}>
                        <DGText style={[styles.modalSelectIcon, selectItemEnabledTextIcon]}>{this.storeOptions[i].icon}</DGText>
                    </View>
                    <DGText style={[styles.modalText, styles.modalSelectText, selectItemEnabledTextCaption]}>{Config.i18n("filterOption" + this.storeOptions[i].code)}</DGText>
                </TouchableOpacity>
            );
        }
        // Config.log(5, "FilterModal: renderFilterModal: allStores:", allStores);

        let scaleUpSwitch = null;
        if (Platform.OS === 'android') {
            scaleUpSwitch = { transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], };
        }

        return (
            <Modal
                animationType="slide"
                transparent={false}
                visible={true}
                onRequestClose={() => this.justCloseModal()}
            >
                {handleBackground(
                    (props) => <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>

                        <View style={styles.modalFilter}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity style={styles.modalHeaderCloseWrapper} onPress={() => this.justCloseModal()}>
                                    <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                                    {/* <DGText style={styles.modalHeaderIcon}>x</DGText> */}
                                </TouchableOpacity>
                                {/* <DGText style={[styles.modalHeaderIcon, styles.modalFilterIcon]}>{'\uf0b0'}</DGText> */}
                                <Image style={styles.modalFilterIconImage} source={Config.images.filterIcon} />
                                <DGText style={styles.modalHeaderText}>{Config.i18n("filterModalTitle")}</DGText>
                            </View>
                            <View style={styles.modalBody}>
                                {/* <View style={styles.modalSectionWrapper}>
                                <DGText style={styles.modalText}>{Config.i18n("fliterModalPickupTimes")}</DGText>
                                <View style={styles.modalPickupHoursWrapper}>
                                    <TouchableOpacity style={styles.modalPickupTextWrapper} onPress={() => this.timePressed("pickup_start_time")}>
                                        <DGText style={[styles.modalText, styles.modalPickupText]}>{Config.i18nTime(this.state.pickup_start_time)}</DGText>
                                    </TouchableOpacity>
                                    <DGText style={[styles.modalText, styles.modalPickupText]}>-</DGText>
                                    <TouchableOpacity style={styles.modalPickupTextWrapper} onPress={() => this.timePressed("pickup_end_time")}>
                                        <DGText style={[styles.modalText, styles.modalPickupText]}>{Config.i18nTime(this.state.pickup_end_time)}</DGText>
                                    </TouchableOpacity>
                                </View>
                            </View> */}
                                <View style={styles.modalSectionWrapper}>
                                    <DGText style={styles.modalText}>{Config.i18n("filterModalShowOnly")}</DGText>
                                    <View style={styles.modalSelectWrapper}>
                                        {allStores}
                                    </View>
                                </View>
                                <View style={styles.modalSectionWrapper}>
                                    <View style={styles.modalToggleRow}>
                                        <Switch
                                            onValueChange={(val) => { this.setState({ showFavoritesOnly: val }); }}
                                            // thumbColor={Styles.colors.darkBlue1}
                                            style={scaleUpSwitch}
                                            value={this.state.showFavoritesOnly}
                                        />
                                        <DGText style={[styles.modalText, styles.modalToggleText]}>{Config.i18n("filterModalShowFavoritesOnly")}</DGText>
                                    </View>
                                    <View style={styles.modalToggleRow}>
                                        <Switch
                                            onValueChange={(val) => { this.setState({ showAvailableOnly: val }); }}
                                            // thumbColor={Styles.colors.darkBlue1}
                                            style={scaleUpSwitch}
                                            value={this.state.showAvailableOnly}
                                        />
                                        <DGText style={[styles.modalText, styles.modalToggleText]}>{Config.i18n("filterModalShowOnlyAvailable")}</DGText>
                                    </View>
                                </View>
                                <View style={[styles.modalSectionWrapper, styles.modalLastSectionWrapper]}>
                                    <TouchableOpacity style={styles.modalLocationRow} onPress={() => { this.setState({ filterLocationByMe: true, showOnlyHood: "" }) }}>
                                        <View style={[styles.modalLocationButton, (!this.state.filterLocationByMe) ? styles.modalButtonDisabled : null]}></View>
                                        <DGText style={[styles.modalText, styles.modalToggleText, (!this.state.filterLocationByMe) ? styles.modalTextDisabled : null]}>{Config.i18n("filterModalShowClosestToMe")}</DGText>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.modalLocationRow} onPress={() => { this.setState({ filterLocationByMe: false, showOnlyHood: 1 }) }}>
                                        <View style={[styles.modalLocationButton, (this.state.filterLocationByMe) ? styles.modalButtonDisabled : null]}></View>
                                        <DGText style={[styles.modalText, styles.modalToggleText, (this.state.filterLocationByMe) ? styles.modalTextDisabled : null]}>{Config.i18n("filterModalShowNeighborhood")}:</DGText>
                                    </TouchableOpacity>
                                    <View style={styles.showOnlyHoodPickerWrapper}>
                                        {/* <Picker
                                        selectedValue={this.state.showOnlyHood}
                                        style={styles.showOnlyHoodPicker}
                                        onValueChange={(itemValue, itemIndex) => { this.setState({ showOnlyHood: itemValue, }); }}
                                        enabled={(this.state.filterLocationByMe) ? false : true}
                                        mode='dropdown'
                                    >
                                        {this.allUnits}
                                    </Picker> */}

                                        <RNPickerSelect
                                            value={this.state.showOnlyHood}
                                            items={this.allUnits}
                                            style={pickerSelectStyles}
                                            onValueChange={(itemValue, itemIndex) => {
                                                this.setState({ showOnlyHood: itemValue, });
                                            }}
                                            disabled={(this.state.filterLocationByMe) ? true : false}
                                            Icon={() => { return (<DGText style={pickerSelectStyles.arrow}>{'\uf0dd'}</DGText>); }}
                                        // useNativeAndroidPickerStyle={false}
                                        />
                                    </View>
                                </View>
                            </View>
                            <View style={styles.modalActionWrapper}>
                                <DGButton
                                    style={styles.modalActionButton}
                                    text={Config.i18n("buttonReset")}
                                    onPress={() => this.resetToDefault()}
                                />
                                <DGButton
                                    style={styles.modalActionButton}
                                    text={Config.i18n("buttonConfirm")}
                                    onPress={() => this.modalClosing()}
                                />
                            </View>

                        </View>
                    </ScrollView>,
                    Styles.colors.darkBlue2,
                    'light-content'
                )({})}
            </Modal>
        );
    }
}

const styles = StyleSheet.create({
    modalFilter: {
        flex: 1,
        margin: 20,
        padding: 15,
        borderRadius: 10,
        backgroundColor: Styles.colors.darkBlue2,
    },
    modalText: {
        color: Styles.colors.textWhite,
    },
    modalTextDisabled: {
        color: Styles.colors.disabledGrey,
    },
    modalButtonDisabled: {
        backgroundColor: Styles.colors.disabledGrey,
    },
    modalHeader: {
        flexDirection: 'row',
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: Styles.colors.darkGrey,
    },
    modalHeaderCloseWrapper: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 40,
        // backgroundColor: 'red',
    },
    modalHeaderIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.textWhite,
    },
    modalFilterIcon: {
        fontSize: 12,
    },
    modalFilterIconImage: {
        width: 15,
        height: 15,
    },
    modalHeaderText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 15,
        color: Styles.colors.textWhite,
        marginLeft: 10,
    },
    modalBody: {
        paddingHorizontal: 30,
    },
    modalSectionWrapper: {
        paddingVertical: 15,
        // marginVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 0.5,
        borderBottomColor: Styles.colors.darkGrey,
    },
    modalLastSectionWrapper: {
        borderBottomWidth: 0,
    },
    modalPickupHoursWrapper: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalPickupText: {
        fontSize: 30,
    },
    modalPickupTextWrapper: {
        margin: 10,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: Styles.colors.textBlue,
        borderRadius: 10,
    },
    modalSelectWrapper: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    modalSelectItemWrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalSelectIconWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 30,
        height: 30,
        backgroundColor: Styles.colors.textWhite,
        // borderWidth: 3,
        // borderColor: Styles.colors.textWhite,
        borderRadius: 15,
        marginTop: 20,
        marginBottom: 10,
    },
    modalSelectIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 14,
        color: Styles.colors.darkBlue2,
    },
    modalSelectEnabledBack: {
        borderWidth: 0,
        backgroundColor: Styles.colors.textBlue,
    },
    modalSelectEnabledTextIcon: {
        color: Styles.colors.textWhite,
    },
    modalSelectEnabledCaption: {
        color: Styles.colors.textBlue,
    },
    modalSelectText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 7,
    },
    modalToggleRow: {
        marginVertical: 5,
        flexDirection: 'row',
        alignItems: 'center',
        // width: '100%',
    },
    modalToggleText: {
        flex: 1,
        marginLeft: 10,
        // backgroundColor: 'green',
    },
    modalLocationRow: {
        marginVertical: 7,
        flexDirection: 'row',
        alignItems: 'center',
    },
    modalLocationButton: {
        width: 25,
        height: 25,
        borderRadius: 15,
        backgroundColor: Styles.colors.textBlue,
    },
    showOnlyHoodPickerWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 10,
        marginVertical: 7,
        width: '100%',
        height: 35,
        backgroundColor: Styles.colors.textWhite,
        borderRadius: 5,
        // backgroundColor: 'yellow',
        // borderWidth: 5, borderColor: 'red',
    },
    // showOnlyHoodPicker: {
    //     width: '100%',
    //     color: 'black',
    //     // height: 35,
    //     // backgroundColor: 'pink',
    //     // borderWidth: 5, borderColor: 'red',
    // },
    modalActionWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    modalActionButton: {
        width: 125,
    }
});

const pickerSelectStyles = StyleSheet.create({
    // underline: {
    //     borderTopWidth: 0,
    //     // borderTopColor: '#888988',
    //     // marginHorizontal: 4,
    //     // backgroundColor: 'pink',
    // },
    // inputAndroidContainer: {
    //     flex: 1,
    //     width: '100%',
    //     // backgroundColor: 'green',
    // },
    inputAndroid: {
        width: '100%',
        height: 35,
        margin: 0,
        // color: Styles.colors.textBlack,
        color: 'black',
        // textAlign: 'center',  // Doesn't work on Android. Blegh.
        paddingRight: 30,
        // backgroundColor: 'pink',
    },
    inputIOS: {
        width: '100%',
        height: 35,
        margin: 0,
        // color: Styles.colors.textBlack,
        color: 'black',
        textAlign: 'center',
        paddingRight: 30,
        // backgroundColor: 'pink',
    },
    viewContainer: {
        margin: 0,
        // backgroundColor: 'pink',
    },
    arrow: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 25,
        // color: 'black',
    },
});;
