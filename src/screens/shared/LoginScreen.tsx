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
  Dimensions,
  TextStyle,
  Linking,
  ViewStyle
} from 'react-native'

import Analytics from 'appcenter-analytics'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import LoadingPopup from 'src/components/LoadingPopup'
import DGText from 'src/components/DGText'
import DGLanguageToggle from 'src/components/DGLanguageToggle'
import ApiConn from 'src/services/ApiConn'
import DGPhoneVerification from 'src/components/DGPhoneVerification'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import Disclaimer from 'src/damogo-ui/Disclaimer'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {useSafeArea} from 'react-native-safe-area-context'
// import Facebook from '../../../assets/svgs/facebook.svg'
// import Google from '../../../assets/svgs/google.svg'
import DGSubtitle from '../../components/DGSubtitle'
// import Google from '../../auth/Google'
// import Facebook from '../../auth/Facebook'
// import Email from './auth/Email'
const {height} = Dimensions.get('window')
import {CommonActions} from '@react-navigation/native'
import {RNFirebase} from 'react-native-firebase'

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'Login'>
}

type State = {
  toggleRefresh: boolean
  requestLoading: boolean
  modal: boolean
  email: string
}

class Login extends React.Component<Props & {style: ViewStyle}, State> {
  constructor(props: Props & {style: ViewStyle}) {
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

  navigateToHomeNav = () => {
    // this.props.navigation.navigate('DamogoNav')
    this.props.navigation.dispatch(
      CommonActions.reset({index: 1, routes: [{name: 'HomeScreen'}]})
    )
  }

  onLoginWithPhone = async (responseFirebase: RNFirebase.UserCredential) => {
    Analytics.trackEvent('Sign In with Phone')
    responseFirebase.user.getIdTokenResult().then(tokenResult => {
      ApiConn.loginCheck(tokenResult.token)
        .then(() => {
          ApiConn.loginRequest(tokenResult.token).then(
            async sessionReceived => {
              Config.log(
                5,
                'LoginScreen: loginCheck: loginRequest: sessionReceived:',
                sessionReceived
              )
              try {
                if (sessionReceived !== null && sessionReceived.session_id) {
                  // Assume successful login.
                  await Config.setToStorage(
                    'sessionToken',
                    sessionReceived.session_id
                  ) // Save the session_id to use later.
                  // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                  var profileData = await ApiConn.checkinAndGetProfile() // Update session last active to now() and return profile
                  if (Config.setAppData(profileData)) {
                    ApiConn.getStores()

                    await ApiConn.loadFavorites() // Load the user favorites.

                    this.setState({requestLoading: false, modal: true}, () => {
                      this.navigateToHomeNav()
                      return
                    }) // resets/goes to mainDrawer thru the modal after clicking save on modal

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
                    Config.i18n('alertAlreadyRegisteredText', [
                      sessionReceived.message
                    ])
                  )
                }
              } catch (err) {
                Config.log(1, 'Login: onLoginWithPhone: CATCH: err:', err)
                Analytics.trackEvent('ERROR', {
                  'Sign In with Phone': JSON.stringify(err)
                })

                this.setState({requestLoading: false}) // Always close this box after doing our work.

                Alert.alert(
                  Config.i18n('alertLoginErrorTitle'),
                  Config.i18n('alertLoginErrorText')
                )
              }
            }
          )
        })
        .catch(error => {
          Alert.alert(
            Config.i18n('alertLoginErrorTitle'),
            Config.i18n('alertLoginErrorText')
          )
          this.setState({requestLoading: false}) // Always close this box after doing our work.
          Config.log(5, 'LoginScreen: loginCheck: loginRequest: cATCH:', error)
        })
    })
    this.setState({requestLoading: true})
  }

  continueWithoutLogin = () => {
    Config.log(3, 'Login: continueWithoutLogin.')

    ApiConn.getStores()
    this.props.navigation.navigate('HomeScreen')
  }

  renderSnsCircle = (
    inIcon: string,
    onPress: () => void,
    ownStyle: TextStyle
  ) => {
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

  documentsHandler = (inLink: 'TC' | 'PP') => {
    Alert.alert(Config.i18n('regionPickerTitle'), '', [
      {
        text: Config.i18n('alertCancel'),
        onPress: () => {},
        style: 'cancel'
      },
      {
        text: Config.i18n('indonesiaRegion'),
        onPress: () => {
          Linking.openURL(`${Config.apiUrl}pdf/Indonesia_cust_${inLink}.pdf`)
        }
      },
      {
        text: Config.i18n('koreaRegion'),
        onPress: () => {
          Linking.openURL(`${Config.apiUrl}pdf/Korea_cust_${inLink}.pdf`)
        }
      }
    ])
  }

  render() {
    if (this.state.requestLoading) {
      return <LoadingPopup />
    } else {
      const keyboardAvoid = Platform.OS === 'ios'

      return (
        <View
          style={[
            Styles.common.mainContainer,
            styles.mainContainer,
            this.props.style
          ]}>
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
              <DGSubtitle
                localizedSubtitle={Config.i18n('phoneLoginDescription')}
              />
              <DGText
                style={[styles.mainTitle, styles.subTitle, {paddingBottom: 0}]}>
                {Config.i18n('phoneLoginOption')}
              </DGText>
              <DGPhoneVerification
                onDone={(firebaseResponse: RNFirebase.UserCredential) => {
                  this.onLoginWithPhone(firebaseResponse)
                }}
                setLoading={(val: boolean) => {
                  this.setState({requestLoading: val})
                }}
              />
              {/* <DGText style={[styles.subTitle, styles.orTitle]}>
                {Config.i18n('or')}
              </DGText>
              <Facebook onDone={this.navigateToHomeNav} />
              <Google onDone={this.navigateToHomeNav} /> */}
              <Disclaimer
                wrapperStyle={{position: 'absolute', bottom: height / 10}}
                textStyle={{fontFamily: Styles.fonts.mainFontRegular}}
                localizedDisclaimer={Config.i18n('phoneLoginAgreement')}
                termsHandler={() => this.documentsHandler('TC')}
                privacyHandler={() => this.documentsHandler('PP')}
              />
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

export default (props: Props) => {
  const {top: paddingTop} = useSafeArea()
  return <Login style={{paddingTop}} {...props} />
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
    width: '90%',
    fontSize: scaledSize(28),
    lineHeight: scaledSize(33),
    fontWeight: 'bold'
  },
  subTitle: {
    fontWeight: 'normal',
    fontSize: scaledSize(18, {minSize: 12}),
    paddingBottom: height / 40
  },
  orTitle: {
    height: scaledSize(36, {maxDiff: 5}),
    color: Styles.colors.midGrey5,
    fontSize: scaledSize(15, {minSize: 12})
  },
  loginWithText: {
    fontSize: 13,
    lineHeight: 16,
    marginHorizontal: 15,
    color: '#707070'
  },
  loginSection: {
    paddingTop: height / 12,
    alignItems: 'center'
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
  snsLoginIcon: {
    position: 'absolute',
    left: scaledSize(20)
  },
  snsLoginButton: {
    // marginTop: height / 20,
    // marginBottom: height / 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Styles.colors.backgroundWhite,
    height: scaledSize(36, {maxDiff: 5}),
    borderRadius: 3,
    width: '90%',
    borderWidth: 1,
    borderColor: Styles.colors.midGrey5,
    marginVertical: height / 180
  },
  snsLoginButtonText: {
    fontSize: scaledSize(15, {maxDiff: 2}),
    fontWeight: 'normal',
    color: Styles.colors.midGrey5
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
    color: Styles.colors.text.midGreyText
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
    backgroundColor: Styles.colors.midGrey5
  }
})
