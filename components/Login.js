import React from 'react'
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Dimensions
} from 'react-native'

import Analytics from 'appcenter-analytics'
import Config from './common/Config'
import Styles from './common/Styles'
import LoadingPopup from './common/LoadingPopup'
import DGText from './common/DGText'
import DGLanguageToggle from './common/DGLanguageToggle'
import ApiConn from './services/ApiConn'
import {StackActions, NavigationActions} from 'react-navigation'
import DGPhoneVerification from './common/DGPhoneVerification'
import {scaledSize} from './utils/sizeUtils'
// import Google from './auth/Google'
// import Facebook from './auth/Facebook'
// import Email from './auth/Email'
const {height} = Dimensions.get('window')

export default class Login extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      toggleRefresh: false,
      requestLoading: false, // Loading spinner.
      modal: false,
      email: ''
    }
  }

  componentDidMount() {
    // sign in => receive user => allow notification => go on
    // sign in => allow notification => receive user and go on
  }

  resetToDrawer = () => {
    const resetAction = StackActions.reset({
      // Redirect to MainDrawer.
      index: 0,
      actions: [NavigationActions.navigate({routeName: 'MainDrawer'})]
    })
    this.props.navigation.dispatch(resetAction)
  }

  onLoginWithPhone = async sessionReceived => {
    Analytics.trackEvent('Sign In with Phone')

    this.setState({requestLoading: true})
    console.log('sessionReceived', sessionReceived)
    try {
      if (sessionReceived !== null && sessionReceived.session_id) {
        // Assume successful login.
        await Config.setToStorage('sessionToken', sessionReceived.session_id) // Save the session_id to use later.
        // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

        var profileData = await ApiConn.checkinAndGetProfile() // Update session last active to now() and return profile
        console.log('profileData', profileData)
        if (Config.setAppData(profileData)) {
          ApiConn.getStores([])

          await ApiConn.loadFavorites() // Load the user favorites.

          // await ApiConn.loadNews();
          // this.setState({ requestLoading: false, modal: true });  // resets/goes to mainDrawer thru the modal after clicking save on modal

          this.resetToDrawer()

          // return;  // Not needed after moving the setState to deactivates the spinner into the code blocks.
        } else {
          this.setState({requestLoading: false})
          throw {message: 'Could not determine user.'}
        }
      } else {
        // User exists, but the login already exists?
        this.setState({requestLoading: false}) // Always close this box after doing our work.
        Alert.alert(
          Config.i18n('alertAlreadyRegisteredTitle'),
          Config.i18n('alertAlreadyRegisteredText', sessionReceived.message)
        )
      }
    } catch (err) {
      Config.log(1, 'Login: onLoginWithPhone: CATCH: err:', err)
      Analytics.trackEvent('ERROR', {'Sign In with Phone': JSON.stringify(err)})

      this.setState({requestLoading: false}) // Always close this box after doing our work.

      Alert.alert(
        Config.i18n('alertLoginErrorTitle'),
        Config.i18n('alertLoginErrorText')
      )
    }
  }

  continueWithoutLogin = () => {
    Config.log(3, 'Login: continueWithoutLogin.')

    ApiConn.getStores([])

    const resetAction = StackActions.reset({
      // Redirect to MainDrawer.
      index: 0,
      actions: [NavigationActions.navigate({routeName: 'MainDrawer'})]
    })
    this.props.navigation.dispatch(resetAction)
  }

  renderSnsCircle = (inIcon, onPress, ownStyle) => {
    return (
      <TouchableOpacity
        style={styles.snsIconWrapper}
        onPress={() => {
          onPress()
        }}>
        <Text style={ownStyle || styles.snsIcon}>{inIcon}</Text>
      </TouchableOpacity>
    )
  }

  loginWithEmail = () => {
    this.props.navigation.navigate('EmailLogin')
  }

  showCondition = screen => {
    const key =
      screen === 'PrivacyPolicy' ? 'privacyPolicy' : 'termsAndConditions'
    this.props.navigation.navigate(screen, {name: Config.i18n(key)})
  }

  renderDisclaimer = () => {
    const onPress = target => {
      if (target === 'terms') {
        this.props.navigation.navigate('TermsConditions', {
          name: Config.i18n('termsAndConditions')
        })
      }
      if (target === 'privacy') {
        this.props.navigation.navigate('PrivacyPolicy', {
          name: Config.i18n('privacyPolicy')
        })
      }
    }
    const disclaimerArray = Config.i18n('phoneLoginAgreement').split('_')
    return (
      <View style={styles.disclaimerWrapper}>
        <Text>
          {disclaimerArray.map(section => {
            const [text, target] = section.split('=')
            return (
              <DGText
                key={text}
                onPress={() => onPress(target)}
                style={[
                  styles.disclaimerText,
                  target && {textDecorationLine: 'underline'}
                ]}>
                {text}
              </DGText>
            )
          })}
        </Text>
      </View>
    )
  }

  render() {
    if (this.state.requestLoading) {
      return <LoadingPopup />
    } else {
      const keyboardAvoid = Platform.OS === 'ios'

      return (
        <View style={[Styles.common.mainContainer, styles.mainContainer]}>
          <ScrollView
            contentContainerStyle={{flexGrow: 1}}
            style={{width: '100%'}}
            keyboardShouldPersistTaps="handled">
            <KeyboardAvoidingView
              style={[styles.loginSection, {flex: 1}]}
              behavior="padding"
              enabled={keyboardAvoid}>
              <DGLanguageToggle
                textStyle={{
                  color: Styles.colors.textBlue,
                  borderColor: Styles.colors.textBlue
                }}
                onToggle={() => {
                  this.setState({toggleRefresh: !this.state.toggleRefresh})
                }}
              />
              <DGText style={styles.mainTitle}>
                {Config.i18n('phoneLoginHeader')}
              </DGText>
              <DGText style={[styles.mainTitle, styles.subTitle]}>
                {Config.i18n('phoneLoginDescription')}
              </DGText>
              <DGPhoneVerification
                onDone={sessionReceived => {
                  this.onLoginWithPhone(sessionReceived)
                }}
                setLoading={val => {
                  this.setState({requestLoading: val})
                }}
              />
              {/* <View style={styles.snsWrapper}>
                <View style={styles.snsTitle}>
                  <View style={styles.snsBorder} />
                  <Text style={styles.loginWithText}>
                    {Config.i18n('signupWith')}
                  </Text>
                  <View style={styles.snsBorder} />
                </View>
                <View style={styles.snsRow}>
                  <Facebook onDone={this.resetToDrawer} />
                  <Google onDone={this.resetToDrawer} />
                  <Email onPress={this.loginWithEmail} />
                </View>
              </View> */}
              {this.renderDisclaimer()}
            </KeyboardAvoidingView>
          </ScrollView>
          <TouchableOpacity
            style={styles.footerButton}
            onPress={this.continueWithoutLogin}>
            <Text style={styles.withoutLogin}>
              {Config.i18n('viewWithoutLogin')}
            </Text>
          </TouchableOpacity>
        </View>
      )
    }
  }
}

const styles = StyleSheet.create({
  mainContainer: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Styles.colors.backgroundWhite
    // backgroundColor: 'blue',
  },
  mainTitle: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    width: '80%',
    fontSize: scaledSize(30),
    lineHeight: scaledSize(50),
    fontWeight: 'bold'
  },
  subTitle: {
    fontWeight: 'normal',
    fontSize: scaledSize(15, {minSize: 12}),
    color: Styles.colors.textGrey,
    paddingBottom: height / 20
  },
  loginWithText: {
    fontSize: 13,
    lineHeight: 16,
    marginHorizontal: 15,
    color: '#707070'
  },
  loginSection: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  disclaimerWrapper: {
    width: '80%',
    fontSize: 12,
    marginTop: 25,
    marginBottom: 10
  },
  disclaimerText: {
    fontSize: scaledSize(12, {maxDiff: 1}),
    color: Styles.colors.textGrey,
    lineHeight: scaledSize(20, {maxDiff: 2}),
    letterSpacing: 1
  },
  snsWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  snsRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  snsIconWrapper: {
    borderWidth: 1,
    borderColor: Styles.colors.separatorGrey,
    borderRadius: 50,
    marginHorizontal: 10,
    padding: 15,
    width: 55,
    justifyContent: 'center',
    alignItems: 'center'
  },
  snsIcon: {
    fontFamily: Styles.fonts.awesomeBrands,
    fontSize: 20,
    color: Styles.colors.textBlue
  },
  snsNobrand: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: 20,
    color: Styles.colors.textBlue
  },
  footerButton: {
    position: 'absolute',
    bottom: 0,
    height: 50,
    // backgroundColor: Styles.colors.lightBlue1,
    backgroundColor: Styles.colors.lightGrey2,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  withoutLogin: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(14, {maxDiff: 2}),
    color: Styles.colors.midGrey5
  },
  snsTitle: {
    flexDirection: 'row',
    marginTop: 25,
    alignItems: 'center',
    width: '80%'
  },
  snsBorder: {
    height: 1,
    flex: 1,
    backgroundColor: Styles.colors.midGrey4
  }
})
