import React from 'react';
import {
    View,
    TouchableOpacity,
    Text,
    TextInput,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';
import DGTextInput from './DGTextInput';
import firebase from 'react-native-firebase';
import { countryCode } from './CountryCode';
import DGButton from './DGButton';

// class to handle phone verification
// requires
// function to change the state of the parent to true once verified
// class will have firebase auth with phone for phone verification
// resend code
// Verify code
// it will call function to set state to true
// otherwise it will internally be checking anything else
// 
// Need to send to parent
// phoneNum for signup
// 

// TODO: add picker for country
// with countryCode.{values}
export default class DGPhoneVerification extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            phoneNum: "", // Number input
            verificationEditable: false, // disabled/enabled confirm input
            phoneNumVerification: "", // verification code
            verificationId: '', // verification id for verification
            verifiedNumber: false, // display that phone was verified
        };
    }
    validatePhone = (phone, countryCode) => {
        let trimmedPhone = phone.trim().replace(/\D/g, "");
        if (trimmedPhone.startsWith('010') || trimmedPhone.startsWith('10')) {
            return (`${countryCode}${trimmedPhone.replace(/^0/, '')}`);
        } else {
            // alert Please make sure you wrote your phone number correctly 
            // Ex. 010-1234-1234
        }
    }

    confirmCode = () => {
        this.props.setLoading(true)
        const { phoneNumVerification, verificationId } = this.state
        if (phoneNumVerification && verificationId) {
            const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, phoneNumVerification);
            // console.log('credential: ', credential)
            if (credential) {
                firebase.auth().signInWithCredential(credential)
                    .then((response) => {
                        // console.log("response.token: ", response.token)
                        // console.log("response..user.getIdTokenResult(): ", response.user.getIdTokenResult())
                        ApiConn.loginRequest(idTokenResult.token)
                            .then((sessionReceived) => {
                                Config.log(5, "Login: onLogin: sessionReceived:", sessionReceived);
                                this.props.onDone(sessionReceived)
                            })
                    })
                    .catch((error) => {
                        Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
                        // console.error(error);
                    })
            }
            else {
                // TODO: wrong phoneNumVerification
            }

        }
        // firebase.auth().currentUser.linkWithCredential(credential);
    };

    sendOTP = () => {
        const { phoneNum } = this.state;
        let sendPhoneNum = this.validatePhone(phoneNum, countryCode.korea)
        console.log('sendPhoneNum: ', sendPhoneNum)
        if (sendPhoneNum) {
            firebase.auth()
                .verifyPhoneNumber(sendPhoneNum)
                .on('state_changed', (phoneAuthSnapshot) => {
                    console.log('state_changed: ', phoneAuthSnapshot)
                    switch (phoneAuthSnapshot.state) {
                        // ------------------------
                        //  IOS AND ANDROID EVENTS
                        // ------------------------
                        case firebase.auth.PhoneAuthState.CODE_SENT: // or 'sent'
                            this.setState({ verificationEditable: true, verificationId: phoneAuthSnapshot.verificationId });
                            console.log('code sent: ', phoneAuthSnapshot);
                            break;
                        case firebase.auth.PhoneAuthState.ERROR: // or 'error'
                            console.log('verification error: ', phoneAuthSnapshot);
                            break;
                        // ---------------------
                        // ANDROID ONLY EVENTS
                        // ---------------------
                        case firebase.auth.PhoneAuthState.AUTO_VERIFY_TIMEOUT: // or 'timeout'
                            break;
                        case firebase.auth.PhoneAuthState.AUTO_VERIFIED: // or 'verified'
                            console.log('auto verified on android');
                            console.log(phoneAuthSnapshot);
                            const { code, verificationId } = phoneAuthSnapshot;
                            this.setState({ phoneNumVerification: code, verificationId: verificationId }, () => { this.confirmCode() });
                            break;
                    }
                });
        }
    };


    render() {
        return (
            <View style={styles.inputWrapper}>
                <DGTextInput
                    style={{ flex: 1 }}
                    value={this.state.phoneNum}
                    onChangeText={(val) => this.setState({ phoneNum: val })}
                    onEndEditing={() => this.setState({ phoneNum: this.state.phoneNum.trim() })}
                    iconRight={"\uf1d8"}
                    iconRightClick={() => { this.sendOTP() }}
                    iconRightWrapperStyle={styles.iconRightWrapper}
                    iconRightStyle={styles.iconRight}
                    placeholder={`${Config.i18n("placeholderPhone")}010-1234-1234`}
                    keyboardType="numeric"
                    icon={'\uf095'}
                    textContentType='telephoneNumber'
                    maxLength={20} />
                <Text style={{ fontSize: 10, alignSelf: 'center' }}>Note: For now we only accept Korean phone numbers</Text>
                <DGTextInput
                    // style={styles.textInputs}
                    style={{ flex: 1 }}
                    value={this.state.phoneNumVerification}
                    onChangeText={(val) => this.setState({ phoneNumVerification: val })}
                    onEndEditing={() => this.setState({ phoneNumVerification: this.state.phoneNumVerification.trim() })}
                    placeholder={Config.i18n("placeholderPhoneVerification")}
                    editable={this.state.verificationEditable}
                    icon={'\uf084'}
                    maxLength={20}
                    styleWrapper={this.state.verificationEditable ? null : styles.textInputsDisabled} />
                <DGButton
                    style={this.state.phoneNumVerification !== '' ? styles.loginButton : styles.loginButtonDisabled}
                    text={Config.i18n("buttonConfirm")}
                    onPress={this.state.phoneNumVerification !== '' ? this.onLogin : null}
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    inputWrapper: {
        // flex: 1,
        width: 275,
        // flexDirection: 'row',
        // alignItems: 'center',
        // justifyContent: 'center',
        // backgroundColor: 'red',
        // borderRadius: 5,
        // borderWidth: 1,
        // borderColor: Styles.colors.textInputBorder,
        // margin: 3,
    },
    iconRightWrapper: {
        backgroundColor: Styles.colors.backgroundBlue,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: 60,
        textAlign: 'center',
        flexDirection: 'row'
    },
    iconRightWrapperDisabled: {
        backgroundColor: Styles.colors.lightBlue1,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: 60,
        textAlign: 'center',
        flexDirection: 'row'
    },
    iconRight: {
        color: Styles.colors.textWhite
    },
    iconWrapper: {
        width: 35,
        paddingLeft: 10,
    },
    icon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textBlue,
    },
    textInput: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 18,
        width: '100%',
        padding: 7,
    },
    textInputsDisabled: {
        backgroundColor: Styles.colors.midGrey1,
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
});