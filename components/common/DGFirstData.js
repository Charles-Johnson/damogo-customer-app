import React from 'react';
import {
    View,
    BackHandler,
    StyleSheet,
    Dimensions,
    requireNativeComponent,
    Platform,
    Linking,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import Header from './Header';
import ErrorBoundary from './ErrorBoundary';

import encode64 from '../services/Base64';
import MD5 from '../services/MD5';
import sha256 from '../services/SHA256';

import { WebView } from "react-native-webview";

export default class DGFirstData extends React.Component {

    paymentResultHandled = false;
    webview = null;

    componentDidMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
    }

    componentWillUnmount() {
        this.backHandler.remove();
    }

    componentDidCatch(error, info) {
        Config.log(5, "DGFirstData: componentDidCatch: error:", error, "info:", info);
    }

    handleBackPress = () => {  // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
        Config.log(1, "Profile: handleBackPress.");

        if (Config.exists('failure', this.props.navigation.state.params)) { this.props.navigation.state.params.failure(); }
        this.props.navigation.goBack();

        return true;  // Need this for the BackHandler to not propagate.
    }

    getEdiDate() {
        var time = new Date();
        var year = time.getFullYear() + "";
        var month = time.getMonth() + 1;
        var date = time.getDate();
        var hour = time.getHours();
        var min = time.getMinutes();
        var sec = time.getSeconds();

        if (month < 10) { month = "0" + month; }
        if (date < 10) { date = "0" + date; }
        if (hour < 10) { hour = "0" + hour; }
        if (min < 10) { min = "0" + min; }
        if (sec < 10) { sec = "0" + sec; }

        return year + month + date + hour + min + sec;
    }

    makeEncKey(ediDate, MID, Amt, merchantKey) {
        const strKey = ediDate + MID + Amt + merchantKey;
        return encode64(MD5(strKey));
    }

    onNavigationStateChange = (data) => {
        // Config.log(5, "DGFirstData: onNavigationStateChange: data:", data);

        if (!this.paymentResultHandled && data.loading === false) {
            Config.log(5, "DGFirstData: onNavigationStateChange: Data loaded: data:", data);
            // this.setState({ currentUrl: url })
            const urlArr = data.url.split("?");

            if (urlArr[0].indexOf("payTrans.jsp") > -1) {  // We don't control this -- url name is controlled by the payment gateway!
                this.handleBackPress = () => {  // Disable back button while payment is processing.
                    Config.log(1, "DGFirstData: onNavigationStateChange: Back button ignored!");
                }
            }
            // Tried branching with a boolean after reaching payResults.php, but it seems the header redirect in payResults.php
            // causes the browser to not even consider payResults in onNavigationStateChange(). So, make sure the two files
            // paySuccess.php and payFailure.php are handled and for random weird pages, the user is expected to just hit the back button.
            else if (urlArr[0].indexOf("paySuccess.php") > -1) {
                Config.log(3, "DGFirstData: onNavigationStateChange: Payment received!");

                if (!this.paymentResultHandled && Config.exists('success', this.props.navigation.state.params)) {
                    this.paymentResultHandled = true;
                    this.props.navigation.state.params.success();
                    this.props.navigation.goBack();
                }
            }
            else if (urlArr[0].indexOf("payFailure.php") > -1) {
                Config.log(1, "DGFirstData: onNavigationStateChange: Bad payment received.");

                if (!this.paymentResultHandled && Config.exists('failure', this.props.navigation.state.params)) {
                    this.paymentResultHandled = true;
                    this.props.navigation.state.params.failure();
                    this.props.navigation.goBack();
                }
            }
        }

        // All of this is now handled natively, as it seems to only be a problem with Android.
        //
        // else {
        //     // To handle intents that try to open third-party apps for things like ACS.
        //     // First Data's intents look like:
        //     // KB:      intent://pay?srCode=7755909&tcodeSeq=347650716&kb-acp://#Intent;scheme=kb-acp;package=com.kbcard.cxh.appcard;end;
        //     // Shinhan: intent://pay?srCode=8225778#Intent;scheme=shinhan-sr-ansimclick;package=com.shcard.smartpay;end;
        //     // Hyundai: intent:hdcardappcardansimclick://appcard?acctid=201903281334444645125147850091#Intent;package=com.hyundaicard.appcard;end;
        //     // NH:      intent://appcard?ACCTID=201903281348579203752277775151&P1=3121088#Intent;scheme=nhallonepayansimclick;package=nh.smart.nhallonepay;end;
        //     // Samsung: intent://?xid=4557709#Intent;scheme=mpocket.online.ansimclick;package=kr.co.samsungcard.mpocket;end;
        //     // BC:      intent://TID=190328680000004927#Intent;scheme=ispmobile;package=kvp.jjy.MispAndroid320;end;
        //     // Lotte:   intent://lottecard/data?sessionid=QUNTSUQ9d3hVNVAwVXY1c2lKSHhKR3JIWVlyRTlSdzBjbjZHV2lWQzdFZ2FIYWNFeFJEZzhMaXFhTCEtNDI1NTg1Nzg5ITE1NTM3NDg5OTE1MzA=
        //     //              &url=https://sps.lottecard.co.kr/sps/initializePmtStt.top
        //     //              &srv_cert=LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUZaVENDQkUyZ0F3SUJBZ0lFSU9LQmNEQU5CZ2txaGtpRzl3MEJBUXNGQURCU01Rc3dDUVlEVlFRR0V3SnIKY2pFUU1BNEdBMVVFQ2d3SGVXVnpjMmxuYmpFVk1CTUdBMVVFQ3d3TVFXTmpjbVZrYVhSbFpFTkJNUm93R0FZRApWUVFEREJGNVpYTnphV2R1UTBFZ1EyeGhjM01nTWpBZUZ3MHhOekV5TWpjeE5UQXdNREJhRncweU1EQXhNRGd4Ck5EVTVOVGxhTUhReEN6QUpCZ05WQkFZVEFtdHlNUkF3RGdZRFZRUUtEQWQ1WlhOemFXZHVNUTh3RFFZRFZRUUwKREFaelpYSjJaWEl4RURBT0JnTlZCQXNNQjNsbGMzTnBaMjR4RWpBUUJnTlZCQXNNQ1V4UFZGUkZRMEZTUkRFYwpNQm9HQTFVRUF3d1RkM2QzTG14dmRIUmxZMkZ5WkM1amJ5NXJjakNDQVNJd0RRWUpLb1pJaHZjTkFRRUJCUUFECmdnRVBBRENDQVFvQ2dnRUJBTktBRVNhL2V1VGs2elA0NnJmcERKd2UrMTVTSUhQUWZ6UVdibk5hMlZWMnNMME0KOWkyeGZjR1RFUUVLTWVEMFk4R0Ira3o3am9CaldYdmFGZno1aXErcDZ0S0YrT0FBSVBHaTNsYUduZjJhcW9zVwpDeVFBbjF4OU1qSTlWaHhURitxY0RTS1FUeVNrd2duUEpTbVlSVTVENEJnVlNiTGJQdW95VkJ0c2MwckxrN2tDCnBoOFZjN3FvSGJvVDQvS05NNWxVQzJ5SWY4NnRJR3RRUUlPNkYrWFU2TUZOUGErRTBwMFBsQTcyZUZyS3U0VG4KVFdScHF1bUZGSFJWWHMwY29hZml6dFc0c29ZaS9TZnBGZkdkaG5MWXhBWHNmaUFYbTVaeUZhMUZJbVV2NmxPegp2Ti9IUjVyWVJjc2h4SVpPbkdUaTNqU2tTSWZDTUdGeGV6NDhWUjhDQXdFQUFhT0NBaDh3Z2dJYk1JR1BCZ05WCkhTTUVnWWN3Z1lTQUZPL2NSTkxHamNBT296akFmSlBHdzBHL1NvL3dvV2lrWmpCa01Rc3dDUVlEVlFRR0V3SkwKVWpFTk1Bc0dBMVVFQ2d3RVMwbFRRVEV1TUN3R0ExVUVDd3dsUzI5eVpXRWdRMlZ5ZEdsbWFXTmhkR2x2YmlCQgpkWFJvYjNKcGRIa2dRMlZ1ZEhKaGJERVdNQlFHQTFVRUF3d05TMGxUUVNCU2IyOTBRMEVnTklJQ0VCd3dIUVlEClZSME9CQllFRkpsWXRUdE80YVBrR0QycVFhRGxZcHB1MzhDN01BNEdBMVVkRHdFQi93UUVBd0lHd0RCNUJnTlYKSFNBQkFmOEViekJ0TUdzR0NTcURHb3lhUlFFQkF6QmVNQzRHQ0NzR0FRVUZCd0lDTUNJZUlNZDBBQ0RIZU1tZAp3Unl5bEFBZ3JQWEhlTWQ0eVozQkhBQWd4NFd5eUxMa01Dd0dDQ3NHQVFVRkJ3SUJGaUJvZEhSd09pOHZkM2QzCkxubGxjM05wWjI0dWIzSXVhM0l2WTNCekxtaDBiVEF2QmdOVkhSRUVLREFtb0NRR0NTcURHb3lhUkFvQkFhQVgKTUJVTUUzZDNkeTVzYjNSMFpXTmhjbVF1WTI4dWEzSXdjZ1lEVlIwZkJHc3dhVEJub0dXZ1k0WmhiR1JoY0RvdgpMMlJ6TG5sbGMzTnBaMjR1YjNJdWEzSTZNemc1TDI5MVBXUndOWEF5TWprd05DeHZkVDFCWTJOeVpXUnBkR1ZrClEwRXNiejE1WlhOemFXZHVMR005YTNJL1kyVnlkR2xtYVdOaGRHVlNaWFp2WTJGMGFXOXVUR2x6ZERBNEJnZ3IKQmdFRkJRY0JBUVFzTUNvd0tBWUlLd1lCQlFVSE1BR0dIR2gwZEhBNkx5OXZZM053TG5sbGMzTnBaMjR1YjNKbgpPalEyTVRJd0RRWUpLb1pJaHZjTkFRRUxCUUFEZ2dFQkFEN1FpbFZqRGQwLzNGWDVmdy9xNWNZb1AwVlRTWXFPCnlhTElqaStiQ29VYitSVmpKQjNOalBMK3pEVWlWbWtGOU9VTzZYV0ZhdzA0T1A3czFSVlRSM0p4NTdzNnVHZUEKM3ErZGUxNEhoWFNnTlVPcjBXalpLMzNFVTFYV1Bab3NtMUJpSmYxYlhISEhEcmNvZy9qakFJNWhxdHU2NDlQRwoxTUFUVlY4d3VlQy9uYXNsSUNDb3NlV3NpU29iKys4bHpWNlYzQmJSbDVJWHhVSnhWcDQzK0tZVFdSTDNCK1hEClZUeXc2Y3M0MlEwR01ucGtsaDgzRHFVNUE4Z2dzMzhNejE5S1BKdVozdEg3SG9uZkdTRkZOemxmL3RkUGVma1YKTkpwZmpQU3Bsa0YxMUNvSWFSclJQTk9xZUV4YjIvZHREc280MnpvR3VYckhONG1Odm56K3liOD0KLS0tLS1FTkQgQ0VSVElGSUNBVEUtLS0tLQo=
        //     //              #Intent;scheme=lottesmartpay;package=com.lotte.lottesmartpay;end

        //     if (data.url.indexOf("intent") === 0) {
        //         Config.log(5, 'DGFirstData: onNavigationStateChange: Trying to open web intent:', data.url);

        //         if (this.webview !== null) {  // Try to stop webview from trying to load web intents, since they don't work.
        //             Config.log(5, 'DGFirstData: onNavigationStateChange: Stopping page load.');
        //             this.webview.stopLoading();  // Doesn't always work, so you get Promise warnings, anyway.
        //             // Platform.select({  // SO DAMN HACKY.
        //             //     ios: () => this.webview.stopLoading(),
        //             //     android: () => this.webview.goBack()
        //             // })();
        //         }

        //         const startOfUrl = 6;  // After the "intent" string at the beginning of the URL.
        //         const endOfUrl = data.url.indexOf("#Intent");
        //         const newUrl = data.url.substring(startOfUrl, endOfUrl);

        //         // Hyundai doesn't seem to separate the scheme, it just tacks it at the beginning of the intent.
        //         // Seems like it's intent scheme overloading?
        //         let newScheme = "";
        //         const startOfScheme = data.url.indexOf("scheme=") + 7;
        //         if (startOfScheme !== -1) {
        //             const endOfScheme = data.url.indexOf(";", startOfScheme);
        //             newScheme = data.url.substring(startOfScheme, endOfScheme);
        //         }
        //         else {
        //             newUrl = newUrl.substr(1);  // Scheme included at beginning of URL, so remove the extra colon.
        //         }
        //         let newLink = newScheme + newUrl;

        //         Config.log(5, 'DGFirstData: onNavigationStateChange: converted to deep link:', newLink);

        //         Linking.canOpenURL(newLink)
        //             .then((supported) => {
        //                 if (supported) {
        //                     Config.log(5, 'DGFirstData: onNavigationStateChange: canOpenURL: Linking supported:', newLink);
        //                     return Linking.openURL(newLink)
        //                         .catch((err) => Config.log(1, 'DGFirstData: onNavigationStateChange: openURL: Linking error to [', newLink, ']:', err));
        //                     // .catch(() => null);
        //                 }
        //                 else {
        //                     Config.log(1, 'DGFirstData: onNavigationStateChange: canOpenURL: Not supported: ', newLink);
        //                 }
        //             })
        //             .catch((err) => Config.log(1, 'DGFirstData: onNavigationStateChange: canOpenURL: ERROR: [', newLink, ']:', err));

        //         // return false;  // For when this function is called onShouldStartLoadWithRequest, to keep the webview from trying to continue loading.
        //         return true;
        //     }
        // }
        return true;
    }


    // backFromWebView = (event) => {
    //     // Don't try to print out the event by itself. It'll stall the WebView and component.
    //     Config.log(5, "DGFirstData: backFromWebView: event.nativeEvent: ", event.nativeEvent);

    //     if (this.paymentResultsFound) {
    //         // alert("Receipt Detected!");
    //         try {
    //             const payObj = JSON.parse(event.nativeEvent.data);
    //             Config.log(5, "DGFirstData: backFromWebView: payObj: ", payObj);

    //             if (Config.exists('success', this.props.navigation.state.params)) { this.props.navigation.state.params.success(payObj); }
    //         }
    //         catch (err) {
    //             Config.log(1, "DGFirstData: backFromWebView: JSON.parse: ERROR: ", err);

    //             if (Config.exists('failure', this.props.navigation.state.params)) { this.props.navigation.state.params.failure(); }
    //         }

    //         this.props.navigation.goBack();
    //     }
    // }

    render() {
        const newEdiDate = this.getEdiDate();

        let newMID = "testcorp";
        let newMKey = "6aMoJujE34XnL9gvUqdKGMqs9GzYaNo6";

        if (Config.PAYMENT_MODE === "PROD") {
            Config.log(5, "DGFirstData: render: Using PROD keys for payments.");
            newMID = "";
            newMKey = "";
        }
        else {
            Config.log(5, "DGFirstData: render: Using test keys.");
        }

        const inOrder = (Config.exists("order", this.props.navigation.state.params) ? this.props.navigation.state.params.order : null);
        const newQty = (Config.exists("offer_qty", inOrder) ? "" + inOrder.offer_qty : "1");
        const newItem = (Config.exists("product_name", inOrder) ? "" + inOrder.product_name : "Food Item");
        const newAmt = (Config.exists("total_price", inOrder) ? "" + inOrder.total_price : "10");
        const newOrderID = (Config.exists("receipt_code", inOrder) ? "" + inOrder.receipt_code : "abcd1234");
        const newCustName = (Config.exists("cust_name", inOrder) ? "" + inOrder.cust_name : "John");
        const newCustPhone = (Config.exists("cust_phone", inOrder) ? "" + inOrder.cust_phone : "0123456789");
        const newCustEmail = (Config.exists("cust_email", inOrder) ? "" + inOrder.cust_email : "john@doe.com");

        const newLang = (Config.lang === 'en') ? "ENG" : "HAN";

        // const connID = sha256(newOrderID + Config.paymentSecretUuid + newAmt);
        const connID = sha256("" + newMID + newOrderID + newAmt + newMKey)

        let paramsObj = {
            // REQUIRED
            MxID: newMID,
            MxIssueNO: newOrderID,
            MxIssueDate: newEdiDate,
            CcProdDesc: newItem,
            Amount: newAmt,
            rtnUrl: Config.apiUrl + "html/payResults.php",
            CallHash: connID,

            // OPTIONAL
            // ItemInfo: '1',  // '1': Goods, '2': Online content
            // connectionType: 'https',  // 'http' or 'https'
            Currency: 'KRW',
            SelectPayment: 'CRDT',  // 'ALL': All (Default), 'CRDT': Card, 'HP': Mobile carrier billing, 'ACCT': Bank account transfer, 'VACT': Virtual bank account transfer, 'SPAY': e-Wallet (e.g. Samsug Pay, 11Pay, Payco)
            TMode: 'MOB',  // 'WEB': PC or Server (Default), 'MOB': Mobile
            LangType: newLang,  // 'HAN': Korean (Default), 'ENG': English  
            BillType: '00',  // '00': Taxable (Default), '01': Duty free
            // CardSelect: '09',  // International
            // CardSelect: '01:02:03:04:05:07:12',  // Cards are colon-delimited
            CardSelect: '00',
            CcNameOnCard: newCustName,
            PhoneNO: newCustPhone,
            Email: newCustEmail,
            // SupportDate:
            EncodeType: 'U',  // 'E': euc-kr (Default), 'U': utf-8
        }

        // Turn the object into a url-encoded string.
        // let paramsArr = [];
        let paramsStr = "";
        for (var key in paramsObj) {
            if (paramsObj.hasOwnProperty(key)) {
                // paramsArr.push(key + "=" + paramsObj[key]):
                paramsStr += (key + "=" + paramsObj[key] + "|");
            }
        }
        paramsStr = "PAYDATA=" + encodeURIComponent(paramsStr);
        Config.log(5, "DGFirstData: render: Sending paramsStr:", paramsStr);

        // let jsCode = `window.ReactNativeWebView.postMessage(document.body.innerHTML);`;
        // let jsCode = `setTimeout(function() { window.ReactNativeWebView.postMessage(`<?php echo (json_encode($_REQUEST)); ?>`); }, 0);`;

        return (
            <View style={Styles.common.mainContainer}>
                <Header
                    style={styles.headerText}
                    title={Config.i18n("buttonBuy")}
                    left={{
                        icon: '\uf053',
                        onPress: this.handleBackPress,
                    }} />
                {/* <ErrorBoundary> */}
                <WebView
                    ref={(me) => { this.webview = me; }}
                    // source={{ uri: 'https://www.google.com/' }}
                    // source={{ uri: 'http://damogoapi.wcoding.com:8880/html/payResults.php' }}
                    source={{ uri: 'https://testpg.firstpay.co.kr/jsp/mobile.jsp', method: 'POST', body: paramsStr }}
                    style={styles.webview}
                    onShouldStartLoadWithRequest={this.onNavigationStateChange}  // iOS
                    // onNavigationStateChange={this.onNavigationStateChange}  // Android
                    startInLoadingState={true}
                    useWebKit={true}
                    // nativeConfig={{ props: { webContentsDebuggingEnabled: true } }}
                    nativeConfig={{ component: RCTCustomWebView }}
                // injectedJavaScript={jsCode}
                // onMessage={this.backFromWebView}  // Unfortunately not reliable for older browsers.
                />
                {/* </ErrorBoundary> */}
            </View>
        );
    }
}

const RCTCustomWebView = requireNativeComponent(
    'RCTCustomWebView',
    DGFirstData,
    WebView.extraNativeComponentConfig,
);

const styles = StyleSheet.create({
    wrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    webview: {
        flex: 1,
        // width: '100%',
        width: Dimensions.get('window').width,
        // flexGrow: 1,
        // alignSelf: 'stretch',
        borderWidth: 5, borderColor: 'red',
    },
});
