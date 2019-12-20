import React from 'react';
import {
    Alert,
    Platform,
} from 'react-native';

import firebase from 'react-native-firebase';
import Analytics from 'appcenter-analytics';

import Config from '../common/Config';

// import apiConn from '../services/ApiConn';

class Notifications {

    subscribeToFavorites(store_id) {
        Config.log(5, "Notifications: subscribeToFavorites: store_id:", store_id);
        firebase.messaging().subscribeToTopic('fav_' + store_id);
    }

    unsubscribeFromFavorites(store_id) {
        Config.log(5, "Notifications: unsubscribeFromFavorites: store_id:", store_id);

        if (typeof store_id === 'undefined' || store_id === null || store_id === '') {
            for (let i = 0; i < Config.allFavorites.length; i++) {
                firebase.messaging().unsubscribeFromTopic('fav_' + Config.allFavorites[i]);
            }
        }
        else firebase.messaging().unsubscribeFromTopic('fav_' + store_id);
    }

    async getDeviceToken() {
        Config.log(3, "Notifications: getDeviceToken.");

        let newToken = null;
        let enabled = false;

        try {  // Check for permissions.
            enabled = await firebase.messaging().hasPermission();
            Config.log(5, 'Notifications: getDeviceToken hasPermission: enabled:', enabled);
        }
        catch (error) {
            Analytics.trackEvent("ERROR: getDeviceToken hasPermission", { "Error": JSON.stringify(error) });
            Config.log(5, 'Notifications: getDeviceToken hasPermission: ERROR', error);
        }

        if (!enabled) {  // If persmissions is still not accepted, ask for it.
            try {
                await firebase.messaging().requestPermission();
                Config.log(5, 'Notifications: getDeviceToken requestPermission: ACCEPTED');
            }
            catch (error) {
                Analytics.trackEvent("ERROR: getDeviceToken requestPermission: REJECTED", { "Error": JSON.stringify(error) });
                // User has rejected permissions  
                Config.log(1, 'Notifications: getDeviceToken requestPermission: REJECTED', error);
            }
        }

        // Channel will be used by scheduled notifications. And maybe act as a default channel.
        if (Platform.OS === 'android') {
            const damogoChannel = new firebase.notifications.Android.Channel(
                'damogo-general',
                'Damogo',
                firebase.notifications.Android.Importance.Max
            )
                .setDescription('Damogo general notifications.')
                .enableLights(true)
                .setLightColor('-16776961')  // Doesn't seem to work -- set on the Notification, instead.
                .enableVibration(true)
                .setVibrationPattern([0, 500, 1500])  // Doesn't seem to work -- set on the Notification, instead.
                .setSound('default')
                .setLockScreenVisibility(firebase.notifications.Android.Visibility.Public)
                ;

            Config.log(5, "Notifications: getDeviceToken: Creating channel.");
            firebase.notifications().android.createChannel(damogoChannel);
        }

        // Retrieve a device token
        if (enabled) {
            try {
                newToken = await firebase.messaging().getToken();
                Config.log(5, "Notifications: getDeviceToken: Received token from messaging:", newToken);
                this.onTokenChanged(newToken);
                firebase.messaging().onTokenRefresh((changedToken) => {
                    Config.log(5, "Notifications: getDeviceToken: onTokenRefresh: changedToken:", changedToken);
                    this.onTokenChanged(changedToken)
                });
            }
            catch (error) {
                Analytics.trackEvent("ERROR: getDeviceToken FCM token request failed", { "Error": JSON.stringify(error) });
                Config.log(1, "Notifications: getDeviceToken: FCM token request failed", error);
            }
        }

        return newToken;
    }

    startListeners() {
        Config.log(3, "Notifications: getDeviceToken.");

        // When app produces its own nofication that is shown in the status bar.
        this.notificationDisplayedListener =
            firebase.notifications().onNotificationDisplayed((inNotification) => {
                // Process your notification as required
                // ANDROID: Remote notifications do not contain the channel 
                //ID. You will have to specify this manually if you'd like to re-display the notification.
                Config.log(5, 'Notifications: componentDidMount: onNotificationDisplayed:', inNotification);
                this.unpackNotification(inNotification, true);
            });

        // When app is already open.
        this.notificationListener = firebase.notifications().onNotification((inNotification) => {
            // Process your notification as required
            Config.log(5, 'Notifications: componentDidMount: onNotification:', inNotification);

            inNotification.setSound('default');  // Force to play sound or vibrate.

            this.unpackNotification(inNotification, true);

            // Normally, if the app is already open and active,
            // notifications do not appear in the status bar.
            // However, if you want to add a notification, anyway, you have to do it manually.
            // this.showNotification(inNotification);
        });

        // When app is running in background and then is opened via notification.
        this.notificationOpenedListener =
            firebase.notifications().onNotificationOpened((inNotification) => {
                // Get the action triggered by the notification being opened
                Config.log(5, 'Notifications: componentDidMount: onNotificationOpened:', inNotification);

                const innerNotification = inNotification.notification;
                this.unpackNotification(innerNotification, true);
            });

        // When app is not running, but was opened by a notification.
        firebase.notifications().getInitialNotification()
            .then((inNotification) => {
                // This will return null when the app is open
                Config.log(5, 'Notifications: componentDidMount: getInitialNotification:', inNotification);
                if (inNotification) {
                    // App was opened by a notification
                    // Get the action triggered by the notification being opened
                    const action = inNotification.action;
                    // Get information about the notification that was opened
                    const innerNotification = inNotification.notification;

                    // Config.log(5, 'Notifications: componentDidMount: getInitialNotification: Opened with notification!', action, innerNotification);
                    this.unpackNotification(innerNotification, false);
                }
            }).catch((error) => {
                Analytics.trackEvent("ERROR: componentDidMount: getInitialNotification: Api call error", { "Error": JSON.stringify(error) });
                Config.log(5, 'Notifications: componentDidMount: getInitialNotification: Api call error', error);
                alert(error.message);
            });
    }

    stopListeners() {
        Config.log(3, "Notifications: getDeviceToken.");

        // Clean up -- removing listeners.
        this.notificationDisplayedListener();
        this.notificationListener();
        this.notificationOpenedListener();
    }

    onTokenChanged(newToken) {
        Config.deviceToken = newToken;
        // apiConn.sendToken(newToken)
        //     .then((successCode) => {
        //         // console.log("Notifications:onTokenChanged:successCode: ", successCode, " apiConn.SUCCESS", apiConn.SUCCESS);
        //         if (successCode.status === 200) {
        //             Config.log(5, 'Notifications: onTokenChanged: FCM Token sent to server.');
        //         } else {
        //             Config.log(5, 'Notifications: onTokenChanged: Problem sending FCM token to server:', successCode);
        //         }
        //     })
        //     .catch((err) => {
        //         Config.log(5, 'Notifications: onTokenChanged: Problem connecting to server:', err);
        //         alert('Problem connecting to server. Please try again, later.');
        //     });
    }

    // If you want to manually add a notification into the status bar.
    showNotification(inNotification) {
        Config.log(3, 'Notifications: showNotification:', inNotification);

        if (Platform.OS == 'android') {
            inNotification.android.setChannelId('damogo-general');  // Android Only. Should match the channel created previously.
            inNotification.android.setSmallIcon('ic_launcher');  // Android Only.
        }
        // inNotification.ios.setBadge(2);  // IOS Only.

        firebase.notifications().displayNotification(inNotification);
    }

    unpackNotification(inNotification, alreadyRunning) {
        Config.log(3, 'Notifications: unpackNotification: inNotification:', inNotification);
        if (typeof inNotification !== 'undefined' && inNotification !== null) {
            // Config.log(5, 'unpackNotification: Notification Received!');
            /* eslint no-underscore-dangle: 0 */

            if (Config.exists('_data', inNotification)) {
                if (Config.exists('type', inNotification._data)) {
                    if (inNotification._data.type === "PICKEDUP") {
                        if (alreadyRunning) {
                            Alert.alert(
                                Config.i18n("notificationsPickedupTitle"),
                                Config.i18n("notificationsPickedupText"),
                                [
                                    // {
                                    //     text: Config.i18n("alertCancel"),
                                    //     onPress: () => Config.log(5, 'Notifications: unpackNotification: alert: CANCELLED.')
                                    // },
                                    {
                                        // text: Config.i18n("notificationsPickedupButton"),
                                        text: Config.i18n("alertOk"),
                                        onPress: () => {
                                            Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.

                                            Config.mainNavigation.navigate(  // Then open OfferDetails.
                                                "OfferDetail",
                                                {
                                                    receipt_code: inNotification._data.receipt_code,
                                                    action: "REVIEW",
                                                });
                                        }
                                    }
                                ],
                            );
                        }
                        else {
                            // If notification was opened from the background, don't show alert, just go to the page in question.
                            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
                            Config.log(5, ("Notifications: unpackNotification: " + inNotification._data.type + ": Setting variable for later consumption."));
                            Config.notificationNavigation = () => { Config.mainNavigation.navigate("OfferDetail", { receipt_code: inNotification._data.receipt_code, action: "REVIEW", }); }
                        }
                    }  // type === "PICKEDUP"
                    else if (inNotification._data.type === "CANCELLED") {
                        if (alreadyRunning) {
                            Alert.alert(
                                Config.i18n("notificationsCancelledTitle"),
                                Config.i18n("notificationsCancelledText"),
                                [
                                    {
                                        text: Config.i18n("alertCancel"),
                                        onPress: () => Config.log(5, 'Notifications: unpackNotification: alert: CANCELLED.')
                                    },
                                    {
                                        text: Config.i18n("notificationsCancelledButton"),
                                        onPress: () => {
                                            Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.

                                            Config.mainNavigation.navigate(
                                                "OfferDetail",
                                                {
                                                    receipt_code: inNotification._data.receipt_code,
                                                }
                                            );
                                        }
                                    }
                                ],
                            );
                        }
                        else {
                            // If notification was opened from the background, don't show alert, just go to the page in question.
                            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
                            Config.log(5, ("Notifications: unpackNotification: " + inNotification._data.type + ": Setting variable for later consumption."));
                            Config.notificationNavigation = () => { Config.mainNavigation.navigate("OfferDetail", { receipt_code: inNotification._data.receipt_code, }); }
                        }
                    }  // type === "CANCELLED"
                    else if (inNotification._data.type === "NEWOFFER") {
                        if (alreadyRunning) {
                            Alert.alert(
                                Config.i18n("notificationsNewOfferTitle"),
                                Config.i18n("notificationsNewOfferText", [Config.i18nName(inNotification._data.store_name)]),
                                [
                                    {
                                        text: Config.i18n("alertCancel"),
                                        onPress: () => Config.log(5, 'Notifications: unpackNotification: alert: CANCELLED.')
                                    },
                                    {
                                        text: Config.i18n("notificationsNewOfferButton"),
                                        onPress: () => {
                                            Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.

                                            Config.mainNavigation.navigate(
                                                "StoreOffers",
                                                {
                                                    store_id: inNotification._data.store_id,
                                                }
                                            );
                                        }
                                    }
                                ],
                            );
                        }
                        else {
                            // If notification was opened from the background, don't show alert, just go to the page in question.
                            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
                            Config.log(5, ("Notifications: unpackNotification: " + inNotification._data.type + ": Setting variable for later consumption."));
                            Config.notificationNavigation = () => { Config.mainNavigation.navigate("StoreOffers", { store_id: inNotification._data.store_id, }); }
                        }
                    }  // type === "NEWOFFER"
                    else if (inNotification._data.type === "REMINDER") {
                        if (alreadyRunning) {
                            Alert.alert(
                                Config.i18n("reminderAlertTitle"),
                                Config.i18n("reminderAlertText"),
                                [
                                    {
                                        text: Config.i18n("alertCancel"),
                                        onPress: () => Config.log(5, 'Notifications: unpackNotification: alert: CANCELLED.')
                                    },
                                    {
                                        text: Config.i18n("alertOk"),
                                        onPress: () => {
                                            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.

                                            Config.mainNavigation.navigate(
                                                "OfferDetail",
                                                {
                                                    receipt_code: inNotification._data.receipt_code,
                                                }
                                            )
                                        }
                                    }
                                ],
                            );
                        }
                        else {
                            // If notification was opened from the background, don't show alert, just go to the page in question.
                            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
                            Config.log(5, ("Notifications: unpackNotification: " + inNotification._data.type + ": Setting variable for later consumption."));
                            Config.notificationNavigation = () => { Config.mainNavigation.navigate("OfferDetail", { receipt_code: inNotification._data.receipt_code, }); }
                        }
                    }  // type === "NEWOFFER"
                }  // type
            }  // _data
        }
    }

    scheduleNotification(inDateMillis, inTitle, inBody, inData) {
        Config.log(3, 'Notifications: scheduleNotification: inDateMillis:', inDateMillis);

        // Build notification
        const notification = new firebase.notifications.Notification()
            .setNotificationId('' + inDateMillis)
            .setSound('default')
            .setTitle(inTitle)
            .setBody(inBody)
            .setData(inData)
            ;

        if (Platform.OS === 'android') {
            notification
                .android.setChannelId('damogo-general')
                .android.setAutoCancel(true)
                // .android.setDefaults(firebase.notifications.Android.Default.All)
                // .android.setVisibility(firebase.notifications.Android.Visibility.Public)
                // .android.setLights(0xFF0000FF, 250, 2000)
                .android.setLights(-16776961, 250, 2000)  // https://developer.android.com/reference/android/graphics/Color#BLUE
                .android.setVibrate([0, 500, 1500, 500, 1500, 500])
                ;
        }

        firebase.notifications().scheduleNotification(
            notification
            , { fireDate: inDateMillis, }
        );
    }
}

export default new Notifications();