import React from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';
import DGWebView from './DGWebView';
import Header from './Header';

import sha256 from '../services/SHA256';

export default class DGFirstData extends React.Component {
    paymentResultHandled = false;

    failure = () => {
        Config.log(1, "DGFirstData: failure.");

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

    onNavigationStateChange = (data) => {
        // Config.log(5, "DGFirstData: onNavigationStateChange: data:", data);

        if (!this.paymentResultHandled && data.loading === false) {
            Config.log(5, "DGFirstData: onNavigationStateChange: Data loaded: data:", data);
            // this.setState({ currentUrl: url })
            const urlArr = data.url.split("?");

            // if (urlArr[0].indexOf("payTrans.jsp") > -1) {  // We don't control this -- url name is controlled by the payment gateway!
            //     this.handleBackPress = () => {  // Disable back button while payment is processing.
            //         Config.log(1, "DGFirstData: onNavigationStateChange: Back button ignored!");
            //     }
            // }

            // Tried branching with a boolean after reaching payResults.php, but it seems the header redirect in payResults.php
            // causes the browser to not even consider payResults in onNavigationStateChange(). So, make sure the two files
            // paySuccess.php and payFailure.php are handled and for random weird pages, the user is expected to just hit the back button.
            if (urlArr[0].indexOf("paySuccess.php") > -1) {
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

        return true;
    }


    render() {
        const newEdiDate = this.getEdiDate();

        let newMID = "testcorp";
        let newMKey = "6aMoJujE34XnL9gvUqdKGMqs9GzYaNo6";
        let apiPage = "https://testpg.firstpay.co.kr/jsp/mobile.jsp";

        if (Config.PAYMENT_MODE === "PROD") {
            Config.log(5, "DGFirstData: render: Using PROD keys for payments.");
            newMID = "damogo01";
            newMKey = "alFHqRfgZpXoPbiYT5wPq6xsNfTwXavo";
            apiPage = "https://pg.firstpay.co.kr/jsp/mobile.jsp";
            // apiPage = "https://damogoapi.wcoding.com:8844/html/what.php";
        }
        else {
            Config.log(5, "DGFirstData: render: Using test keys.");
        }

        const inOrder = (Config.exists("order", this.props.navigation.state.params) ? this.props.navigation.state.params.order : null);
        const newQty = (Config.exists("offer_qty", inOrder) ? "" + inOrder.offer_qty : "1");

        // const newItem = (Config.exists("product_name", inOrder) ? "" + inOrder.product_name : "Food Item");
        let newItem = "";
        const nameSplit = inOrder.store_name.split("/");
        if (nameSplit.length > 1) newItem = nameSplit[1].trim();
        else newItem = nameSplit[0].trim();
        newItem += ":" + inOrder.store_id + ":" + inOrder.product_id;

        const newAmt = (Config.exists("total_price", inOrder) ? "" + inOrder.total_price : "10");
        const newOrderID = (Config.exists("receipt_code", inOrder) ? "" + inOrder.receipt_code : "abcd1234");
        const newCustName = (Config.exists("cust_name", inOrder) ? "" + inOrder.cust_name : "John");
        const newCustPhone = (Config.exists("cust_phone", inOrder) ? "" + inOrder.cust_phone : "0123456789");
        const newCustEmail = (Config.exists("cust_email", inOrder) ? "" + inOrder.cust_email : "john@doe.com");

        const newLang = (Config.lang === 'en') ? "ENG" : "HAN";

        // Cards:
        // 01 BC
        // 02 Shinhan
        // 07 KB
        // 03 Samsung
        // 04 Hyundai
        // 08 Hana
        // 12 Nonghyup
        // 05 Lotte
        // 14 Woori
        // 13 Citi
        // 15 Citi
        // 22 Jeju
        // 11 Suhyup
        // 24 Jeonbok
        // 23 Kwangju
        // 17 Shinhyup

        // let newCardSelect = '00';
        // let newCardSelect = '09:01:02:03:04:05:07:12';  // Cards are colon-delimited.
        let newCardSelect = '01:02:07:03:04:08:12:05:14:13:15:22:11:24:23:17';
        if (Config.exists('type', this.props.navigation.state.params)) if (this.props.navigation.state.params.type === 1) newCardSelect = "09";

        // const connID = sha256(newOrderID + Config.paymentSecretUuid + newAmt);
        const connID = sha256("" + newMID + newOrderID + newAmt + newMKey)

        let paramsObj = {
            // REQUIRED
            MxID: newMID,
            MxIssueNO: newOrderID,
            MxIssueDate: newEdiDate,
            CcProdDesc: newItem,
            // CcProdDesc: "팟카파오무쌈 Thai basil pork rice 2",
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
            // CardSelect: '09:01:02:03:04:05:07:12',
            // CardSelect: '00',
            CardSelect: newCardSelect,
            CcNameOnCard: newCustName,
            PhoneNO: newCustPhone,
            Email: newCustEmail,
            // SupportDate:
            EncodeType: 'U',  // 'E': euc-kr (Default), 'U': utf-8
        }

        // Turn the object into a url-encoded string. First Data uses a pipe-delimited string. WHY?!?!
        let paramsStr = "";
        for (var key in paramsObj) {
            if (paramsObj.hasOwnProperty(key)) {
                // paramsStr += (key + "=" + paramsObj[key] + "|");
                paramsStr += (key + "=" + encodeURIComponent(paramsObj[key]) + "|");
                // paramsStr += (key + "=" + paramsObj[key] + "|");  // Seems we don't have to do any URL-encoding for this one. Risky.
            }
        }
        // paramsStr = "PAYDATA=" + encodeURIComponent(paramsStr);
        paramsStr = "PAYDATA=" + paramsStr;
        Config.log(5, "DGFirstData: render: Sending paramsStr:", paramsStr);

        return (
            <View style={Styles.common.mainContainer}>
                <Header
                    style={styles.headerText}
                    title={Config.i18n("buttonBuy")}
                    left={{
                        icon: '\uf053',
                        onPress: this.failure,
                    }} />
                <DGWebView
                    // source={{ uri: 'https://www.google.com/' }}
                    // source={{ uri: 'http://damogoapi.wcoding.com:8880/html/payResults.php' }}
                    // source={{ uri: '', method: 'POST', body: paramsStr }}
                    source={{ uri: apiPage, method: 'POST', body: paramsStr }}
                    useWebKit={false}  // Stupid Korean cookies loving finance websites.
                    // onShouldStartLoadWithRequest={this.onNavigationStateChange}  // Not called on first load for Android
                    onNavigationStateChange={this.onNavigationStateChange}
                    failure={this.failure}
                    sharedCookiesEnabled={true}
                />
            </View>
        );
    }
}

const styles = StyleSheet.create({
    wrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
