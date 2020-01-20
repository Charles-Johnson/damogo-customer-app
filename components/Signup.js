import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    Alert,
    Switch,
    KeyboardAvoidingView,
    ScrollView,
    Platform

} from 'react-native'

import firebase from 'react-native-firebase';
import Analytics from 'appcenter-analytics';

import Config from './common/Config';
import Styles from './common/Styles';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGButton from './common/DGButton';
// import DGPhoneVerification from './common/DGPhoneVerification';

import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';


export default class Login extends React.Component {

    state = {
        requestLoading: false,  // Loading spinner.
        fullName: "",
        phoneNum: "",
        email: "",
        password: "",
        confirm: "",
        agreeTerms: false,
        agreePrivacy: false,
        // switcher: false,
    }

    // sendCode = async () => {
    //     var verifyPhone = await firebase.auth().verifyPhoneNumber(this.state.phone, 10000)

    //     // erifyPhoneNumber(phoneNumber, autoVerifyTimeoutOrForceResend?: number | boolean, forceResend?: boolean) returns TODO:;
    //     // returns TODO:??
    //     // TODO: phone verification docs not clear
    // }
    resetToCarousel = () => {
        const resetAction = StackActions.reset({  // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'Carousel' })],
        });
        this.props.navigation.dispatch(resetAction);
    };
    onSubmit = async () => {
        Config.log(3, "SignUp: onSubmit.");
        this.setState({ requestLoading: true });
        var idTokenResult;
        try {

            if (this.state.fullName === "") throw { title: Config.i18n("signupCheckFullNameTitle"), text: Config.i18n("placeholderFullName") + " " + Config.i18n("signupCheckText") }

            if (this.state.phoneNum === "") throw { title: Config.i18n("signupCheckPhoneTitle"), text: Config.i18n("placeholderPhone") + " " + Config.i18n("signupCheckText") }

            if (this.state.email === "") throw { title: Config.i18n("signupCheckEmailTitle"), text: Config.i18n("placeholderEmail") + " " + Config.i18n("signupCheckText") }

            if (this.state.password === "") throw { title: Config.i18n("signupCheckPasswordTitle"), text: Config.i18n("placeholderPassword") + " " + Config.i18n("signupCheckText") }

            if (this.state.password.length < 8) throw { title: Config.i18n("signupCheckPasswordTitle"), text: Config.i18n("signupPasswordLength") }

            if (this.state.password !== this.state.confirm) {
                throw { title: Config.i18n("signupCheckPasswordTitle"), text: Config.i18n("signupPasswordMismatch") };
            }
            if ((this.state.password === this.state.confirm) && this.state.password.length < 8) {
                throw { title: Config.i18n("signupCheckTitle") + " " + Config.i18n("placeholderPassword"), text: Config.i18n("signupPasswordLess") };
            }
            if (this.state.agreeTerms === false || this.state.agreePrivacy === false) {
                throw { title: Config.i18n("signupCheckAgreementsTitle"), text: Config.i18n("signupMustAgree") };
            }

            try {
                var userCredential = await firebase.auth().createUserWithEmailAndPassword(this.state.email, this.state.password); // Sign Up with FB
                // Config.log(5, "SignUp: onSubmit: userCredential:", userCredential);

                idTokenResult = await userCredential.user.getIdTokenResult(); // Get the Token from FB 
                // Config.log(5, "SignUp: onSubmit: claims:", idTokenResult.claims);
                // Config.log(5, "SignUp: onSubmit: token:", idTokenResult.token);
            }
            catch (err) {
                Config.log(1, "SignUp: onSubmit: firebase: ERROR:", err);
                Analytics.trackEvent("ERROR: Sign Up with Email FireBase", { "Error": JSON.stringify(err) });

                if (Config.exists('message', err) && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) {
                    // TODO add message for already existing emails in the system
                    throw ({ title: Config.i18n("alertBadLoginTitle"), text: Config.i18n("alertBadLoginText") });
                }
                else {
                    throw ({ title: Config.i18n("alertLoginErrorTitle"), text: Config.i18n("alertLoginErrorText") });
                }
            }

            try {
                var statusReceived = await ApiConn.signUp(this.state.fullName, this.state.phoneNum, this.state.email, idTokenResult.token); // Send to DB info about user, (email,pass) with token and full name and phone number
                Config.log(5, "SignUp: onSubmit: statusReceived:", statusReceived);
                Analytics.trackEvent("Signed Up with e-mail", { "email": this.state.email });
                var sessionReceived = await ApiConn.loginRequest(idTokenResult.token); // creating session or updating existing one
                Config.log(5, "SignUp: onSubmit: sessionReceived:", sessionReceived);
                if (sessionReceived !== null && Config.exists("session_id", sessionReceived)) {  // Assume successful login.
                    await Config.setToStorage('sessionToken', sessionReceived.session_id);  // Save the session_id to use later.
                    // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                    var profileData = await ApiConn.checkinAndGetProfile(); // Update session last active to now() and return profile

                    if (Config.setAppData(profileData)) {

                        ApiConn.getStores([]);

                        await ApiConn.loadFavorites();  // Load the user favorites.

                        // await ApiConn.loadNews();
                        // this.setState({ requestLoading: false, modal: true });  // resets/goes to mainDrawer thru the modal after clicking save on modal

                        this.resetToCarousel();

                        // return;  // Not needed after moving the setState to deactivates the spinner into the code blocks.
                    }
                    else {
                        this.setState({ requestLoading: false, });
                        throw { message: "Could not determine user." };
                    }
                }
                else {  // User exists, but the login already exists?
                    this.setState({ requestLoading: false });  // Always close this box after doing our work.
                    Alert.alert(Config.i18n("alertAlreadyRegisteredTitle"), Config.i18n("alertAlreadyRegisteredText", sessionReceived.message));
                }
            }
            catch (err) {
                // TODO: change Alerts
                Config.log(1, "SignUp: onSubmit: CATCH: err:", err);
                this.setState({ requestLoading: false });  // chage state b4 component unmount
                Analytics.trackEvent("ERROR: Sign Up with Email DataBase", { "Error": JSON.stringify(err) });

                await firebase.auth().currentUser.delete(); // Delete from FB (rolling back)

                throw ({ title: Config.i18n("signupFailureTitle"), text: Config.i18n("signupFailureText") });
            }
        }
        catch (err) {
            Analytics.trackEvent("ERROR: Sign Up with Email General", { "Error": JSON.stringify(err) });
            this.setState({ requestLoading: false });
            Alert.alert(err.title, err.text);
        }
    }


    render() {
        const keyboardAvoid = (Platform.OS === "ios") ? true : false;
        if (this.state.requestLoading) {
            return (<LoadingPopup />);
        }
        else {
            return (
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps='handled'
                    showsVerticalScrollIndicator={false}>
                    <KeyboardAvoidingView
                        style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }}
                        behavior="padding"
                        enabled={keyboardAvoid}>
                        <TouchableOpacity style={styles.header} onPress={() => this.props.navigation.goBack()}>
                            <DGText style={styles.headerText}>{'\uf053'}</DGText>
                        </TouchableOpacity>

                        <View style={styles.formWrapper}>
                            <View style={styles.createWrapper}>
                                <DGText style={styles.createText}>{Config.i18n("signupCreateTitle")}</DGText>
                            </View>
                            <View style={styles.inputWrapper}>
                                <DGTextInput
                                    style={styles.textInputs}
                                    value={this.state.fullName}
                                    onChangeText={(val) => this.setState({ fullName: val })}
                                    onEndEditing={() => this.setState({ fullName: this.state.fullName.trim() })}
                                    placeholder={Config.i18n("placeholderFullName")}
                                    icon={'\uf007'}
                                    autoCapitalize='words'
                                    textContentType='name'
                                    maxLength={45}
                                />
                                {/* <DGPhoneVerification
                                    verifiedPhone={(val) => { this.setState({ phoneNum: val }) }}
                                /> */}
                                <DGTextInput
                                    style={styles.textInputs}
                                    value={this.state.phoneNum}
                                    onChangeText={(val) => this.setState({ phoneNum: val })}
                                    onEndEditing={() => this.setState({ phoneNum: this.state.phoneNum.trim() })}
                                    placeholder={`${Config.i18n("placeholderPhone")}010-1234-1234`}
                                    keyboardType="numeric"
                                    icon={'\uf095'}
                                    textContentType='telephoneNumber'
                                    maxLength={20}
                                />
                                <DGTextInput
                                    style={styles.textInputs}
                                    value={this.state.email}
                                    onChangeText={(inStr) => { this.setState({ email: inStr.replace(/\s/g, '') }); }}  // Some phones add spaces after period without key events.
                                    // onChangeText={(val) => this.setState({ email: val.trim() })}
                                    onEndEditing={() => this.setState({ email: this.state.email.trim() })}
                                    placeholder={Config.i18n("placeholderEmail")}
                                    icon={'\uf0e0'}
                                    autoCapitalize='none'
                                    textContentType='username'
                                    maxLength={100}
                                />
                                <DGTextInput
                                    style={styles.textInputs}
                                    value={this.state.password}
                                    onChangeText={(val) => this.setState({ password: val })}
                                    onEndEditing={() => this.setState({ password: this.state.password.trim() })}
                                    placeholder={Config.i18n("placeholderPassword")}
                                    secureTextEntry={true}  // Obscures the letters (*'s).
                                    icon={'\uf13e'}
                                    autoCapitalize='none'
                                    textContentType="password"  // Allows autoentry of password from iOS keychain.
                                    maxLength={36}
                                />
                                <DGTextInput
                                    style={styles.textInputs}
                                    value={this.state.confirm}
                                    onChangeText={(val) => this.setState({ confirm: val })}
                                    onEndEditing={() => this.setState({ confirm: this.state.confirm.trim() })}
                                    secureTextEntry={true}  // Obscures the letters (*'s).
                                    placeholder={Config.i18n("placeholderConfirm")}
                                    icon={'\uf13e'}
                                    autoCapitalize='none'
                                    textContentType="password"  // Allows autoentry of password from iOS keychain.
                                    maxLength={36}
                                />
                                <DGText style={styles.passwordHint}>{Config.i18n("passwordHint")}</DGText>
                                {/* <DGButton
                            text={Config.i18n("sendcode")}
                            onPress={() => this.sendCode()}
                        /> */}
                            </View>
                            {/* <View>
                        <DGTextInput
                            value={this.state.confirm}
                            onChangeText={(val) => this.setState({ confirm: val })}
                        />
                    </View>
                    <View style={{ flexDirection: "row" }}>
                        <Switch
                            value={this.state.switcher}
                            onValueChange={(val) => { this.setState({ switcher: val }) }}
                        />
                        <DGText>I also own a Business that I want to manageon this account</DGText>
                    </View> */}
                            <View style={styles.agreements}>
                                <View style={styles.settingsRowWrapper}>
                                    <View style={styles.settingsTextWrapper}>
                                        <DGText style={styles.settingsText}>{Config.i18n("signupAgreeTerms")}</DGText>
                                    </View>
                                    <View style={styles.settingsSwitchWrapper}>
                                        <Switch
                                            onValueChange={(val) => { this.setState({ agreeTerms: val }); }}
                                            // thumbColor={Styles.colors.darkBlue1}
                                            style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], }}
                                            value={this.state.agreeTerms}
                                        />
                                    </View>
                                </View>
                                <View style={styles.settingsRowWrapper}>
                                    <View style={styles.settingsTextWrapper}>
                                        <DGText style={styles.settingsText}>{Config.i18n("signupAgreePrivacy")}</DGText>
                                    </View>
                                    <View style={styles.settingsSwitchWrapper}>
                                        <Switch
                                            onValueChange={(val) => { this.setState({ agreePrivacy: val }); }}
                                            // thumbColor={Styles.colors.buttonBackground}
                                            style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], }}
                                            value={this.state.agreePrivacy}
                                        />
                                    </View>
                                </View>
                            </View>
                            <DGButton
                                style={styles.signupButton}
                                text={Config.i18n("signup")}
                                onPress={() => this.onSubmit()}
                            />
                        </View>
                    </KeyboardAvoidingView >
                </ScrollView >
            )
        }
    }
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'blue',
    },
    header: {
        height: 50,
        width: 50,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        // backgroundColor: 'yellow',
    },
    headerText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 25,
        color: Styles.colors.darkBlue2,
        alignSelf: 'flex-start',
    },
    formWrapper: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    createWrapper: {
        // marginTop: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    createText: {
        fontFamily: Styles.fonts.mainFontBold,
        color: Styles.colors.textBlue,
    },
    inputWrapper: {
        paddingHorizontal: 20,
        marginTop: 20,
        width: '100%',
    },
    textInputs: {
        flex: 1,
        // backgroundColor: 'yellow',
    },
    textInputsDisabled: {
        flex: 1,
        backgroundColor: Styles.colors.midGrey1,
    },
    passwordHint: {
        fontSize: 10,
        color: Styles.colors.textBlue,
        textAlign: 'right',
        marginRight: 20,
    },
    agreements: {
        marginTop: 10,
    },
    settingsRowWrapper: {
        flexDirection: 'row',
        marginTop: 10,
    },
    settingsTextWrapper: {
        width: 200,
    },
    settingsText: {
        fontSize: 14,
    },
    signupButton: {
        marginTop: 40,
    },
});