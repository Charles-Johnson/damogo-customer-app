import {Alert, Platform} from 'react-native'

import firebase, {RNFirebase} from 'react-native-firebase'
import Analytics from 'appcenter-analytics'

import Config from 'src/config/Config'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'

// import apiConn from 'src/services/ApiConn';

class Notifications {
  removeNotificationDisplayedListener?: () => void
  removeNotificationListener?: () => void
  notificationOpenedListener?: () => void
  subscribeToFavorites(store_id: number) {
    Config.log(5, 'Notifications: subscribeToFavorites: store_id:', store_id)
    firebase.messaging().subscribeToTopic('fav_' + store_id)
  }

  unsubscribeFromFavorites(store_id?: number | null | '') {
    Config.log(
      5,
      'Notifications: unsubscribeFromFavorites: store_id:',
      store_id
    )

    if (
      typeof store_id === 'undefined' ||
      store_id === null ||
      store_id === ''
    ) {
      for (let i = 0; i < Config.allFavorites.length; i++) {
        firebase
          .messaging()
          .unsubscribeFromTopic('fav_' + Config.allFavorites[i])
      }
    } else {
      firebase.messaging().unsubscribeFromTopic('fav_' + store_id)
    }
  }

  async getDeviceToken() {
    Config.log(3, 'Notifications: getDeviceToken.')

    let newToken = null
    let enabled = false

    try {
      // Check for permissions.
      enabled = await firebase.messaging().hasPermission()
      Config.log(
        5,
        'Notifications: getDeviceToken hasPermission: enabled:',
        enabled
      )
    } catch (error) {
      Analytics.trackEvent('ERROR', {
        'getDeviceToken hasPermission': JSON.stringify(error)
      })
      Config.log(5, 'Notifications: getDeviceToken hasPermission: ERROR', error)
    }

    if (!enabled) {
      // If persmissions is still not accepted, ask for it.
      try {
        await firebase.messaging().requestPermission()
        Config.log(
          5,
          'Notifications: getDeviceToken requestPermission: ACCEPTED'
        )
      } catch (error) {
        Analytics.trackEvent('ERROR', {
          'getDeviceToken requestPermission: REJECTED': JSON.stringify(error)
        })
        // User has rejected permissions
        Config.log(
          1,
          'Notifications: getDeviceToken requestPermission: REJECTED',
          error
        )
      }
    }

    // Channel will be used by scheduled notifications. And maybe act as a default channel.
    if (Platform.OS === 'android') {
      this.createAndroidChannel()
    }

    // Retrieve a device token
    if (enabled) {
      try {
        newToken = await firebase.messaging().getToken()
        Config.log(
          5,
          'Notifications: getDeviceToken: Received token from messaging:',
          newToken
        )
        this.onTokenChanged(newToken)
        firebase.messaging().onTokenRefresh(changedToken => {
          Config.log(
            5,
            'Notifications: getDeviceToken: onTokenRefresh: changedToken:',
            changedToken
          )
          this.onTokenChanged(changedToken)
        })
      } catch (error) {
        Analytics.trackEvent('ERROR', {
          'getDeviceToken FCM token request failed': JSON.stringify(error)
        })
        Config.log(
          1,
          'Notifications: getDeviceToken: FCM token request failed',
          error
        )
      }
    }

    return newToken
  }

  createAndroidChannel() {
    const damogoChannel = new firebase.notifications.Android.Channel(
      'damogo-general',
      'Damogo',
      firebase.notifications.Android.Importance.Max
    )
      .setDescription('Damogo general notifications.')
      .enableLights(true)
      // .setLightColor('-16776961')  // Doesn't seem to work -- set on the Notification, instead.
      .enableVibration(true)
      // .setVibrationPattern([0, 500, 1500])  // Doesn't seem to work -- set on the Notification, instead.
      .setSound('default')
    // .setLockScreenVisibility(firebase.notifications.Android.Visibility.Public)
    Config.log(5, 'Notifications: getDeviceToken: Creating channel.')
    firebase.notifications().android.createChannel(damogoChannel)
  }

  startListeners(navigation: StackNavigationProp<MainStackParamList>) {
    Config.log(3, 'Notifications: getDeviceToken.')

    // When app produces its own nofication that is shown in the status bar.
    this.removeNotificationDisplayedListener = firebase
      .notifications()
      .onNotificationDisplayed(inNotification => {
        // Process your notification as required
        // ANDROID: Remote notifications do not contain the channel
        //ID. You will have to specify this manually if you'd like to re-display the notification.
        Config.log(
          5,
          'Notifications: componentDidMount: onNotificationDisplayed:',
          inNotification
        )
        this.unpackNotification(inNotification, true, navigation)
      })

    // When app is already open.
    this.removeNotificationListener = firebase
      .notifications()
      .onNotification(inNotification => {
        // Process your notification as required
        Config.log(
          5,
          'Notifications: componentDidMount: onNotification:',
          inNotification
        )

        inNotification.setSound('default') // Force to play sound or vibrate.

        this.unpackNotification(inNotification, true, navigation)

        // Normally, if the app is already open and active,
        // notifications do not appear in the status bar.
        // However, if you want to add a notification, anyway, you have to do it manually.
        // this.showNotification(inNotification);
      })

    // When app is running in background and then is opened via notification.
    this.notificationOpenedListener = firebase
      .notifications()
      .onNotificationOpened(inNotification => {
        // Get the action triggered by the notification being opened
        Config.log(
          5,
          'Notifications: componentDidMount: onNotificationOpened:',
          inNotification
        )

        const innerNotification = inNotification.notification
        this.unpackNotification(innerNotification, true, navigation)
      })

    // When app is not running, but was opened by a notification.
    firebase
      .notifications()
      .getInitialNotification()
      .then(inNotification => {
        // This will return null when the app is open
        Config.log(
          5,
          'Notifications: componentDidMount: getInitialNotification:',
          inNotification
        )
        if (inNotification) {
          // App was opened by a notification
          // Get the action triggered by the notification being opened
          // const action = inNotification.action
          // Get information about the notification that was opened
          const innerNotification = inNotification.notification

          // Config.log(5, 'Notifications: componentDidMount: getInitialNotification: Opened with notification!', action, innerNotification);
          this.unpackNotification(innerNotification, false, navigation)
        }
      })
      .catch(error => {
        Analytics.trackEvent('ERROR', {
          'componentDidMount: getInitialNotification: Api call error': JSON.stringify(
            error
          )
        })
        Config.log(
          5,
          'Notifications: componentDidMount: getInitialNotification: Api call error',
          error
        )
        // Alert.alert(error.message)
      })
  }

  stopListeners() {
    Config.log(3, 'Notifications: getDeviceToken.')

    // Clean up -- removing listeners.
    this.removeNotificationDisplayedListener &&
      this.removeNotificationDisplayedListener()
    this.removeNotificationListener && this.removeNotificationListener()
    this.notificationOpenedListener && this.notificationOpenedListener()
  }

  onTokenChanged(newToken: string) {
    Config.deviceToken = newToken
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
  showNotification(inNotification: RNFirebase.notifications.Notification) {
    Config.log(3, 'Notifications: showNotification:', inNotification)

    if (Platform.OS === 'android') {
      inNotification.android.setChannelId('damogo-general') // Android Only. Should match the channel created previously.
      inNotification.android.setSmallIcon('ic_launcher') // Android Only.
    }
    // inNotification.ios.setBadge(2);  // IOS Only.

    firebase.notifications().displayNotification(inNotification)
  }

  unpackNotification(
    inNotification: null | undefined | RNFirebase.notifications.Notification,
    alreadyRunning: boolean,
    navigation: StackNavigationProp<MainStackParamList>
  ) {
    Config.log(
      3,
      'Notifications: unpackNotification: inNotification:',
      inNotification
    )
    if (typeof inNotification !== 'undefined' && inNotification !== null) {
      // Config.log(5, 'unpackNotification: Notification Received!');
      /* eslint no-underscore-dangle: 0 */

      if (inNotification.data) {
        if (inNotification.data.type === 'PICKEDUP') {
          if (alreadyRunning) {
            Alert.alert(
              Config.i18n('notificationsPickedupTitle'),
              Config.i18n('notificationsPickedupText'),
              [
                // {
                //     text: Config.i18n("alertCancel"),
                //     onPress: () => Config.log(5, 'Notifications: unpackNotification: alert: CANCELLED.')
                // },
                {
                  // text: Config.i18n("notificationsPickedupButton"),
                  text: Config.i18n('alertOk'),
                  onPress: () => {
                    Config.notifyNotificationsListeners(inNotification.data) // If OfferDetails is already open, refresh.

                    navigation.navigate(
                      // Then open OfferDetails.
                      'OfferDetail',
                      {
                        type: 'RECEIPT',
                        receipt_code: inNotification.data.receipt_code,
                        action: 'REVIEW'
                      }
                    )
                  }
                }
              ]
            )
          } else {
            // If notification was opened from the background, don't show alert, just go to the page in question.
            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
            Config.log(
              5,
              'Notifications: unpackNotification: ' +
                inNotification.data.type +
                ': Setting variable for later consumption.'
            )
            Config.notificationNavigation = () => {
              navigation.navigate('OfferDetail', {
                type: 'RECEIPT',
                receipt_code: inNotification.data.receipt_code,
                action: 'REVIEW'
              })
            }
          }
        } // type === "PICKEDUP"
        else if (inNotification.data.type === 'CANCELLED') {
          if (alreadyRunning) {
            Alert.alert(
              Config.i18n('notificationsCancelledTitle'),
              Config.i18n('notificationsCancelledText'),
              [
                {
                  text: Config.i18n('alertCancel'),
                  onPress: () =>
                    Config.log(
                      5,
                      'Notifications: unpackNotification: alert: CANCELLED.'
                    )
                },
                {
                  text: Config.i18n('notificationsCancelledButton'),
                  onPress: () => {
                    Config.notifyNotificationsListeners(inNotification.data) // If OfferDetails is already open, refresh.

                    navigation.navigate('OfferDetail', {
                      type: 'RECEIPT',
                      receipt_code: inNotification.data.receipt_code
                    })
                  }
                }
              ]
            )
          } else {
            // If notification was opened from the background, don't show alert, just go to the page in question.
            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
            Config.log(
              5,
              'Notifications: unpackNotification: ' +
                inNotification.data.type +
                ': Setting variable for later consumption.'
            )
            Config.notificationNavigation = () => {
              navigation.navigate('OfferDetail', {
                type: 'RECEIPT',
                receipt_code: inNotification.data.receipt_code
              })
            }
          }
        } // type === "CANCELLED"
        else if (inNotification.data.type === 'NEWOFFER') {
          if (alreadyRunning) {
            Alert.alert(
              Config.i18n('notificationsNewOfferTitle'),
              Config.i18n('notificationsNewOfferText', [
                Config.i18nName(inNotification.data.store_name)
              ]),
              [
                {
                  text: Config.i18n('alertCancel'),
                  onPress: () =>
                    Config.log(
                      5,
                      'Notifications: unpackNotification: alert: CANCELLED.'
                    )
                },
                {
                  text: Config.i18n('notificationsNewOfferButton'),
                  onPress: () => {
                    Config.notifyNotificationsListeners(inNotification.data) // If OfferDetails is already open, refresh.

                    navigation.navigate('StoreOffers', {
                      store_id: Number(inNotification.data.store_id)
                    })
                  }
                }
              ]
            )
          } else {
            // If notification was opened from the background, don't show alert, just go to the page in question.
            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
            Config.log(
              5,
              'Notifications: unpackNotification: ' +
                inNotification.data.type +
                ': Setting variable for later consumption.'
            )
            Config.notificationNavigation = () => {
              navigation.navigate('StoreOffers', {
                store_id: Number(inNotification.data.store_id)
              })
            }
          }
        } // type === "NEWOFFER"
        else if (inNotification.data.type === 'REMINDER') {
          if (alreadyRunning) {
            Alert.alert(
              Config.i18n('reminderAlertTitle'),
              Config.i18n('reminderAlertText'),
              [
                {
                  text: Config.i18n('alertCancel'),
                  onPress: () =>
                    Config.log(
                      5,
                      'Notifications: unpackNotification: alert: CANCELLED.'
                    )
                },
                {
                  text: Config.i18n('alertOk'),
                  onPress: () => {
                    // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.

                    navigation.navigate('OfferDetail', {
                      type: 'RECEIPT',
                      receipt_code: inNotification.data.receipt_code
                    })
                  }
                }
              ]
            )
          } else {
            // If notification was opened from the background, don't show alert, just go to the page in question.
            // Config.notifyNotificationsListeners(inNotification._data);  // If OfferDetails is already open, refresh.
            Config.log(
              5,
              'Notifications: unpackNotification: ' +
                inNotification.data.type +
                ': Setting variable for later consumption.'
            )
            Config.notificationNavigation = () => {
              navigation.navigate('OfferDetail', {
                type: 'RECEIPT',
                receipt_code: inNotification.data.receipt_code
              })
            }
          }
        } // type === "NEWOFFER"
      } // _data
    }
  }

  scheduleNotification(
    inDateMillis: number,
    inTitle: string,
    inBody: string,
    inData: any
  ) {
    Config.log(
      3,
      'Notifications: scheduleNotification: inDateMillis:',
      inDateMillis
    )

    // Build notification
    const notification = new firebase.notifications.Notification()
      .setNotificationId('' + inDateMillis)
      .setSound('default')
      .setTitle(inTitle)
      .setBody(inBody)
      .setData(inData)
      .android.setChannelId('damogo-general')
      .android.setAutoCancel(true)
      .android.setSmallIcon('ic_damogo_background')
      .android.setColor('#3399CC')

    firebase.notifications().scheduleNotification(notification, {
      fireDate: inDateMillis
    })
  }
}

export default new Notifications()
