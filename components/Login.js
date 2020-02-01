import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    // TextInput,
    TouchableOpacity,
    Alert,
    Platform,
    KeyboardAvoidingView,
    ScrollView,
    Linking,
    Dimensions,
} from 'react-native'

const { height } = Dimensions.get('window');
// import { AccessToken, LoginManager } from 'react-native-fbsdk';
// import { GoogleSignin, statusCodes } from 'react-native-google-signin';
import firebase from 'react-native-firebase';

import Analytics from 'appcenter-analytics';
import Config from './common/Config';
import Styles from './common/Styles';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGButton from './common/DGButton';
import DGLanguageToggle from './common/DGLanguageToggle';
import RequestModal from './common/RequestModal';
import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';
import DGPhoneVerification from './common/DGPhoneVerification';


export default class Login extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            toggleRefresh: false,
            requestLoading: false,  // Loading spinner.
            modal: false,
            allowConfirm: false,
            phoneLoginToggle: true,
            email: "",
            pass: ""
        }
    }

    componentDidMount() {
        // sign in => receive user => allow notification => go on
        // sign in => allow notification => receive user and go on 
    }

    resetToDrawer = () => {
        const resetAction = StackActions.reset({  // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
        });
        this.props.navigation.dispatch(resetAction);
    };
    onLoginWithPhone = async (sessionReceived) => {
        Analytics.trackEvent("Sign In with Phone");

        this.setState({ requestLoading: true })
        console.log('sessionReceived', sessionReceived)
        try {

            if (sessionReceived !== null && Config.exists("session_id", sessionReceived)) {  // Assume successful login.
                await Config.setToStorage('sessionToken', sessionReceived.session_id);  // Save the session_id to use later.
                // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                var profileData = await ApiConn.checkinAndGetProfile(); // Update session last active to now() and return profile
                console.log('profileData', profileData)
                if (Config.setAppData(profileData)) {

                    ApiConn.getStores([]);

                    await ApiConn.loadFavorites();  // Load the user favorites.

                    // await ApiConn.loadNews();
                    // this.setState({ requestLoading: false, modal: true });  // resets/goes to mainDrawer thru the modal after clicking save on modal

                    this.resetToDrawer();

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
            Config.log(1, "Login: onLoginWithPhone: CATCH: err:", err);
            Analytics.trackEvent("ERROR: Sign In with Phone", { "Error": JSON.stringify(err) });

            this.setState({ requestLoading: false });  // Always close this box after doing our work.

            // if (Config.exists('message', err) && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) {
            //     Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText"));
            // }
            // else {
            Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
            // }
        }
    }

    onLogin = async () => {
        Config.log(3, "Login: onLogin.");
        Analytics.trackEvent("Sign In with Email");

        const trimmedEmail = this.state.email.trim();
        const trimmedPass = this.state.pass.trim();

        if (trimmedEmail === "" || trimmedPass === "") { Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText")); }
        else {
            this.setState({ requestLoading: true })
            try {
                var userCredential = await firebase.auth().signInWithEmailAndPassword(trimmedEmail, trimmedPass);  // Try to sign in with FB.
                Config.log(5, "Login: onLogin: userCredential:", userCredential);

                var idTokenResult = await userCredential.user.getIdTokenResult();  // Get idTokenResult so we can check claim. Otherwise, idToken is fine.
                Config.log(5, "Login: onLogin: claims:", idTokenResult.claims);

                // Use the API to get the sessionToken!
                var sessionReceived = await ApiConn.loginRequest(idTokenResult.token); // creating session or updating existing one
                Config.log(5, "Login: onLogin: sessionReceived:", sessionReceived);

                if (sessionReceived !== null && Config.exists("session_id", sessionReceived)) {  // Assume successful login.
                    await Config.setToStorage('sessionToken', sessionReceived.session_id);  // Save the session_id to use later.
                    // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                    var profileData = await ApiConn.checkinAndGetProfile(); // Update session last active to now() and return profile

                    if (Config.setAppData(profileData)) {

                        ApiConn.getStores([]);

                        await ApiConn.loadFavorites();  // Load the user favorites.

                        // await ApiConn.loadNews();
                        // this.setState({ requestLoading: false, modal: true });  // resets/goes to mainDrawer thru the modal after clicking save on modal

                        this.resetToDrawer();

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
                Config.log(1, "Login: onLogin: CATCH: err:", err);
                Analytics.trackEvent("ERROR: Sign In with Email", { "Error": JSON.stringify(err) });

                this.setState({ requestLoading: false });  // Always close this box after doing our work.

                if (Config.exists('message', err) && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) {
                    Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText"));
                }
                else {
                    Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
                }
            }
        }
        // this.setState({ requestLoading: false });  // Always close this box after doing our work.  // Causes Promise warning if already navigated away, above.
    };

    createAccount = () => {
        Config.log(3, "Login: createAccount.");
        // const resetAction = StackActions.push({
        //     routeName: 'Signup'
        // });
        // this.props.navigation.dispatch(resetAction);
        this.props.navigation.navigate("Signup")
        // TODO: Go to sign up screens.
    };

    continueWithoutLogin = () => {
        Config.log(3, "Login: continueWithoutLogin.");

        ApiConn.getStores([]);

        const resetAction = StackActions.reset({  // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
        });
        this.props.navigation.dispatch(resetAction);
    };
    emailToDamoGo = () => {
        Linking.openURL('mailto:dev@damogo.co.kr?subject=Log%20in%20problem').catch(err => {
            Analytics.trackEvent("ERROR: emailToDamoGo", { "Error": JSON.stringify(err) });
            Config.log(3, "Catched openURL url: ", err);
        });
    };
    forgotPassword = () => {
        Config.log(3, "Login: forgotPassword.");
        if (this.state.email.trim() === '') {
            Alert.alert(
                Config.i18n('alertEmptyEmail'),
                Config.i18n('alertContactUs'),
                [
                    { text: Config.i18n('contactUs'), onPress: () => { this.emailToDamoGo() } },
                    { text: Config.i18n('alertOk'), onPress: () => { } }
                ],
                { cancelable: true }
            );
        } else {
            let trimmedEmail = this.state.email.trim();
            firebase.auth().sendPasswordResetEmail(trimmedEmail).then(() => {
                Alert.alert(
                    Config.i18n('alertSentEmail'),
                    Config.i18n('alertSentEmailText'),
                    [
                        { text: Config.i18n('contactUs'), onPress: () => { this.emailToDamoGo() } },
                        { text: Config.i18n('alertOk'), onPress: () => { } }
                    ],
                    { cancelable: true }
                )
            }).catch((error) => {
                Analytics.trackEvent("ERROR: forgotPassword ", { "Error": JSON.stringify(error) });
                Alert.alert(
                    Config.i18n('alertErrorEmail'),
                    Config.i18n('alertContactUs'),
                    [
                        { text: Config.i18n('contactUs'), onPress: () => { this.emailToDamoGo() } },
                        { text: Config.i18n('alertOk'), onPress: () => { } }
                    ],
                    { cancelable: true })
            });
        }



    };

    renderSnsCircle = (inIcon, onPress, ownStyle) => {
        return (
            <TouchableOpacity
                style={styles.snsIconWrapper}
                onPress={() => { onPress() }}>
                <Text style={ownStyle || styles.snsIcon}>{inIcon}</Text>
            </TouchableOpacity>
        );
    }
    loginWithFacebook = async () => {
        // console.log("facebook login clicked")
        try {
            // const result = await LoginManager.logInWithReadPermissions(['public_profile', 'email']);
            // console.log("facebook login clicked: result: ", result)
            //     if (result.isCancelled) {
            //         // handle this however suites the flow of your app
            //         throw new Error('User cancelled request');
            //     }

            //     console.log(`Login success with permissions: ${result.grantedPermissions.toString()}`);

            //     // get the access token
            //     const data = await AccessToken.getCurrentAccessToken();

            //     if (!data) {
            //         // handle this however suites the flow of your app
            //         throw new Error('Something went wrong obtaining the users access token');
            //     }

            //     // create a new firebase credential with the token
            //     const credential = firebase.auth.FacebookAuthProvider.credential(data.accessToken);
            //     console.warn('credential', credential)

            //     // login with credential
            //     const firebaseUserCredential = await firebase.auth().signInWithCredential(credential);

            //     console.warn(JSON.stringify(firebaseUserCredential.user.toJSON()))
        } catch (e) {
            console.error(e);
        }
    }
    loginWithGoogle = async (signUpStatus) => {
        // if (!this.state.phoneNumGoogle && signUpStatus) {
        //     this.setState({ phoneModal: true, requestLoading: false });
        //     return;
        // }

        // this.setState({ phoneModal: false, requestLoading: true });
        // try {
        //     await GoogleSignin.hasPlayServices();
        //     await GoogleSignin.configure({
        //         scopes: ['https://www.googleapis.com/auth/drive.readonly'], // what API you want to access on behalf of the user, default is email and profile
        //         webClientId: '970232425845-uf1ksjeapbfqul5s63scbuttlgmpl7d6.apps.googleusercontent.com', // client ID of type WEB for your server (needed to verify user ID and offline access)
        //         forceConsentPrompt: false, // [Android] if you want to show the authorization prompt at each login.
        //     });

        //     const data = await GoogleSignin.signIn();
        //     const credential = firebase.auth.GoogleAuthProvider.credential(data.idToken, data.accessToken)
        //     const firebaseUserCredential = await firebase.auth().signInWithCredential(credential);
        //     var idTokenResult = await firebaseUserCredential.user.getIdTokenResult();  // Get idTokenResult so we can check claim. Otherwise, idToken is fine.

        //     if (signUpStatus && this.state.phoneNumGoogle) {
        //         await ApiConn.signUp(idTokenResult.claims.name, this.state.phoneNumGoogle, idTokenResult.claims.email);
        //     }

        //     var sessionReceived = await ApiConn.loginRequest(idTokenResult.token);
        //     if (sessionReceived !== null && Config.exists("session_id", sessionReceived)) {  // Assume successful login.
        //         await Config.setToStorage('sessionToken', sessionReceived.session_id);  // Save the session_id to use later.
        //         var profileData = await ApiConn.checkinAndGetProfile();
        //         if (Config.setAppData(profileData)) {
        //             ApiConn.getStores([]);
        //             await ApiConn.loadFavorites();  // Load the user favorites.
        //             this.resetToMainDrawer();
        //         }
        //         else {
        //             this.setState({ requestLoading: false, });
        //             throw { message: "Could not determine user." };
        //         }
        //     }
        //     else {  // User exists, but the login already exists?
        //         this.setState({ requestLoading: false });  // Always close this box after doing our work.
        //         Alert.alert(Config.i18n("alertAlreadyRegisteredTitle"), Config.i18n("alertAlreadyRegisteredText", sessionReceived.message));
        //     }
        // } catch (error) {
        //     if (error === '{"status":"ERR_05","message":"Session Error","result":[]}') {
        //         this.loginWithGoogle(true)
        //     }
        //     this.setState({ phoneNumGoogle: '', requestLoading: false })
        //     console.log(error)
        // }
    }
    loginWithEmail = () => {
        this.setState({
            phoneLoginToggle: !this.state.phoneLoginToggle,
            email: ""
        })
    }
    showTerms = () => {
        this.props.navigation.navigate('TermsConditions', { name: Config.i18n("termsAndConditions") });
    };

    showPrivacy = () => {
        this.props.navigation.navigate('PrivacyPolicy', { name: Config.i18n("privacyPolicy") });
    };
    showCondition = screen => {
        const key = screen === "PrivacyPolicy" ? "privacyPolicy" : "termsAndConditions"
        this.props.navigation.navigate(screen, { name: Config.i18n(key) });
    };
    closeModal = () => {
        this.setState({ phoneModal: false })
    };
    renderDisclaimer = () => {
        const disclaimer = Config.i18n("disclaimer") || []
        return (
            <View style={styles.disclaimerWrapper}>
                <Text>
                    {disclaimer.map(claim => {
                        const isString = typeof claim === "string"
                        return isString ?
                            <DGText key={claim} style={styles.disclaimerText}>{claim}</DGText> :
                            <DGText
                                key={claim.text}
                                onPress={() => this.showPrivacy(claim.name)}
                                style={[styles.disclaimerText, { textDecorationLine: 'underline' }]}
                            >
                                {claim.text}
                            </DGText>
                    })}
                </Text>
            </View>
        )
    }

    render() {
        if (this.state.requestLoading) {
            return (<LoadingPopup />);
        }
        else {

            const keyboardAvoid = (Platform.OS === "ios");

            return (
                <View style={[Styles.common.mainContainer, styles.mainContainer,]}>
                    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ width: '100%' }} keyboardShouldPersistTaps='handled' >
                        {/* <RequestModal
                            visible={this.state.modal}
                            onRequestClose={() => { this.setState({ modal: false, }); }}
                            resetToDrawer={this.resetToDrawer}
                        /> */}
                        <KeyboardAvoidingView style={[styles.loginSection, { flex: 1, }]} behavior="padding" enabled={keyboardAvoid}>
                            <DGLanguageToggle
                                textStyle={{ color: Styles.colors.textBlue, borderColor: Styles.colors.textBlue, }}
                                onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }); }}
                            />
                            <DGText style={styles.mainTitle}>{Config.i18n("loginTitle")}</DGText>
                            <DGText style={[styles.mainTitle, styles.subTitle]}>{Config.i18n("loginText")}</DGText>
                            {this.state.phoneLoginToggle ?
                                <DGPhoneVerification
                                    onDone={(sessionReceived) => { this.onLoginWithPhone(sessionReceived) }}
                                    setLoading={(val) => { this.setState({ requestLoading: val }) }}
                                /> :
                                <React.Fragment>
                                    <DGTextInput
                                        style={styles.inputEmail}
                                        placeholder={Config.i18n("placeholderEmail")}
                                        onChangeText={(inStr) => { this.setState({ email: inStr.replace(/\s/g, '') }); }}
                                        value={this.state.email}
                                        icon={'\uf0e0'}
                                        autoCapitalize='none'
                                        textContentType='username'
                                        maxLength={50}
                                    />
                                    <DGTextInput
                                        style={styles.inputPass}
                                        placeholder={Config.i18n("placeholderPassword")}
                                        secureTextEntry={true}  // Obscures the letters (*'s).
                                        onChangeText={(inStr) => { this.setState({ pass: inStr.trim() }); }}
                                        value={this.state.pass}
                                        icon={'\uf13e'}
                                        autoCapitalize='none'
                                        textContentType="password"  // Allows autoentry of password from iOS keychain.
                                        maxLength={36}
                                    />
                                </React.Fragment>
                            }

                            {this.state.phoneLoginToggle ?
                                null :
                                <React.Fragment>
                                    <TouchableOpacity style={styles.forgotWrapper} onPress={this.forgotPassword}>
                                        <Text style={styles.forgotText}>{Config.i18n("forgotPassword")}</Text>
                                    </TouchableOpacity>
                                    <DGButton
                                        style={styles.loginButton}
                                        text={Config.i18n("buttonSignin")}
                                        onPress={this.onLogin}
                                    // onPress={() => { this.props.navigation.navigate('WelcomeBack') }}
                                    />
                                    <DGButton
                                        style={styles.createButton}
                                        textStyle={styles.createButtonText}
                                        text={Config.i18n("buttonCreateAccount")}
                                        onPress={this.createAccount}
                                    />
                                </React.Fragment>}

                            <View style={styles.snsWrapper}>
                                <View style={styles.snsTitle}>
                                    <View style={{ height: 1, backgroundColor: Styles.colors.midGrey4, flex: 1 }} />
                                    <Text style={styles.loginWithText}>{Config.i18n("signupWith")}</Text>
                                    <View style={{ height: 1, backgroundColor: Styles.colors.midGrey4, flex: 1 }} />
                                </View>
                                <View style={styles.snsRow}>
                                    {/* <TouchableOpacity
                                        style={this.state.phoneLoginToggle ? styles.snsIconWrapper : styles.snsIconWrapperEnabled}
                                        onPress={() => {
                                            this.setState({
                                                phoneLoginToggle: !this.state.phoneLoginToggle,
                                                email: ""
                                            })
                                        }}>
                                        <Text style={this.state.phoneLoginToggle ? styles.snsNobrand : styles.snsNobrandEnabled}>{'\uf0e0'}</Text>
                                    </TouchableOpacity> */}
                                    {this.renderSnsCircle('\uf0e0', this.loginWithEmail, styles.snsNobrand)}
                                    {this.renderSnsCircle('\uf1a0', this.loginWithGoogle)}
                                    {this.renderSnsCircle('\uf39e', this.loginWithFacebook)}
                                    {/* {this.renderSnsCircle('\uf16d')} */}
                                    {/* {this.renderSnsCircle('\uf099')} */}
                                </View>
                            </View>
                            {this.renderDisclaimer()}
                            {/* <View style={styles.disclaimerWrapper}>
                                <View><DGText style={styles.disclaimerText}>{Config.i18n("disclaimer1")}</DGText></View>
                                <View style={styles.disclaimerLine}>
                                    <DGText style={styles.disclaimerText}>{Config.i18n("disclaimer2a")}</DGText>
                                    <TouchableOpacity style={styles.blueText} onPress={this.showTerms}>
                                        <DGText style={[styles.disclaimerText, styles.blueText]}> {Config.i18n("termsAndConditions")} </DGText>
                                    </TouchableOpacity>
                                    <DGText style={styles.disclaimerText}>{Config.i18n("disclaimer2b")}</DGText>
                                    <TouchableOpacity style={styles.blueText} onPress={this.showPrivacy}>
                                        <DGText style={[styles.disclaimerText, styles.blueText]}> {Config.i18n("privacyPolicy")} </DGText>
                                    </TouchableOpacity>
                                    <DGText style={styles.disclaimerText}>{Config.i18n("disclaimer2c")}</DGText>
                                </View>
                            </View> */}
                        </KeyboardAvoidingView>
                    </ScrollView >
                    <TouchableOpacity
                        style={styles.footerButton}
                        onPress={this.continueWithoutLogin}
                    >
                        <Text style={styles.withoutLogin}>{Config.i18n("viewWithoutLogin")}</Text>
                    </TouchableOpacity>
                </View >
            )
        }
    }
}

const styles = StyleSheet.create({
    mainContainer: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'blue',
    },
    mainTitle: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        width: '80%',
        fontSize: height / 30,
        lineHeight: height / 20,
        fontWeight: 'bold',
    },
    subTitle: {
        fontWeight: 'normal',
        fontSize: 15,
        color: Styles.colors.textGrey,
        paddingBottom: height / 20,
    },
    logoImg: {
        height: 70,
        width: 250,
    },
    loginWithText: {
        fontSize: 13,
        lineHeight: 16,
        marginHorizontal: 15,
        color: '#707070',
    },
    loginSection: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputEmail: {
        width: 275,
    },
    inputPass: {
        width: 275,
    },
    forgotWrapper: {
        width: 300,
    },
    forgotText: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 12,
        color: Styles.colors.textBlue,
        alignSelf: 'flex-end',
    },
    loginButton: {
        marginTop: 15,
        marginBottom: 10,
        width: 275,
    },
    loginButtonDisabled: {
        marginTop: 15,
        marginBottom: 10,
        width: 275,
        backgroundColor: Styles.colors.disabledGrey
    },
    createButton: {
        marginTop: 30,
        marginBottom: 10,
        width: 200,
        backgroundColor: Styles.colors.backgroundWhite,
        borderWidth: 1, borderColor: Styles.colors.textBlue,
    },
    createButtonText: {
        fontFamily: Styles.fonts.mainFontRegular,
        color: Styles.colors.textBlue,
    },
    blueText: {
        color: Styles.colors.textBlue,
    },
    disclaimerWrapper: {
        width: '80%',
        fontSize: 12,
        marginTop: 20,
        marginBottom: 10,
    },
    disclaimerText: {
        fontSize: 12,
        color: Styles.colors.textGrey,
        lineHeight: 20,
        letterSpacing: 1,
    },
    disclaimerLine: {
        flexDirection: 'row',
        marginTop: 5
        // margin: 5,
    },
    snsWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    snsRow: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    snsIconWrapper: {
        borderWidth: 1,
        borderColor: Styles.colors.separatorGrey,
        borderRadius: 50,
        marginHorizontal: 10,
        padding: 15,
        width: 55,
        justifyContent: 'center',
        alignItems: 'center',
    },
    snsIconWrapperEnabled: {
        borderWidth: 1,
        borderColor: Styles.colors.separatorGrey,
        borderRadius: 50,
        padding: 15,
        width: 55,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.textBlue
    },
    snsIcon: {
        fontFamily: Styles.fonts.awesomeBrands,
        fontSize: 20,
        color: Styles.colors.textBlue,
    },
    snsNobrand: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 20,
        color: Styles.colors.textBlue,
    },
    snsNobrandEnabled: {
        fontFamily: Styles.fonts.awesomeRegular,
        fontSize: 20,
        color: Styles.colors.textWhite,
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
        alignItems: 'center',
    },
    withoutLogin: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        color: Styles.colors.midGrey5,
    },
    arrowRight: {
        marginLeft: 20,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 14,
        color: Styles.colors.textWhite,
    },
    snsTitle: {
        flexDirection: 'row',
        marginTop: 25,
        alignItems: 'center',
        width: '80%'
    }
});
