import React from 'react'
import {
  StyleSheet,
  View,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform
} from 'react-native'
import firebase from 'react-native-firebase'
import Analytics from 'appcenter-analytics'

import Config from './common/Config'
import Styles from './common/Styles'
import LoadingPopup from './common/LoadingPopup'
import DGText from './common/DGText'
import DGTextInputNew from './common/DGTextInputNew'
import DGButton from './common/DGButton'
import ApiConn from './services/ApiConn'

import {StackActions, NavigationActions} from 'react-navigation'
import DGCheckbox from './common/DGCheckbox'
import Back from './common/Back'

const emailRegex = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i

export default class Login extends React.Component {
  state = {
    requestLoading: false, // Loading spinner.
    fullName: '',
    // phoneNum: "",
    email: '',
    password: '',
    confirm: '',
    agreeTerms: false,
    agreePrivacy: false,
    errors: {}
    // switcher: false,
  }

  // sendCode = async () => {
  //     var verifyPhone = await firebase.auth().verifyPhoneNumber(this.state.phone, 10000)

  //     // erifyPhoneNumber(phoneNumber, autoVerifyTimeoutOrForceResend?: number | boolean, forceResend?: boolean) returns TODO:;
  //     // returns TODO:??
  //     // TODO: phone verification docs not clear
  // }
  resetToDrawer = () => {
    const resetAction = StackActions.reset({
      // Redirect to MainDrawer.
      index: 0,
      actions: [NavigationActions.navigate({routeName: 'MainDrawer'})]
    })
    this.props.navigation.dispatch(resetAction)
  }

  onSubmit = async () => {
    Config.log(3, 'SignUp: onSubmit.')
    const {fullName, email, password, confirm} = this.state
    var idTokenResult
    try {
      const errors = {submitted: true}
      if (!fullName.trim()) {
        errors.fullName = Config.i18n('signUpCheckFullName')
      }
      if (!emailRegex.test(email)) {
        errors.email = Config.i18n('signUpCheckEmail')
      }
      if (password.length < 8) {
        errors.password = Config.i18n('signupPasswordLength')
      }
      if (!confirm) {
        // When both passwords are empty, password !== confirm condition returns false
        errors.confirm = Config.i18n('signupPasswordLength')
      }
      if (password !== confirm) {
        errors.confirm = Config.i18n('signupPasswordMismatch')
      }

      this.setState({errors})
      if (Object.keys(errors).length > 1) {
        return
      }
      this.setState({requestLoading: true})

      if (
        this.state.agreeTerms === false ||
        this.state.agreePrivacy === false
      ) {
        throw {
          title: Config.i18n('signupCheckAgreementsTitle'),
          text: Config.i18n('signupMustAgree')
        }
      }

      try {
        var userCredential = await firebase
          .auth()
          .createUserWithEmailAndPassword(this.state.email, this.state.password) // Sign Up with FB
        // Config.log(5, "SignUp: onSubmit: userCredential:", userCredential);

        idTokenResult = await userCredential.user.getIdTokenResult() // Get the Token from FB
        // Config.log(5, "SignUp: onSubmit: claims:", idTokenResult.claims);
        // Config.log(5, "SignUp: onSubmit: token:", idTokenResult.token);
      } catch (err) {
        Config.log(1, 'SignUp: onSubmit: firebase: ERROR:', err)
        Analytics.trackEvent('ERROR', {
          'Sign Up with Email: Firebase': JSON.stringify(err)
        })

        if (
          err.message &&
          (err.message.indexOf('email') !== -1 ||
            err.message.indexOf('user') !== -1)
        ) {
          // TODO add message for already existing emails in the system
          throw {
            title: Config.i18n('alertBadLoginTitle'),
            text: Config.i18n('alertBadLoginText')
          }
        } else {
          throw {
            title: Config.i18n('alertLoginErrorTitle'),
            text: Config.i18n('alertLoginErrorText')
          }
        }
      }

      try {
        var statusReceived = await ApiConn.signUp(
          this.state.fullName,
          this.state.email,
          idTokenResult.token
        ) // Send to DB info about user, (email,pass) with token and full name and phone number
        Config.log(5, 'SignUp: onSubmit: statusReceived:', statusReceived)
        Analytics.trackEvent('Signed Up with e-mail', {email: this.state.email})
        var sessionReceived = await ApiConn.loginRequest(idTokenResult.token) // creating session or updating existing one
        Config.log(5, 'SignUp: onSubmit: sessionReceived:', sessionReceived)
        if (sessionReceived !== null && sessionReceived.session_id) {
          // Assume successful login.
          await Config.setToStorage('sessionToken', sessionReceived.session_id) // Save the session_id to use later.
          // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)
          await firebase
            .auth()
            .currentUser.updateProfile({displayName: this.state.fullName}) // Need to save name to firebase before ApiConn.checkinAndGetProfile()
          var profileData = await ApiConn.checkinAndGetProfile() // Update session last active to now() and return profile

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
        // TODO: change Alerts
        Config.log(1, 'SignUp: onSubmit: CATCH: err:', err)
        this.setState({requestLoading: false}) // chage state b4 component unmount
        Analytics.trackEvent('ERROR', {
          'Sign Up with Email: DataBase': JSON.stringify(err)
        })

        await firebase.auth().currentUser.delete() // Delete from FB (rolling back)

        throw {
          title: Config.i18n('signupFailureTitle'),
          text: Config.i18n('signupFailureText')
        }
      }
    } catch (err) {
      Analytics.trackEvent('ERROR', {
        'Sign Up with Email: General': JSON.stringify(err)
      })
      this.setState({requestLoading: false})
      Alert.alert(err.title, err.text)
    }
  }

  render() {
    const keyboardAvoid = Platform.OS === 'ios'
    if (this.state.requestLoading) {
      return <LoadingPopup />
    } else {
      return (
        <KeyboardAvoidingView
          style={styles.container}
          behavior="padding"
          enabled={keyboardAvoid}>
          <Back />
          <View style={styles.formWrapper}>
            <DGText style={Styles.common.mainTitle}>
              {Config.i18n('signUpHeader')}
            </DGText>
            <DGText
              style={[
                Styles.common.mainTitle,
                Styles.common.subTitleWithoutPadding
              ]}>
              {Config.i18n('signUpDescription')}
            </DGText>
            <ScrollView
              contentContainerStyle={[styles.formWrapper, {flexGrow: 1}]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <View style={styles.inputWrapper}>
                <DGTextInputNew
                  label={Config.i18n('placeholderName')}
                  value={this.state.fullName}
                  onChangeText={val => this.setState({fullName: val})}
                  onEndEditing={() =>
                    this.setState({fullName: this.state.fullName.trim()})
                  }
                  placeholder={Config.i18n('signUpNamePlaceholder')}
                  autoCapitalize="words"
                  textContentType="name"
                  maxLength={45}
                  errorText={this.state.errors.fullName}
                  showCheckIcon={this.state.errors.submitted}
                />
                <DGTextInputNew
                  label={Config.i18n('emailLoginEmail')}
                  value={this.state.email}
                  onChangeText={inStr => {
                    this.setState({email: inStr.replace(/\s/g, '')})
                  }} // Some phones add spaces after period without key events.
                  // onChangeText={(val) => this.setState({ email: val.trim() })}
                  onEndEditing={() =>
                    this.setState({email: this.state.email.trim()})
                  }
                  placeholder={Config.i18n('placeholderEmail')}
                  autoCapitalize="none"
                  textContentType="username"
                  maxLength={100}
                  errorText={this.state.errors.email}
                  showCheckIcon={this.state.errors.submitted}
                />
                <DGTextInputNew
                  label={Config.i18n('emailLoginPassword')}
                  value={this.state.password}
                  onChangeText={val => this.setState({password: val})}
                  onEndEditing={() =>
                    this.setState({password: this.state.password.trim()})
                  }
                  placeholder={Config.i18n('emailLoginPasswordPlaceholder')}
                  secureTextEntry={true} // Obscures the letters (*'s).
                  autoCapitalize="none"
                  textContentType="password" // Allows autoentry of password from iOS keychain.
                  maxLength={36}
                  errorText={this.state.errors.password}
                  showCheckIcon={this.state.errors.submitted}
                />
                <DGTextInputNew
                  label={Config.i18n('signupCheckPasswordTitle')}
                  value={this.state.confirm}
                  onChangeText={val => this.setState({confirm: val})}
                  onEndEditing={() =>
                    this.setState({confirm: this.state.confirm.trim()})
                  }
                  secureTextEntry={true} // Obscures the letters (*'s).
                  placeholder={Config.i18n('emailLoginPasswordPlaceholder')}
                  autoCapitalize="none"
                  textContentType="password" // Allows autoentry of password from iOS keychain.
                  maxLength={36}
                  errorText={this.state.errors.confirm}
                  showCheckIcon={this.state.errors.submitted}
                />
              </View>
              <View style={styles.agreements}>
                <DGCheckbox
                  onChange={val => this.setState({agreeTerms: val})}
                  conditionText={Config.i18n('signupAgreeTerms')}
                  checked={this.state.agreeTerms}
                  containerStyle={{marginBottom: 12}}
                />
                <DGCheckbox
                  onChange={val => this.setState({agreePrivacy: val})}
                  conditionText={Config.i18n('signupAgreePrivacy')}
                  checked={this.state.agreePrivacy}
                />
              </View>
            </ScrollView>
            <DGButton
              style={styles.signupButton}
              textStyle={styles.signupButtonText}
              text={Config.i18n('signupButtonText')}
              onPress={this.onSubmit}
            />
          </View>
        </KeyboardAvoidingView>
      )
    }
  }
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Styles.colors.backgroundWhite},
  formWrapper: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20
  },
  inputWrapper: {
    marginTop: 20,
    width: '80%'
  },
  agreements: {
    width: '80%',
    marginBottom: 20
  },
  signupButton: {
    width: '100%',
    borderRadius: 0,
    backgroundColor: Styles.colors.medBlue3,
    height: 50,
    marginVertical: 0
  },
  signupButtonText: {
    fontSize: 14,
    fontWeight: 'normal'
  }
})
