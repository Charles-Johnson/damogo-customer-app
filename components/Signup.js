import React from 'react';
import {
    StyleSheet,
    Image,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    Switch,
} from 'react-native'

import firebase from 'react-native-firebase';

import Config from './common/Config';
import Styles from './common/Styles';
import LoadingPopup from './common/LoadingPopup';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import DGButton from './common/DGButton';

import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';


export default class Login extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            requestLoading: false,  // Loading spinner.
            fullName: "",
            email: "",
            password: "",
            phone: "",
            confirm: "",
            switcher: false

        }
    }
    sendCode = async () => {
        var verifyPhone = await firebase.auth().verifyPhoneNumber(this.state.phone, 10000)

        // erifyPhoneNumber(phoneNumber, autoVerifyTimeoutOrForceResend?: number | boolean, forceResend?: boolean) returns TODO;
        // returns TODO??
        // TODO phone verification docs not clear
    }

    onSubmit = async () => {
        Config.log(3, "SignUp: onSubmit.");
        this.setState({ requestLoading: true })

        try {
            var userCredential = await firebase.auth().createUserWithEmailAndPassword(this.state.email, this.state.password); // Sign Up with FB
            Config.log(5, "SignUp: onSubmit: userCredential:", userCredential);

            var idTokenResult = await userCredential.user.getIdTokenResult(); // Get the Token from FB 
            Config.log(5, "SignUp: onSubmit: claims:", idTokenResult.claims);
            Config.log(5, "SignUp: onSubmit: token:", idTokenResult.token);

            var statusReceived = await ApiConn.signUp(idTokenResult.token, this.state.fullName, this.state.phone); // Send to DB info about user, (email,pass) with token and full name and phone number
            Config.log(5, "SignUp: onSubmit: statusReceived:", statusReceived);


            if (statusReceived !== null && Config.exists("true", statusReceived)) {  // if the sign up successfull mb no need to check cuz throws an error at FB level b4
                this.setState({ requestLoading: false });  // chage state b4 component unmount

                const resetAction = StackActions.reset({  // Redirect back to login.
                    index: 0,
                    actions: [NavigationActions.navigate({ routeName: 'login' })],
                });
                this.props.navigation.dispatch(resetAction);

            }
            else {
                throw { message: "Could not write to database." };
            }

            this.setState({ requestLoading: false });  // Always close this box after doing our work.
            // TODO change Alert
            // Alert.alert(Config.i18n("alertAlreadyRegisteredTitle"), Config.i18n("alertAlreadyRegisteredText", sessionReceived.message));
            Config.log(5, "SignUp: onSubmit: endofTry:");


        }
        catch (err) {
            // TODO change Alerts
            Config.log(1, "SignUp: onSubmit: CATCH: err:", err);

            this.setState({ requestLoading: false });  // Always close this box after doing our work.

            if (Config.exists('message', err) && (err.message.indexOf('email') !== -1 || err.message.indexOf('user') !== -1)) {
                Alert.alert(Config.i18n("alertBadLoginTitle"), Config.i18n("alertBadLoginText"));
            }
            else {
                Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
            }
        }
    }


    render() {
        if (this.state.requestLoading) {
            return (<LoadingPopup />);
        }
        else {
            return (
                <View>
                    <View>
                        <DGText>Create new account</DGText>
                    </View>
                    <View>
                        <DGTextInput
                            value={this.state.fullName}
                            onChangeText={(val) => this.setState({ fullName: val })}
                            placeholder="Full Name"
                        />
                    </View>
                    <View>
                        <DGTextInput
                            value={this.state.email}
                            onChangeText={(val) => this.setState({ email: val })}
                            placeholder="Email"
                        />
                    </View>
                    <View>
                        <DGTextInput
                            value={this.state.password}
                            onChangeText={(val) => this.setState({ password: val })}
                            placeholder="Password"
                        />
                    </View>
                    <View>
                        <DGTextInput
                            value={this.state.phone}
                            onChangeText={(val) => this.setState({ phone: val })}
                            placeholder="Phone"
                        />
                        <DGButton
                            text={Config.i18n("sendcode")}
                            onPress={() => this.sendCode()}
                        />
                    </View>
                    <View>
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
                    </View>
                    <DGButton
                        text={Config.i18n("signup")}
                        onPress={() => this.onSubmit()}
                    />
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
        // position: 'absolute',
        // top: 0,
        // left: 0,
        // bottom: 0,
        // right: 0,
        alignItems: 'center',
        backgroundColor: Styles.colors.backgroundWhite,
        // backgroundColor: 'blue',
    },
    logoBannerWrapper: {
        // marginTop: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    logoImg: {
        height: 70,
        width: 250,
    },
    boldBlueText: {
        marginTop: 25,
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        color: Styles.colors.textBlue,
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
        // backgroundColor: 'pink',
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
        alignItems: 'center',
    },
    disclaimerText: {
        fontSize: 11,
    },
    disclaimerLine: {
        flexDirection: 'row',
        margin: 5,
    },
    snsWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    snsRow: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: 275,
    },
    snsIconWrapper: {
        borderWidth: 1,
        borderColor: Styles.colors.separatorGrey,
        borderRadius: 50,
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
    footerButton: {
        position: 'absolute',
        bottom: 0,
        height: 50,
        backgroundColor: Styles.colors.lightBlue1,
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    withoutLogin: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        color: Styles.colors.textWhite,
    },
    arrowRight: {
        marginLeft: 20,
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 14,
        color: Styles.colors.textWhite,
    }
});