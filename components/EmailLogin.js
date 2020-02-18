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
    Image,
    Dimensions,
    Linking,
} from 'react-native'

import firebase from 'react-native-firebase'
import Analytics from 'appcenter-analytics'
import Config from './common/Config'
import Styles from './common/Styles'
import LoadingPopup from './common/LoadingPopup'
import DGText from './common/DGText'
import DGTextInput from './common/DGTextInput'
import DGButton from './common/DGButton'
import DGLanguageToggle from './common/DGLanguageToggle'
import ApiConn from './services/ApiConn'

import { StackActions, NavigationActions } from 'react-navigation'

const { height } = Dimensions.get('window')

export default class EmailLogin extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            toggleRefresh: false,
            requestLoading: false, // Loading spinner.
            modal: false,
            email: "",
            hidePassword: true,
            pass: ""
        }
    }

    componentDidMount() {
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

    onLogin = async () => {
        Config.log(3, "Login: onLogin.")
        Analytics.trackEvent("Sign In with Email")

        const trimmedEmail = this.state.email.trim()
        const trimmedPass = this.state.pass.trim()

        if (trimmedEmail === "" || trimmedPass === "") { Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText")) } else {
            this.setState({ requestLoading: true })
            try {
                var userCredential = await firebase.auth().signInWithEmailAndPassword(trimmedEmail, trimmedPass) // Try to sign in with FB.
                Config.log(5, "Login: onLogin: userCredential:", userCredential)

                var idTokenResult = await userCredential.user.getIdTokenResult() // Get idTokenResult so we can check claim. Otherwise, idToken is fine.
                Config.log(5, "Login: onLogin: claims:", idTokenResult.claims)

                // Use the API to get the sessionToken!
                var sessionReceived = await ApiConn.loginRequest(idTokenResult.token) // creating session or updating existing one
                Config.log(5, "Login: onLogin: sessionReceived:", sessionReceived)

                if (sessionReceived !== null && sessionReceived.session_id) { // Assume successful login.
                    await Config.setToStorage('sessionToken', sessionReceived.session_id) // Save the session_id to use later.
                    // Config.setToStorage('alreadyLaunched', 'ok');  // Save that the app has already been launched and logged in. (This means it's the same as sessionToken having a value. Don't need it.)

                    var profileData = await ApiConn.checkinAndGetProfile() // Update session last active to now() and return profile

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
                Config.log(1, "Login: onLogin: CATCH: err:", err)
                Analytics.trackEvent("ERROR: Sign In with Email", { Error: JSON.stringify(err) })

                this.setState({ requestLoading: false }) // Always close this box after doing our work.

                if (err.message && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) {
                    Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText"))
                } else {
                    Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"))
                }
            }
        }
        // this.setState({ requestLoading: false });  // Always close this box after doing our work.  // Causes Promise warning if already navigated away, above.
    };

    forgotPassword = () => {
        Config.log(3, "Login: forgotPassword.")
        if (this.state.email.trim() === '') {
            Alert.alert(
                Config.i18n('alertEmptyEmail'),
                Config.i18n('alertContactUs'),
                [
                    { text: Config.i18n('contactUs'), onPress: () => { this.emailToDamoGo() } },
                    { text: Config.i18n('alertOk'), onPress: () => { } }
                ],
                { cancelable: true }
            )
        } else {
            const trimmedEmail = this.state.email.trim()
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
                Analytics.trackEvent("ERROR: forgotPassword ", { Error: JSON.stringify(error) })
                Alert.alert(
                    Config.i18n('alertErrorEmail'),
                    Config.i18n('alertContactUs'),
                    [
                        { text: Config.i18n('contactUs'), onPress: () => { this.emailToDamoGo() } },
                        { text: Config.i18n('alertOk'), onPress: () => { } }
                    ],
                    { cancelable: true })
            })
        }
    };

    emailToDamoGo = () => {
        Linking.openURL('mailto:dev@damogo.co.kr?subject=Log%20in%20problem').catch(err => {
            Analytics.trackEvent("ERROR: emailToDamoGo", { Error: JSON.stringify(err) })
            Config.log(3, "Catched openURL url: ", err)
        })
    };

    createAccount = () => {
        Config.log(3, "Login: createAccount.")
        // const resetAction = StackActions.push({
        //     routeName: 'Signup'
        // });
        // this.props.navigation.dispatch(resetAction);
        this.props.navigation.navigate("Signup")
        // TODO: Go to sign up screens.
    };

    togglePassword = () => this.setState(prev => ({ hidePassword: !prev.hidePassword }))

    render() {
        const submitDisabled = !this.state.email || !this.state.pass
        if (this.state.requestLoading) {
            return (<LoadingPopup />)
        } else {
            const keyboardAvoid = (Platform.OS === "ios")

            return (
                <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                    <ScrollView contentContainerStyle={{ flexGrow: 1 }} style={{ width: '100%' }} keyboardShouldPersistTaps='handled' >
                        <View style={styles.header}>
                            <TouchableOpacity onPress={() => this.props.navigation.goBack()}>
                                <DGText style={styles.headerText}>{'\uf053'}</DGText>
                            </TouchableOpacity>
                        </View>
                        <DGLanguageToggle
                            textStyle={{ color: Styles.colors.textBlue, borderColor: Styles.colors.textBlue, }}
                            onToggle={() => { this.setState({ toggleRefresh: !this.state.toggleRefresh, }) }}
                        />
                        <KeyboardAvoidingView style={[styles.loginSection, { flex: 1, justifyContent: 'space-between' }]} behavior="padding" enabled={keyboardAvoid}>
                            <View style={{ width: '100%', alignItems: 'center', marginTop: 50 }}>
                                <DGText style={styles.mainTitle}>{Config.i18n('emailLoginHeader')}</DGText>
                                <DGText style={[styles.mainTitle, styles.subTitle]}>{Config.i18n('emailLoginDescription')}</DGText>
                                <Text style={styles.label}>{Config.i18n("emailLoginEmail")}</Text>
                                <DGTextInput
                                    styleWrapper={styles.inputWrapper}
                                    style={[styles.input, { marginBottom: 30 }]}
                                    placeholder={Config.i18n("placeholderEmail")}
                                    onChangeText={(inStr) => { this.setState({ email: inStr.replace(/\s/g, '') }) }}
                                    value={this.state.email}
                                    autoCapitalize='none'
                                    textContentType='username'
                                    maxLength={50}
                                />
                                <Text style={styles.label}>{Config.i18n("emailLoginPassword")}</Text>
                                <View style={styles.input}>
                                    <DGTextInput
                                        styleWrapper={styles.inputWrapper}
                                        placeholder={Config.i18n("emailLoginPasswordPlaceholder")}
                                        secureTextEntry={this.state.hidePassword} // Obscures the letters (*'s).
                                        onChangeText={(inStr) => { this.setState({ pass: inStr.trim() }) }}
                                        value={this.state.pass}
                                        // iconRight={'\uf13e'}
                                        autoCapitalize='none'
                                        textContentType="password" // Allows autoentry of password from iOS keychain.
                                        maxLength={36}
                                    />
                                    <TouchableOpacity onPress={this.togglePassword} style={styles.togglePassword}>
                                        <Image source={Config.images.passworToggle} />
                                    </TouchableOpacity>
                                </View>
                                <TouchableOpacity style={styles.forgotWrapper} onPress={this.forgotPassword}>
                                    <Text style={styles.forgotText}>{Config.i18n("forgotPassword")}</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={{ marginBottom: 50, width: '100%', alignItems: 'center' }}>
                                <DGButton
                                    style={[styles.loginButton, submitDisabled && { opacity: 0.5 }]}
                                    textStyle={styles.buttonText}
                                    text={Config.i18n("buttonSignin")}
                                    onPress={this.onLogin}
                                    disabled={submitDisabled}
                                />
                                <DGButton
                                    style={styles.createButton}
                                    textStyle={[styles.createButtonText, styles.buttonText]}
                                    text={Config.i18n("buttonCreateAccount")}
                                    onPress={this.createAccount}
                                />
                            </View>
                        </KeyboardAvoidingView>
                    </ScrollView >
                </View >
            )
        }
    }
}

const styles = StyleSheet.create({
    mainContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundWhite,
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
    header: {
        justifyContent: 'center',
        margin: 20,
        marginBottom: 0,
    },
    headerText: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 25,
        color: Styles.colors.medBlue3,
        alignSelf: 'flex-start',
    },
    loginSection: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputWrapper: {
        borderWidth: 0,
        borderRadius: 0,
        margin: 0,
    },
    togglePassword: {
        position: 'absolute',
        right: 10,
        bottom: 5
    },
    label: {
        textAlign: 'left',
        width: '80%',
        fontSize: 12,
        lineHeight: 15,
        fontWeight: 'bold',
        marginVertical: 5
    },
    input: {
        width: '80%',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderColor: Styles.colors.medBlue3,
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
        backgroundColor: Styles.colors.medBlue3,
        width: '80%',
    },
    createButton: {
        width: '80%',
        marginTop: 10,
        marginBottom: 10,
        backgroundColor: Styles.colors.backgroundWhite,
        borderWidth: 1,
        borderColor: Styles.colors.textBlue,
    },
    buttonText: {
        fontWeight: 'normal',
        fontSize: 12,
    },
    createButtonText: {
        fontFamily: Styles.fonts.mainFontRegular,
        color: Styles.colors.textBlue,
    },
})
