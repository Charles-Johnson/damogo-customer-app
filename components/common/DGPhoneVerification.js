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

// TODO add picker for country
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
        const { phoneNumVerification, verificationId } = this.state
        if (phoneNumVerification && verificationId) {
            const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, phoneNumVerification);
            firebase.auth().signInWithCredential(credential)
                .then((response) => {
                    console.log('response: ', response);
                    this.props.verifiedPhone(phoneNum)
                })
                .catch((error) => {
                    console.log(error);
                })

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
                            console.log('auto verify on android timed out');
                            break;
                        case firebase.auth.PhoneAuthState.AUTO_VERIFIED: // or 'verified'
                            // auto verified means the code has also been automatically confirmed as correct/received
                            // phoneAuthSnapshot.code will contain the auto verified sms code - no need to ask the user for input.
                            console.log('auto verified on android');
                            console.log(phoneAuthSnapshot);
                            const { code, verificationId } = phoneAuthSnapshot;
                            this.setState({ phoneNumVerification: code, verificationId: verificationId }, () => { this.confirmCode() });
                            // Example usage if handling here and not in optionalCompleteCb:
                            // const { verificationId, code } = phoneAuthSnapshot;
                            // const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, code);

                            // Do something with your new credential, e.g.:
                            // firebase.auth().signInWithCredential(credential);
                            // firebase.auth().currentUser.linkWithCredential(credential);
                            // etc ...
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
                    placeholder={`${Config.i18n("placeholderPhone")} ex. 010-1234-1234`}
                    keyboardType="numeric"
                    icon={'\uf095'}
                    textContentType='telephoneNumber'
                    maxLength={20} />
                <Text style={{ fontSize: 10 }}>Note: For now we only accept Korean phone numbers</Text>
                <DGTextInput
                    // style={styles.textInputs}
                    style={{ flex: 1 }}
                    value={this.state.phoneNumVerification}
                    onChangeText={(val) => this.setState({ phoneNumVerification: val })}
                    onEndEditing={() => this.setState({ phoneNumVerification: this.state.phoneNumVerification.trim() })}
                    iconRight={this.state.verifiedNumber ? "\uf00c" : "\uf13e"}
                    iconRightClick={() => { this.confirmCode() }}
                    iconRightWrapperStyle={this.state.verificationEditable ? styles.iconRightWrapper : styles.iconRightWrapperDisabled}
                    iconRightStyle={styles.iconRight}
                    placeholder={Config.i18n("placeholderPhoneVerification")}
                    editable={this.state.verificationEditable}
                    icon={'\uf084'}
                    maxLength={20}
                    styleWrapper={this.state.verificationEditable ? null : styles.textInputsDisabled} />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    inputWrapper: {
        flex: 1,
        // flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        // backgroundColor: Styles.colors.textInputBackground,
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
});