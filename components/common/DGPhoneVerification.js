import React from 'react';
import {
    View,
    TouchableOpacity,
    Text,
    TextInput,
    StyleSheet,
    Picker,
    Modal,
    TouchableWithoutFeedback,
    FlatList,
    ScrollView,
    Alert,
    StatusBar
} from 'react-native';

// import Config from './Config';
import Analytics from 'appcenter-analytics';
import Styles from './Styles';
import Config from './Config';
import DGTextInput from './DGTextInput';
import DGText from './DGText';
import firebase from 'react-native-firebase';
import { countryCode } from './CountryCode';
import DGButton from './DGButton';
import { thisTypeAnnotation } from '@babel/types';
import ApiConn from '../services/ApiConn';
import Timer from './Timer';
const disabledStyle = {
    borderColor: Styles.colors.midGrey4,
    color: Styles.colors.midGrey4
}

export default class DGPhoneVerification extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            phoneNum: "", // Number input
            timerActive: null, // null = otp is not sent yet
            verificationEditable: false, // disabled/enabled confirm input
            phoneNumVerification: "", // verification code
            verificationId: '', // verification id for verification
            verifiedNumber: false, // display that phone was verified
            cc: countryCode["Korea, Republic of South Korea"]["dial_code"],
            pickerVisible: false,
            loading: false
        };
    }
    componentDidMount = () => {
        this.allCountries = Object.keys(countryCode)
        this.filteredCountries = Object.keys(countryCode)
    }
    validatePhone = (phone) => {
        let trimmedPhone = phone.trim().replace(/\D/g, "");
        if (trimmedPhone.startsWith('010') || trimmedPhone.startsWith('10')) {
            return (`${this.state.cc}${trimmedPhone.replace(/^0/, '')}`);
        } else {
            return (`${this.state.cc}${trimmedPhone}`);
        }
    }

    confirmCode = () => {
        this.props.setLoading(true)
        const { phoneNumVerification, verificationId } = this.state
        if (phoneNumVerification && verificationId) {
            const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, phoneNumVerification);
            if (credential) {
                firebase.auth().signInWithCredential(credential)
                    .then((response) => {
                        response.user.getIdTokenResult()
                            .then((tokenResult) => {
                                const { phoneNum } = this.state;
                                let sendPhoneNum = this.validatePhone(phoneNum)
                                ApiConn.loginCheck(tokenResult.token, sendPhoneNum)
                                    .then(() => {
                                        ApiConn.loginRequest(tokenResult.token, true)
                                            .then((sessionReceived) => {
                                                Config.log(5, "DGPhoneVerification: loginCheck: loginRequest: sessionReceived:", sessionReceived);
                                                this.props.onDone(sessionReceived)
                                            })
                                    })
                                    .catch((error) => {
                                        Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
                                        this.props.setLoading(false)
                                        Config.log(5, "DGPhoneVerification: loginCheck: loginRequest: cATCH:", error);

                                    })
                            })

                    })
                    .catch((error) => {
                        Analytics.trackEvent("ERROR: confirmCode ", { "Error": JSON.stringify(error) });
                        Alert.alert(Config.i18n("alertLoginErrorTitle"), Config.i18n("alertLoginErrorText"));
                        // console.error(error);
                    })
            }
            else {
                // TODO: wrong phoneNumVerification
            }

        }
    };

    sendOTP = () => {
        const { phoneNum } = this.state;
        let sendPhoneNum = this.validatePhone(phoneNum)
        if (sendPhoneNum) {
            firebase.auth()
                .verifyPhoneNumber(sendPhoneNum) // iOS simulator will always use reCAPTCHA
                .on('state_changed', (phoneAuthSnapshot) => {
                    switch (phoneAuthSnapshot.state) {
                        // ------------------------
                        //  IOS AND ANDROID EVENTS
                        // ------------------------
                        case firebase.auth.PhoneAuthState.CODE_SENT: // or 'sent'
                            this.setState({ verificationEditable: true, timerActive: true, verificationId: phoneAuthSnapshot.verificationId });
                            break;
                        case firebase.auth.PhoneAuthState.ERROR: // or 'error'
                            Alert.alert(Config.i18n('wrongPhoneNumber'))
                            break;
                        // ---------------------
                        // ANDROID ONLY EVENTS
                        // ---------------------
                        case firebase.auth.PhoneAuthState.AUTO_VERIFY_TIMEOUT: // or 'timeout'
                            break;
                        case firebase.auth.PhoneAuthState.AUTO_VERIFIED: // or 'verified'
                            const { code, verificationId } = phoneAuthSnapshot;
                            this.setState({ phoneNumVerification: code, verificationId: verificationId }, () => { this.confirmCode() });
                            break;
                    }
                });
        }
    };
    letter = "Z"
    renderLetter = (letter) => {
        if (this.letter !== letter && letter >= "A" && letter <= "Z") {
            //We need to check if letter belongs to  Set { A, Z } to avoid special character countries
            this.letter = letter
            return (
                <DGText style={{ paddingTop: letter === "A" ? 0 : 30, marginHorizontal: 20, color: Styles.colors.medBlue3, fontWeight: 'bold' }}>{letter}</DGText>
            )
        }
    }

    render() {
        const { timerActive } = this.state;

        return (
            <View style={styles.inputWrapper}>
                <View style={{ flexDirection: 'row', width: '100%', alignItems: 'flex-end', marginVertical: 10 }}>
                    <TouchableOpacity style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        height: '100%',
                        justifyContent: 'center',
                        borderBottomWidth: 1,
                        borderBottomColor: Styles.colors.medBlue3,
                        paddingHorizontal: 3
                    }}
                        onPress={() => { this.setState({ pickerVisible: !this.state.pickerVisible }) }}>
                        <Text style={{ marginRight: 7, paddingTop: 5 }}>
                            {this.state.cc}
                        </Text>
                        <Text style={{ fontFamily: Styles.fonts.awesomeSolid, color: Styles.colors.medBlue3 }}>
                            {' \uf0dd'}
                        </Text>
                    </TouchableOpacity>
                    <DGTextInput
                        styleWrapper={styles.phoneWrapper}
                        style={{ flex: 1, }}
                        value={this.state.phoneNum}
                        onChangeText={(val) => this.setState({ phoneNum: val })}
                        onEndEditing={() => this.setState({ phoneNum: this.state.phoneNum.trim() })}
                        // iconRight={"\uf1d8"}
                        // iconRightClick={() => { this.sendOTP() }}
                        // iconRightWrapperStyle={styles.iconRightWrapper}
                        // iconRightStyle={styles.iconRight}
                        placeholder={`${Config.i18n("placeholderPhone")}010-1234-1234`}
                        keyboardType="numeric"
                        textContentType='telephoneNumber'
                        maxLength={20}
                    />
                    <View>
                        <TouchableOpacity style={styles.langWrapper} onPress={this.sendOTP} disabled={timerActive}>
                            <DGText style={[styles.sendCodeText, timerActive && disabledStyle]}>{timerActive === null ? 'Send' : 'Resend'}</DGText>
                        </TouchableOpacity>
                    </View>
                </View>
                {/* <Text style={{ fontSize: 10, alignSelf: 'center' }}>Note: For now we only accept Korean phone numbers</Text> */}
                <View style={styles.otpWrapper}>
                    <DGTextInput
                        style={{ width: '80%' }}
                        value={this.state.phoneNumVerification}
                        onChangeText={(val) => this.setState({ phoneNumVerification: val })}
                        onEndEditing={() => this.setState({ phoneNumVerification: this.state.phoneNumVerification.trim() })}
                        placeholder={Config.i18n("placeholderPhoneVerification")}
                        editable={this.state.verificationEditable}
                        maxLength={20}
                        styleWrapper={[styles.otpInput, this.state.verificationEditable ? null : styles.textInputsDisabled]}
                    />
                    {timerActive &&
                        <Timer time={300} onStop={() => this.setState({ timerActive: false })} />
                    }
                </View>

                {this.state.phoneNumVerification ?
                    <DGButton
                        style={styles.loginButton}
                        text={Config.i18n("buttonConfirm")}
                        onPress={confirmCode}
                        loading={this.state.loading}
                    /> :
                    <View style={styles.loginButtonDisabled} />
                }
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={this.state.pickerVisible}>
                    <TouchableOpacity
                        activeOpacity={1}
                        onPressOut={() => { this.setState({ pickerVisible: !this.state.pickerVisible }) }}
                        style={{ alignItems: 'center', justifyContent: 'center', height: '100%', backgroundColor: '#FFFFFF', }}>
                        <TouchableWithoutFeedback >
                            <View
                                // onStartShouldSetResponder={() => true}
                                style={{ paddingTop: 50, width: '100%', height: '100%', alignItems: 'center', borderRadius: 10, }}>
                                <DGTextInput
                                    styleWrapper={{ marginVertical: 10, paddingHorizontal: 40, paddingVertical: 5, borderRadius: 0, backgroundColor: '#FFFFFF', borderTopWidth: 0, borderColor: '#F4F4F4' }}
                                    value={this.state.searchCC}
                                    placeholder={Config.i18n("searchPlaceHolder")}
                                    icon={'\uf053'}
                                    // style={{ borderTopWidth: 0 }}
                                    iconClick={() => this.setState({ pickerVisible: !this.state.pickerVisible })}
                                    iconStyle={{ fontSize: 25, width: 30, color: Styles.colors.medBlue3 }}
                                    iconWrapperStyle={{ width: 30, }}
                                    iconRightStyle={{ fontSize: 22, color: Styles.colors.medBlue3 }}
                                    iconRight={'\uf002'}
                                    iconRightWrapperStyle={{ width: 30, }}
                                    // iconRightClick={() => { Config.filterSearch = ""; this.refreshList(); }}
                                    onChangeText={(currText) => {
                                        this.setState({ searchCC: currText }, () => {
                                            this.filteredCountries = this.allCountries.filter(eachItem => eachItem.indexOf(currText) >= 0);
                                            this.setState({ refreshToggle: !this.state.refreshToggle })
                                        });
                                    }} />
                                <FlatList
                                    // showsVerticalScrollIndicator={false}
                                    data={this.filteredCountries}
                                    renderItem={({ item }) =>
                                        <View>
                                            {this.renderLetter(item[0])}
                                            <TouchableOpacity
                                                style={{ borderBottomColor: Styles.colors.textInputBorder, borderBottomWidth: 0.5, paddingVertical: 15, marginHorizontal: 20, borderColor: '#E8E8E8' }}
                                                onPress={() => { this.setState({ pickerVisible: !this.state.pickerVisible, cc: countryCode[item]["dial_code"] }) }}>
                                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                                                    <Text style={{ color: Styles.colors.textGrey, fontSize: 12, fontWeight: 'bold' }}>
                                                        {item}
                                                    </Text>
                                                    <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 12 }}>
                                                        {countryCode?.[item]?.['dial_code']}
                                                    </Text>
                                                </View>
                                            </TouchableOpacity>
                                        </View>
                                    }
                                    keyExtractor={item => item}
                                    style={{ marginTop: 15, width: '100%', height: '100%' }}
                                    contentContainerStyle={{ overflow: 'hidden', borderWidth: 0, }}
                                    extraData={this.state.refreshToggle}
                                />
                            </View>
                        </TouchableWithoutFeedback>
                    </TouchableOpacity>
                </Modal>
            </View >
        );
    }
}

const styles = StyleSheet.create({
    inputWrapper: {
        // flex: 1,
        width: '80%',
        // flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        // backgroundColor: 'red',
        // borderRadius: 5,
        // borderWidth: 1,
        // borderColor: Styles.colors.textInputBorder,
        // margin: 3,
    },
    otpWrapper: {
        borderBottomWidth: 1,
        flex: 1,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomColor: Styles.colors.medBlue3,
    },
    otpInput: {
        borderWidth: 0,
        margin: 0,
        padding: 0,
        borderRadius: 0,
    },
    phoneWrapper: {
        width: '90%',
        flex: 1,
        borderWidth: 0,
        borderRadius: 0,
        margin: 0,
        marginHorizontal: 10,
        borderBottomWidth: 1,
        borderColor: Styles.colors.medBlue3,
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
        color: Styles.colors.midGrey1,
    },
    loginButton: {
        marginTop: 15,
        marginBottom: 10,
        width: 275,
    },
    loginButtonDisabled: {
        marginTop: 15,
        marginBottom: 10,
        width: 200,
        height: 40,
        width: 275,
    },
    langWrapper: {
        // justifyContent: 'center',
        // alignItems: 'center',
        // backgroundColor: 'red',
    },
    sendCodeText: {
        fontSize: 12,
        letterSpacing: 1,
        lineHeight: 16,
        textAlign: 'center',
        paddingVertical: 10,
        borderColor: Styles.colors.textGrey,
        paddingHorizontal: 10,
        color: Styles.colors.textGrey,
        minWidth: 80,
        borderWidth: 1,
        borderRadius: 10,
    },
});