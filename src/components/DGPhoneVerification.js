import React from 'react'
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  FlatList,
  Alert,
  Dimensions
} from 'react-native'
import {includesStr, removeSpaces} from '../utils'
// import Config from './Config';
import Analytics from 'appcenter-analytics'
import Styles from '../config/Styles'
import Config from '../config/Config'
import DGTextInput from './DGTextInput'
import DGText from './DGText'
import firebase from 'react-native-firebase'
import countryCode from 'assets/json/country-codes.json'
import DGButton from './DGButton'
import ApiConn from 'src/services/ApiConn'
import Timer from './Timer'

import BackIcon from '../../assets/svgs/arrow-left.svg'
import SearchIcon from '../../assets/svgs/search.svg'
import {scaledSize} from '../damogo-ui/sizeUtils'
import DGTextInputRef from './DGTextInputRef'

const disabledStyle = {
  borderColor: Styles.colors.midGrey5,
  color: Styles.colors.midGrey5
}
const {height} = Dimensions.get('window')
const isMinSixDigits = num => {
  return /\d{6}/.test(removeSpaces(num))
}
export default class DGPhoneVerification extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      phoneNum: '', // Number input
      timerActive: null, // null = otp is not sent yet
      verificationEditable: false, // disabled/enabled confirm input
      phoneNumVerification: '', // verification code
      verificationId: '', // verification id for verification
      verifiedNumber: false, // display that phone was verified
      cc: countryCode[Config.initialCC].dial_code,
      pickerVisible: false,
      loading: false,
      spamDisabled: false
    }
    this.inputRef = React.createRef()
  }

  componentDidMount = () => {
    this.allCountries = Object.keys(countryCode)
    this.filteredCountries = Object.keys(countryCode)
  }

  validatePhone = phone => {
    const trimmedPhone = removeSpaces(phone)
    if (trimmedPhone.startsWith('010') || trimmedPhone.startsWith('10')) {
      return `${this.state.cc}${trimmedPhone.replace(/^0/, '')}`
    } else {
      return `${this.state.cc}${trimmedPhone}`
    }
  }

  confirmCode = () => {
    this.props.setLoading(true)
    const {phoneNumVerification, verificationId} = this.state
    if (phoneNumVerification && verificationId) {
      const credential = firebase.auth.PhoneAuthProvider.credential(
        verificationId,
        phoneNumVerification
      )
      if (credential) {
        firebase
          .auth()
          .signInWithCredential(credential)
          .then(response => {
            response.user.getIdTokenResult().then(tokenResult => {
              ApiConn.loginCheck(tokenResult.token)
                .then(() => {
                  ApiConn.loginRequest(tokenResult.token).then(
                    sessionReceived => {
                      Config.log(
                        5,
                        'DGPhoneVerification: loginCheck: loginRequest: sessionReceived:',
                        sessionReceived
                      )
                      this.props.onDone(sessionReceived)
                    }
                  )
                })
                .catch(error => {
                  Alert.alert(
                    Config.i18n('alertLoginErrorTitle'),
                    Config.i18n('alertLoginErrorText')
                  )
                  this.props.setLoading(false)
                  Config.log(
                    5,
                    'DGPhoneVerification: loginCheck: loginRequest: cATCH:',
                    error
                  )
                })
            })
          })
          .catch(error => {
            Analytics.trackEvent('ERROR', {
              'PhoneVerification: confirmCode': JSON.stringify(error)
            })
            Alert.alert(
              Config.i18n('alertBadLoginTitle'),
              Config.i18n('alertBadLoginText')
            )
            this.props.setLoading(false)
            // console.error(error);
          })
      } else {
        Alert.alert(
          Config.i18n('alertBadLoginTitle'),
          Config.i18n('alertBadLoginText')
        )
      }
    }
  }

  sendOTP = () => {
    const {phoneNum} = this.state
    const sendPhoneNum = this.validatePhone(phoneNum)
    if (sendPhoneNum) {
      firebase
        .auth()
        .verifyPhoneNumber(sendPhoneNum) // iOS simulator will always use reCAPTCHA
        .on('state_changed', phoneAuthSnapshot => {
          const {code, verificationId} = phoneAuthSnapshot
          switch (phoneAuthSnapshot.state) {
            // ------------------------
            //  IOS AND ANDROID EVENTS
            // ------------------------
            case firebase.auth.PhoneAuthState.CODE_SENT: // or 'sent'
              this.setState({
                verificationEditable: true,
                timerActive: true,
                verificationId: verificationId,
                spamDisabled: true
              })
              setTimeout(() => {
                // console.log('SPAM TIMER EXPIRED')
                this.setState({spamDisabled: false})
              }, 10000)
              this.inputRef.current.focus()
              break
            case firebase.auth.PhoneAuthState.ERROR: // or 'error'
              Alert.alert(Config.i18n('wrongPhoneNumber'))
              Analytics.trackEvent('ERROR: Phone Verification', {
                snapshot: JSON.stringify(phoneAuthSnapshot.error)
              })
              break
            // ---------------------
            // ANDROID ONLY EVENTS
            // ---------------------
            case firebase.auth.PhoneAuthState.AUTO_VERIFY_TIMEOUT: // or 'timeout'
              break
            case firebase.auth.PhoneAuthState.AUTO_VERIFIED: // or 'verified'
              this.setState(
                {phoneNumVerification: code, verificationId: verificationId},
                () => {
                  this.confirmCode()
                }
              )
              break
          }
        })
    }
  }

  letter = 'Z'
  renderLetter = letter => {
    if (this.letter !== letter && letter >= 'A' && letter <= 'Z') {
      // We need to check if letter belongs to  Set { A, Z } to avoid special character countries
      this.letter = letter
      return <DGText style={styles.renderLetterStyle(letter)}>{letter}</DGText>
    }
  }

  render() {
    const {timerActive, phoneNumVerification} = this.state
    const sendOtpDisabled = !isMinSixDigits(this.state.phoneNum)
    const isOtpValid = isMinSixDigits(phoneNumVerification)

    return (
      <View style={styles.mainContainer}>
        <View style={styles.phoneInnputWrapper}>
          <TouchableOpacity
            style={styles.dialCodeWrapper}
            onPress={() => {
              this.setState({pickerVisible: !this.state.pickerVisible})
            }}>
            <Text style={styles.selectedCountryCode}>{this.state.cc}</Text>
            <Text
              style={{
                fontFamily: Styles.fonts.awesomeSolid,
                color: Styles.colors.carouselBackground
              }}>
              {' \uf0dd'}
            </Text>
          </TouchableOpacity>
          <DGTextInput
            styleWrapper={styles.phoneWrapper}
            style={{flex: 1}}
            value={this.state.phoneNum}
            onChangeText={val => this.setState({phoneNum: val})}
            onEndEditing={() =>
              this.setState({phoneNum: this.state.phoneNum.trim()})
            }
            placeholder={`${Config.i18n('placeholderPhone')}010-1234-1234`}
            keyboardType="numeric"
            textContentType="telephoneNumber"
            maxLength={20}
          />
          <View>
            <TouchableOpacity
              onPress={this.sendOTP}
              disabled={sendOtpDisabled || this.state.spamDisabled}>
              <DGText
                style={[
                  styles.sendCodeText,
                  (sendOtpDisabled || this.state.spamDisabled) && disabledStyle
                ]}>
                {timerActive === null
                  ? Config.i18n('phoneLoginSendOTP')
                  : Config.i18n('phoneLoginResendOTP')}
              </DGText>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.otpWrapper}>
          <DGTextInputRef
            ref={this.inputRef}
            style={{width: '80%'}}
            value={phoneNumVerification}
            onChangeText={val => this.setState({phoneNumVerification: val})}
            onEndEditing={() =>
              this.setState({
                phoneNumVerification: phoneNumVerification.trim()
              })
            }
            returnKeyType="done"
            keyboardType="numeric"
            onSubmitEditing={() => this.confirmCode()}
            placeholder={Config.i18n('placeholderPhoneVerification')}
            editable={this.state.verificationEditable}
            maxLength={20}
            styleWrapper={[
              styles.otpInput,
              this.state.verificationEditable ? null : styles.textInputsDisabled
            ]}
          />
          {timerActive && (
            <Timer
              time={60}
              onStop={() => this.setState({timerActive: false})}
            />
          )}
        </View>

        <DGButton
          style={[
            styles.loginButton,
            !isOtpValid && styles.loginButtonDisabled
          ]}
          disabled={!isOtpValid}
          textStyle={[
            styles.loginButtonText,
            !isOtpValid && {color: Styles.colors.midGrey5}
          ]}
          text={Config.i18n('loginTitle')}
          onPress={this.confirmCode}
          loading={this.state.loading}
        />
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.pickerVisible}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalMainContainer}
            onPressOut={() => {
              this.setState({pickerVisible: !this.state.pickerVisible})
            }}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <DGTextInput
                  styleWrapper={styles.searchInput}
                  value={this.state.searchCC}
                  placeholder={Config.i18n('phoneLoginCountryPlaceholder')}
                  icon={<BackIcon />}
                  // style={{ borderTopWidth: 0 }}
                  iconClick={() =>
                    this.setState({pickerVisible: !this.state.pickerVisible})
                  }
                  iconWrapperStyle={styles.iconWrapperStyle}
                  iconRight={<SearchIcon />}
                  iconRightWrapperStyle={styles.iconRightWrapperStyle}
                  onChangeText={currText => {
                    this.setState({searchCC: currText}, () => {
                      this.filteredCountries = this.allCountries.filter(
                        eachItem =>
                          includesStr(eachItem, currText) ||
                          includesStr(countryCode[eachItem].dial_code, currText)
                      )
                      this.setState({refreshToggle: !this.state.refreshToggle})
                    })
                  }}
                />
                <FlatList
                  data={this.filteredCountries}
                  keyExtractor={item => item}
                  style={styles.flatListStyle}
                  contentContainerStyle={styles.contentContainerStyle}
                  extraData={this.state.refreshToggle}
                  renderItem={({item}) => (
                    <View>
                      {item === 'Korea, Republic of South Korea' ||
                      item === 'Indonesia'
                        ? null
                        : this.renderLetter(item[0])}
                      <TouchableOpacity
                        style={styles.countryRowButton}
                        onPress={() => {
                          this.setState({
                            pickerVisible: !this.state.pickerVisible,
                            cc: countryCode[item].dial_code
                          })
                        }}>
                        <View style={styles.countryRow}>
                          <Text style={styles.countryName}>{item}</Text>
                          <Text style={styles.countryCode}>
                            {countryCode[item].dial_code}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  )}
                />
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </Modal>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  dialCodeWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Styles.colors.carouselBackground,
    paddingHorizontal: 3
  },
  selectedCountryCode: {
    marginRight: 7,
    paddingTop: scaledSize(4),
    fontSize: scaledSize(18)
  },
  mainContainer: {
    width: '90%',
    alignItems: 'center'
  },
  phoneInnputWrapper: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-end',
    marginVertical: 10
  },
  otpWrapper: {
    borderBottomWidth: 1,
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: Styles.colors.lightGrey3
  },
  otpInput: {
    borderWidth: 0,
    margin: 0,
    padding: 0,
    borderRadius: 0
  },
  phoneWrapper: {
    width: '90%',
    flex: 1,
    borderWidth: 0,
    borderRadius: 0,
    margin: 0,
    marginHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: Styles.colors.carouselBackground
  },

  // iconRightWrapperDisabled: {
  //   backgroundColor: Styles.colors.lightBlue1,
  //   borderRadius: 5,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   height: '100%',
  //   width: 60,
  //   textAlign: 'center',
  //   flexDirection: 'row'
  // },

  // iconWrapper: {
  //   width: 35,
  //   paddingLeft: 10
  // },
  // icon: {
  //   fontFamily: Styles.fonts.awesomeSolid,
  //   fontSize: 18,
  //   color: Styles.colors.textBlue
  // },
  // textInput: {
  //   fontFamily: Styles.fonts.mainFontRegular,
  //   fontSize: 18,
  //   width: '100%',
  //   padding: 7
  // },
  textInputsDisabled: {
    color: Styles.colors.midGrey1
  },
  loginButton: {
    // marginTop: height / 20,
    backgroundColor: Styles.colors.carouselBackground,
    // marginBottom: height / 40,
    height: scaledSize(36, {maxDiff: 5}),
    borderRadius: 3,
    width: '100%'
  },
  loginButtonText: {
    fontSize: scaledSize(15, {maxDiff: 2}),
    fontWeight: 'normal',
    color: Styles.colors.textWhite
  },
  loginButtonDisabled: {
    backgroundColor: Styles.colors.backgroundWhite,
    borderColor: Styles.colors.midGrey5,
    borderWidth: 1,
    color: Styles.colors.midGrey5
  },
  sendCodeText: {
    fontSize: scaledSize(12, {maxDiff: 1}),
    letterSpacing: 1,
    lineHeight: 16,
    textAlign: 'center',
    paddingVertical: scaledSize(10),
    borderColor: Styles.colors.carouselBackground,
    paddingHorizontal: 10,
    color: Styles.colors.carouselBackground,
    minWidth: 80,
    borderWidth: 1,
    borderRadius: 3
  },
  renderLetterStyle: letter => ({
    paddingTop: 30,
    marginHorizontal: 20,
    color: Styles.colors.carouselBackground,
    fontWeight: 'bold'
  }),
  modalMainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: '#FFFFFF'
  },
  modalContent: {
    paddingTop: 50,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    borderRadius: 10
  },
  searchInput: {
    marginVertical: 10,
    paddingHorizontal: 40,
    paddingVertical: 5,
    borderRadius: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    borderColor: '#F4F4F4'
  },
  iconWrapperStyle: {
    marginRight: 10,
    marginLeft: 20
  },
  iconRightWrapperStyle: {
    marginRight: 20
  },
  flatListStyle: {marginTop: 15, width: '100%', height: '100%'},
  countryRowButton: {
    borderBottomColor: Styles.colors.textInputBorder,
    borderBottomWidth: 0.5,
    paddingVertical: 15,
    marginHorizontal: 20,
    borderColor: '#E8E8E8'
  },
  contentContainerStyle: {overflow: 'hidden', borderWidth: 0},
  countryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  countryName: {
    color: Styles.colors.textGrey,
    fontSize: 12,
    fontWeight: 'bold'
  },
  countryCode: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 12
  }
})
