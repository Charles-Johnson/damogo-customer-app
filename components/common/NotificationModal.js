import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Modal,
    TimePickerAndroid,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import DGButton from './DGButton';

// import ApiConn from '../services/ApiConn';
// import NotifService from '../services/NotifService';
import Notification from '../services/Notifications';

import DateTimePicker from 'react-native-modal-datetime-picker';

export default class NotificationModal extends React.Component {
    state = {
        notifyTime: this.props.notifyTime,
        reminderTimePicker: false,
    }

    componentDidMount() {
        // this.notif = new NotifService(this.onRegister.bind(this), this.onNotif.bind(this));

        // this.setState({ notifyTime: this.props.notifyTime, })
    }

    // onRegister(token) {
    //     Config.log(5, "NotificationModal: onRegister: token:", JSON.stringify(token));
    //     // this.setState({ registerToken: token.token, gcmRegistered: true });
    // }

    // onNotif(notif) {
    //     Config.log(5, "NotificationModal: onNotif: notif:", JSON.stringify(notif));
    // }

    // async timePressed() {
    //     Config.log(3, "NotificationModal: timePressed.");
    //     try {
    //         const timeArr = this.state.notifyTime.split(":");
    //         const { action, hour, minute } = await TimePickerAndroid.open({
    //             hour: parseInt(timeArr[0]),
    //             minute: parseInt(timeArr[1]),
    //             is24Hour: false, // Will display '2 PM'
    //         });
    //         if (action !== TimePickerAndroid.dismissedAction) {
    //             let newTime = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes (24hr).
    //             this.setState({ notifyTime: newTime, });  // Force refresh to show new time.
    //         }
    //     } catch ({ code, message }) {
    //         Config.log(1, "NotificationModal: timePressed: Cannot open time picker:", message);
    //     }
    // }

    submit = () => {
        let newTime = Config.getDateWithTime(this.state.notifyTime);
        newTime.setSeconds(0);  // Only do the start of minutes.

        Config.log(5, "NotificationModal: submit: newTime:", newTime);
        // this.notif.scheduleNotif(newTime.getTime());
        // this.notif.localNotif();
        Notification.scheduleNotification(
            newTime.getTime(),
            Config.i18n("reminderAlertTitle"),
            Config.i18n("reminderAlertText"),
            this.props.notifyData
        );

        this.props.onTimeSubmit(this.state.notifyTime)
    }

    render() {
        // Config.log(5, "NotificationModal: render: this.state.notifyTime:", Config.getDateWithTime(this.state.notifyTime));
        return (
            <Modal
                {...this.props}
                animationType="slide"
                transparent={true}
            >
                <View style={styles.overlay}>
                    <View style={styles.main}>
                        <TouchableOpacity style={styles.modalHeaderCloseWrapper} onPress={this.props.onRequestClose}>
                            <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                            {/* <DGText style={styles.modalHeaderIcon}>x</DGText> */}
                        </TouchableOpacity>
                        <View style={styles.titleWrapper}>
                            {/* <DGText style={styles.titleIcon}>{'\uf0f3'}</DGText> */}
                            <DGText style={styles.titleText}>{Config.i18n("notificationModalTitle")}</DGText>
                        </View>
                        <View style={styles.descWrapper}>
                            <DGText style={styles.descText}>{Config.i18n("notificationModalText")}</DGText>
                        </View>
                        <TouchableOpacity style={styles.modalPickupTextWrapper} onPress={() => { this.setState({ reminderTimePicker: true, }) }}>
                            <DGText style={[styles.modalText, styles.modalPickupText]}>{Config.i18nTime(this.state.notifyTime)}</DGText>
                        </TouchableOpacity>
                        <DateTimePicker
                            isVisible={this.state.reminderTimePicker}
                            onConfirm={(newDate) => {
                                Config.log(5, "NotificationModal: DateTimePicker: onConfirm: newDate:", newDate);
                                const hour = newDate.getHours();
                                const minute = newDate.getMinutes();
                                const newTime = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
                                this.setState({ notifyTime: newTime, reminderTimePicker: false, });
                            }}
                            onCancel={() => { this.setState({ reminderTimePicker: false, }); }}
                            mode={'time'}
                            is24Hour={false}
                            date={Config.getDateWithTime(this.state.notifyTime)}
                        // date={new Date()}
                        />
                        <DGButton
                            style={styles.saveButton}
                            text={Config.i18n("alertOk")}
                            onPress={this.submit}
                        />
                    </View>
                </View>
            </Modal>
        );
    }
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: Styles.colors.whiteOverlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    main: {
        backgroundColor: Styles.colors.darkBlue2,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },
    titleWrapper: {
        marginTop: 20,
    },
    titleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 25,
        color: Styles.colors.textWhite,
    },
    descWrapper: {
        marginTop: 10,
    },
    descText: {
        color: Styles.colors.lightGrey,
        textAlign: 'center',
    },
    modalPickupText: {
        fontSize: 30,
        color: Styles.colors.textWhite,
    },
    modalPickupTextWrapper: {
        margin: 20,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: Styles.colors.textBlue,
        borderRadius: 10,
    },
    saveButton: {
    },
    modalHeaderCloseWrapper: {
        position: 'absolute',
        left: 20,
        top: 20,
        width: 40,
        // backgroundColor: 'red',
    },
    modalHeaderIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.textWhite,
    },
});