import React from 'react'
import {
  View,
  Switch,
  StyleSheet,
  Platform,
  Alert,
  TouchableOpacity
} from 'react-native'
import CodePush from 'react-native-code-push'
import Analytics from 'appcenter-analytics'
import Header from 'src/components/Header'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import LoadingPopup from 'src/components/LoadingPopup'
import firebase from 'react-native-firebase'
import ApiConn from 'src/services/ApiConn'
import DGLanguageToggle from 'src/components/DGLanguageToggle'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'Settings'>
}
type State = {
  enableNotifications?: boolean
  toggleRefresh: boolean
  refreshing: boolean
}

export default class Settings extends React.Component<Props, State> {
  static navigationOptions = {header: null}

  state = {
    enableNotifications: Config.profile && Config.profile.notification_enable,
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
    refreshing: false,
    toggleRefresh: false
  }

  changeNotification = (enabled: boolean) => {
    // For this one, seems better UX if the UI is updated before the backend.
    this.setState({enableNotifications: enabled}) // Update the UI

    // Update the backend.
    let newVal = 1
    if (!enabled) {
      newVal = 0
    }
    ApiConn.changeNotification(newVal).catch(error => {
      // this.setState({ refreshing: false, });
      Analytics.trackEvent('ERROR', {
        'changeNotification: changeNotification': JSON.stringify(error)
      })
      Config.log(
        5,
        'Settings: changeNotification: changeNotification: ERROR:',
        error
      )
    }) // Not gonna wait for this one.
  }

  // changeMute(enabled) {
  //     // For this one, seems better UX if the UI is updated before the backend.
  //     this.setState({ muteNotifications: enabled, });  // Update the UI

  //     // Update the backend.
  //     let newVal = 1;
  //     if (!enabled) { newVal = 0; }
  //     Config.setToStorage("mute", "" + newVal)
  //         // .then(() => {
  //         //     ApiConn.changeNotification(newVal);  // Not gonna wait for this one.
  //         // })
  //         .catch((error) => {
  //             // this.setState({ refreshing: false, });
  //             Config.log(5, "Settings: mute: setToStorage: error:", error);
  //         });
  // }
  deleteUser = () => {
    firebase
      .auth()
      .currentUser!.delete()
      .then(() => {
        this.props.navigation.replace('SignOut', {forceLogOut: true})
      })
      .catch(error => {
        if (error.code === 'auth/requires-recent-login') {
          Alert.alert(
            'Verify its you!',
            'Please reauthenticate in order to delete your account!',
            [
              {
                text: Config.i18n('alertCancel'),
                onPress: () => {
                  Config.log(5, 'SignOut: componentDidMount: Cancelled.')
                },
                style: 'cancel'
              },
              {
                text: Config.i18n('signOutOK'),
                onPress: () => {
                  this.props.navigation.replace('SignOut', {forceLogOut: true})
                }
              }
            ],
            {cancelable: true}
          )
        } else {
          Analytics.trackEvent('ERROR', {
            'settingsScreen: Delete User': JSON.stringify(error)
          })
        }
      })
  }
  render() {
    Config.log(3, 'Settings: render.')
    // Config.log(5, "Faq: render: this.props:", this.props);

    // Need to use Dimensions for the ScrollView crappiness.
    // const fullWidth = Dimensions.get('window').width //full width

    let refreshSpinner = null
    if (this.state.refreshing) {
      refreshSpinner = <LoadingPopup />
    }

    let scaleUpSwitch = null
    if (Platform.OS === 'android') {
      scaleUpSwitch = {transform: [{scaleX: 1.25}, {scaleY: 1.25}]}
    }

    return (
      <View
        style={[
          Styles.common.mainContainer,
          {backgroundColor: Styles.colors.lightGrey}
        ]}>
        <Header
          title={Config.i18n('drawerItemSettings')}
          left="back"
          navigation={this.props.navigation}
        />
        <View style={styles.body}>
          <DGLanguageToggle
            textStyle={{
              color: Styles.colors.textBlue,
              borderColor: Styles.colors.textBlue
            }}
            onToggle={() => {
              this.setState({toggleRefresh: !this.state.toggleRefresh}, () => {
                CodePush.restartApp()
              })
            }}
          />
          <View style={styles.notificationWrapper}>
            <DGText style={styles.sectionText}>
              {Config.i18n('settingsNotificationsTitle')}
            </DGText>
            <View style={styles.settingsRowWrapper}>
              <View style={styles.settingsTextWrapper}>
                <DGText style={styles.settingsText}>
                  {Config.i18n('settingsNotificationsEnable')}
                </DGText>
              </View>
              <Switch
                onValueChange={this.changeNotification}
                thumbColor={Styles.colors.background.buttonBackground}
                trackColor={{
                  false: Styles.colors.disabledGrey,
                  true: 'limegreen'
                }}
                ios_backgroundColor={Styles.colors.disabledGrey}
                style={scaleUpSwitch}
                value={this.state.enableNotifications}
                disabled={Config.sessionToken ? false : true}
              />
            </View>
          </View>
          {Config.sessionToken ? (
            <TouchableOpacity
              style={styles.notificationWrapper}
              onPress={() => this.deleteUser()}>
              <DGText
                style={[styles.sectionText, {color: Styles.colors.textRed}]}>
                {Config.i18n('settingsDeleteUser')}
              </DGText>
            </TouchableOpacity>
          ) : null}
        </View>
        {refreshSpinner}
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    // flex: 1,
    width: '100%',
    padding: 20
    // backgroundColor: Styles.colors.lightGrey
    // backgroundColor: 'pink',
  },
  languageToggleWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14
  },
  deleteAcc: {color: 'red'},
  notificationWrapper: {
    marginTop: '15%'
  },
  sectionText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 14
  },
  settingsRowWrapper: {
    flexDirection: 'row',
    // marginHorizontal: 20,
    marginTop: 10
  },
  settingsTextWrapper: {
    flex: 1,
    justifyContent: 'center'
  },
  settingsText: {
    fontSize: 14
  },
  settingsSwitchWrapper: {
    width: 50
    // borderWidth: 1, borderColor: 'red',
  },
  passwordWrapper: {
    marginTop: 20
  },
  buttonWrapper: {
    marginTop: 10,
    width: 200,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    backgroundColor: Styles.colors.background.buttonBackground
    // borderWidth: 1, borderColor: "black",
  },
  buttonText: {
    fontFamily: Styles.fonts.mainFontBold,
    color: Styles.colors.text.buttonTextColor,
    fontSize: 14
  }
})
