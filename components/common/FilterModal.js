import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Modal,
    Switch,
    Picker,
    TimePickerAndroid,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';

import ApiConn from '../services/ApiConn';

export default class FilterModal extends React.Component {
    state = {
        refreshToggle: false,
        pickup_start_time: "18:00",  // Starting values.
        pickup_end_time: "22:00",  // Starting values.
        storesEnabled: ["RESTAURANT", "GROCERY"],  // Starting values.
        showFavoritesOnly: false,
        showAvailableOnly: false,
        filterLocationByMe: true,
        modalHood: "",
    }

    // All the kinda of stores.
    storeOptions = [
        { name: "RESTAURANT", icon: "\uf2e7" },
        { name: "GROCERY", icon: "\uf094" },
        { name: "COFFEE", icon: "\uf0f4" },
        { name: "BAKERY", icon: "\uf54e" },
    ];



    allUnits = [(<Picker.Item label="Getting neighborhoods..." value={0} key={0} />)];  // For the neighborhood picker.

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
                        // Config.log(5, "unitOptions[i]", unitOptions[i], "Config.lang", Config.lang, "newOption:", newOption);
                        this.allUnits.push(<Picker.Item label={newOption} value={newOption} key={newOption} />);
                    }
                    this.setState({ toggleRefresh: !this.state.toggleRefresh });  // Force refresh.
                }
            })
            .catch((err) => {
                Config.log(1, "FilterModal: componentDidMount: getNeighborhoods: CATCH: err:", err);
            });

        if (Config.exists("filters", this.props)) {
            this.setState({
                pickup_start_time: this.props.filters.pickup_start_time,
                pickup_end_time: this.props.filters.pickup_end_time,
                storesEnabled: this.props.filters.storesEnabled,
                showFavoritesOnly: this.props.filters.showFavoritesOnly,
                showAvailableOnly: this.props.filters.showAvailableOnly,
                filterLocationByMe: this.props.filters.filterLocationByMe,
                modalHood: this.props.filters.modalHood,
            })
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

        let allStores = [];
        for (let i = 0; i < this.storeOptions.length; i++) {
            // Styles for selected items.
            let selectItemEnabledBack = null;
            let selectItemEnabledTextIcon = null;
            let selectItemEnabledTextCaption = null;

            if (this.state.storesEnabled.indexOf(this.storeOptions[i].name) !== -1) {
                selectItemEnabledBack = styles.modalSelectEnabledBack;
                selectItemEnabledTextIcon = styles.modalSelectEnabledText;
                selectItemEnabledTextCaption = styles.modalSelectEnabledCaption;
            }

            allStores.push(
                <TouchableOpacity style={styles.modalSelectItemWrapper} onPress={() => this.modalSelectPressed(this.storeOptions[i].name)} key={i}>
                    <View style={[styles.modalSelectIconWrapper, selectItemEnabledBack]}>
                        <DGText style={[styles.modalSelectIcon, selectItemEnabledTextIcon]}>{this.storeOptions[i].icon}</DGText>
                    </View>
                    <DGText style={[styles.modalText, styles.modalSelectText, selectItemEnabledTextCaption]}>{this.storeOptions[i].name}</DGText>
                </TouchableOpacity>
            );
        }
        // Config.log(5, "FilterModal: renderFilterModal: allStores:", allStores);

        return (
            <Modal
                animationType="slide"
                transparent={false}
                visible={true}
                onRequestClose={() => this.props.onClose(this.state)}
            >
                <View style={styles.modalFilter}>
                    <View style={styles.modalHeader}>
                        <TouchableOpacity style={styles.modalHeaderCloseWrapper} onPress={() => this.props.onClose(this.state)}>
                            <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                            {/* <DGText style={styles.modalHeaderIcon}>x</DGText> */}
                        </TouchableOpacity>
                        <DGText style={[styles.modalHeaderIcon, styles.modalFilterIcon]}>{'\uf0b0'}</DGText>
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
                                    style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], }}
                                    value={this.state.showFavoritesOnly}
                                />
                                <DGText style={[styles.modalText, styles.modalToggleText]}>{Config.i18n("filterModalShowFavoritesOnly")}</DGText>
                            </View>
                            <View style={styles.modalToggleRow}>
                                <Switch
                                    onValueChange={(val) => { this.setState({ showAvailableOnly: val }); }}
                                    // thumbColor={Styles.colors.darkBlue1}
                                    style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], }}
                                    value={this.state.showAvailableOnly}
                                />
                                <DGText style={[styles.modalText, styles.modalToggleText]}>{Config.i18n("filterModalShowOnlyAvailable")}</DGText>
                            </View>
                        </View>
                        <View style={[styles.modalSectionWrapper, styles.modalLastSectionWrapper]}>
                            <TouchableOpacity style={styles.modalLocationRow} onPress={() => { this.setState({ filterLocationByMe: true, }) }}>
                                <View style={[styles.modalLocationButton, (!this.state.filterLocationByMe) ? styles.modalButtonDisabled : null]}></View>
                                <DGText style={[styles.modalText, styles.modalToggleText, (!this.state.filterLocationByMe) ? styles.modalTextDisabled : null]}>Closest to me</DGText>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalLocationRow} onPress={() => { this.setState({ filterLocationByMe: false, }) }}>
                                <View style={[styles.modalLocationButton, (this.state.filterLocationByMe) ? styles.modalButtonDisabled : null]}></View>
                                <DGText style={[styles.modalText, styles.modalToggleText, (this.state.filterLocationByMe) ? styles.modalTextDisabled : null]}>By neighborhood:</DGText>
                            </TouchableOpacity>
                            <View style={styles.modalHoodPickerWrapper}>
                                <Picker
                                    selectedValue={this.state.modalHood}
                                    style={styles.modalHoodPicker}
                                    onValueChange={(itemValue, itemIndex) => { this.setState({ modalHood: itemValue, }); }}
                                    enabled={(this.state.filterLocationByMe) ? false : true}
                                    mode='dropdown'
                                >
                                    {this.allUnits}
                                </Picker>
                            </View>
                        </View>
                    </View>
                </View>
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
    modalHoodPickerWrapper: {
        marginVertical: 7,
        width: '100%',
        backgroundColor: Styles.colors.textWhite,
        borderRadius: 5,
        // borderWidth: 5, borderColor: 'red',
    },
    modalHoodPicker: {
        width: '100%',
        height: 35,
    }
});