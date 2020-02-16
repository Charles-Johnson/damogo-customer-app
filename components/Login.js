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
} from 'react-native'

import Analytics from 'appcenter-analytics'
import Config from './common/Config'
import Styles from './common/Styles'
import LoadingPopup from './common/LoadingPopup'
import DGText from './common/DGText'
import DGLanguageToggle from './common/DGLanguageToggle'
import ApiConn from './services/ApiConn'
import { StackActions, NavigationActions } from 'react-navigation'
import DGPhoneVerification from './common/DGPhoneVerification'

const { height } = Dimensions.get('window')

export default class Login extends React.Component {
    constructor (props) {
        super(props)

        this.state = {
            toggleRefresh: false,
            requestLoading: false, // Loading spinner.
            modal: false,
            email: "",
        }
    }

    componentDidMount () {
        // sign in => receive user => allow notification => go on
        // sign in => allow notification => receive user and go on
    }

    resetToDrawer = () => {
        const resetAction = StackActions.reset({ // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
        })
        this.props.navigation.dispatch(resetAction)
    };

    onLoginWithPhone = async (sessionReceived) => {
        Analytics.trackEvent("Sign In with Phone")

        this.setState({ requestLoading: true })
        console.log('sessionReceived', sessionReceived)
        try {
            if (sessionReceived !== null && sessionReceived.session_id) { // Assume successful login.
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
                    this.setState({ requestLoading: false, })
                    throw { message: "Could not determine user." }
                }
            } else { // User exists, but the login already exists?
                this.setState({ requestLoading: false }) // Always close this box after doing our work.
                Alert.alert(Config.i18n("alertAlreadyRegisteredTitle"), Config.i18n("alertAlreadyRegisteredText", sessionReceived.message))
            }
        } catch (err) {
            Config.log(1, "Login: onLoginWithPhone: CATCH: err:", err)
            Analytics.trackEvent("ERROR: Sign In with Phone", { Error: JSON.stringify(err) })

            this.setState({ requestLoading: false }) // Always close this box after doing our work.

            Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"))
        }
    }

    continueWithoutLogin = () => {
        Config.log(3, "Login: continueWithoutLogin.")

        ApiConn.getStores([])

        const resetAction = StackActions.reset({ // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'MainDrawer' })],
        })
        this.props.navigation.dispatch(resetAction)
    };

    renderSnsCircle = (inIcon, onPress, ownStyle) => {
        return (
            <TouchableOpacity
                style={styles.snsIconWrapper}
                onPress={() => { onPress() }}>
                <Text style={ownStyle || styles.snsIcon}>{inIcon}</Text>
            </TouchableOpacity>
        )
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
            console.error(e)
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
        //     if (sessionReceived !== null && sessionReceived.session_id) {  // Assume successful login.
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
        this.props.navigation.navigate("EmailLogin")
    }

    showCondition = screen => {
        const key = screen === "PrivacyPolicy" ? "privacyPolicy" : "termsAndConditions"
        this.props.navigation.navigate(screen, { name: Config.i18n(key) })
    };

    renderDisclaimer = () => {
        const onPress = (target) => {
            if (target === "terms") {
                 this.props.navigation.navigate('TermsConditions', { name: Config.i18n("termsAndConditions") })
            }
            if (target === "privacy") {
                 this.props.navigation.navigate('PrivacyPolicy', { name: Config.i18n("privacyPolicy") })
            }
        }
        const disclaimerArray = Config.i18n("phoneLoginAgreement").split('_')
        return (
            <View style={styles.disclaimerWrapper}>
                <Text>
                    {disclaimerArray.map(section => {
                        const [text, target] = section.split('=')
                        return (
                            <DGText
                                key={text}
                                onPress={() => onPress(target)}
                                style={[styles.disclaimerText, target && { textDecorationLine: 'underline' }]}
                            >
                                {text}
                            </DGText>
                        )
                    })
                    }
                </Text>
            </View>
        )
    }

    render () {
        if (this.state.requestLoading) {
            return (<LoadingPopup />)
        } else {
            const keyboardAvoid = (Platform.OS === "ios")

            return (
                <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ width: '100%' }} keyboardShouldPersistTaps='handled' >
                        <KeyboardAvoidingView style={[styles.loginSection, { flex: 1, }]} behavior="padding" enabled={keyboardAvoid}>
                            <DGLanguageToggle
                                textStyle={{ color: Styles.colors.textBlue, borderColor: Styles.colors.textBlue, }}
                                onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }) }}
                            />
                            <DGText style={styles.mainTitle}>{Config.i18n('phoneLoginHeader')}</DGText>
                            <DGText style={[styles.mainTitle, styles.subTitle]}>{Config.i18n('phoneLoginDescription')}</DGText>
                            <DGPhoneVerification
                                onDone={(sessionReceived) => { this.onLoginWithPhone(sessionReceived) }}
                                setLoading={(val) => { this.setState({ requestLoading: val }) }}
                            />
                            <View style={styles.snsWrapper}>
                                <View style={styles.snsTitle}>
                                    <View style={{ height: 1, backgroundColor: Styles.colors.midGrey4, flex: 1 }} />
                                    <Text style={styles.loginWithText}>{Config.i18n("signupWith")}</Text>
                                    <View style={{ height: 1, backgroundColor: Styles.colors.midGrey4, flex: 1 }} />
                                </View>
                                <View style={styles.snsRow}>
                                    {this.renderSnsCircle('\uf0e0', this.loginWithEmail, styles.snsNobrand)}
                                    {/* {this.renderSnsCircle('\uf1a0', this.loginWithGoogle)}
                                    {this.renderSnsCircle('\uf39e', this.loginWithFacebook)} */}
                                </View>
                            </View>
                            {this.renderDisclaimer()}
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
    disclaimerWrapper: {
        width: '80%',
        fontSize: 12,
        marginTop: 25,
        marginBottom: 10,
    },
    disclaimerText: {
        fontSize: 12,
        color: Styles.colors.textGrey,
        lineHeight: 20,
        letterSpacing: 1,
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
    snsTitle: {
        flexDirection: 'row',
        marginTop: 25,
        alignItems: 'center',
        width: '80%'
    }
})
