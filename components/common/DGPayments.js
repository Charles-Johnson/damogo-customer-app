import React from 'react';
import {
    BackHandler,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';

import encode64 from '../services/Base64';
import MD5 from '../services/MD5';
import sha256 from '../services/SHA256';

import { WebView } from "react-native-webview";

export default class DGFavorites extends React.Component {
    paymentResultsFound = false;

    componentDidMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            Config.log(1, "DGPayments: componentDidMount: hardwareBackPress.");

            if (Config.exists('failure', this.props.navigation.state.params)) { this.props.navigation.state.params.failure(); }
            this.props.navigation.goBack();

            return true;
        });
    }

    componentWillUnmount() {
        this.backHandler.remove();
    }

    getEdiDate() {
        let dateObj = new Date();
        let hours = dateObj.getHours();
        let minutes = dateObj.getMinutes();
        let seconds = dateObj.getSeconds();

        hours = hours ? hours : 0; // the hour '0' should be '12'
        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        seconds = seconds < 10 ? '0' + seconds : seconds;

        let strTime = hours.toString() + minutes.toString() + seconds.toString();

        let month = dateObj.getMonth() + 1;
        month = month < 10 ? '0' + month.toString() : month.toString();
        let date = dateObj.getDate();
        date = date < 10 ? '0' + date.toString() : date.toString();

        return dateObj.getFullYear() + month + date + strTime;
    }

    makeEncKey(ediDate, MID, Amt, merchantKey) {
        const strKey = ediDate + MID + Amt + merchantKey;
        return encode64(MD5(strKey));
    }

    onNavigationStateChange = (data) => {
        Config.log(5, "DGPayments: onNavigationStateChange: data:", data);

        if (data.loading === false) {
            // this.setState({ currentUrl: url })
            const urlArr = data.url.split("?");

            if (urlArr[0].indexOf("payResults.php") > -1) {
                this.paymentResultsFound = true;
            }
            else if (this.paymentResultsFound && urlArr[0].indexOf("paySuccess.php") > -1) {
                Config.log(1, "DGPayments: onNavigationStateChange: Payment received!");

                if (Config.exists('success', this.props.navigation.state.params)) { this.props.navigation.state.params.success(); }
            }
            else if (this.paymentResultsFound) {
                Config.log(1, "DGPayments: onNavigationStateChange: Bad payment received.");

                if (Config.exists('failure', this.props.navigation.state.params)) { this.props.navigation.state.params.failure(); }
            }
        }
    }

    // backFromWebView = (event) => {
    //     // Don't try to print out the event by itself. It'll stall the WebView and component.
    //     Config.log(5, "DGPayments: backFromWebView: event.nativeEvent: ", event.nativeEvent);

    //     if (this.paymentResultsFound) {
    //         // alert("Receipt Detected!");
    //         try {
    //             const payObj = JSON.parse(event.nativeEvent.data);
    //             Config.log(5, "DGPayments: backFromWebView: payObj: ", payObj);

    //             if (Config.exists('success', this.props.navigation.state.params)) { this.props.navigation.state.params.success(payObj); }
    //         }
    //         catch (err) {
    //             Config.log(1, "DGPayments: backFromWebView: JSON.parse: ERROR: ", err);

    //             if (Config.exists('failure', this.props.navigation.state.params)) { this.props.navigation.state.params.failure(); }
    //         }

    //         this.props.navigation.goBack();
    //     }
    // }

    render() {
        const newEdiDate = this.getEdiDate();
        const newMID = "testpay01m";
        const newMKey = "Ma29gyAFhvv/+e4/AHpV6pISQIvSKziLIbrNoXPbRS5nfTx2DOs8OJve+NzwyoaQ8p9Uy1AN4S1I0Um5v7oNUg==";

        const inOrder = this.props.navigation.state.params.order;
        const newQty = (Config.exists("offer_qty", inOrder) ? "" + inOrder.offer_qty : "1");
        const newItem = (Config.exists("product_name", inOrder) ? "" + inOrder.product_name : "Food Item");
        const newAmt = (Config.exists("total_price", inOrder) ? "" + inOrder.total_price : "1000");
        const newOrderID = (Config.exists("receipt_code", inOrder) ? "" + inOrder.receipt_code : "abcd1234");
        const newCustName = (Config.exists("cust_name", inOrder) ? "" + inOrder.cust_name : "John");
        const newCustPhone = (Config.exists("cust_phone", inOrder) ? "" + inOrder.cust_phone : "0123456789");
        const newCustEmail = (Config.exists("cust_email", inOrder) ? "" + inOrder.cust_email : "gun1%40infinisoft.co.kr");

        const connID = sha256(newOrderID + Config.paymentSecretUuid + newAmt);

        let paramsObj = {
            PayMethod: "CARD",  // REQUIRED
            GoodsCnt: newQty,  // REQUIRED
            GoodsName: newItem,  // REQUIRED
            Amt: newAmt,  // REQUIRED
            Moid: newOrderID,
            MID: newMID,  // REQUIRED
            // ReturnURL: "https%3A%2F%2Fpg.innopay.co.kr%2Fpay%2FreturnPay.jsp",
            ReturnURL: Config.apiUrl + "html/payResults.php?connID=" + connID,  // REQUIRED
            ResultYN: "Y",
            // RetryURL: "https%3A%2F%2Fpg.innopay.co.kr%2Fpay%2FreturnPay.jsp",
            // mallUserID: "mn_test",
            BuyerName: newCustName,  // REQUIRED
            BuyerTel: newCustPhone,  // REQUIRED
            BuyerEmail: newCustEmail,  // REQUIRED
            // OfferingPeriod: "2016.1.25+%7E+2016.5.25",
            EncodingType: "utf-8",
            FORWARD: "N",  // REQUIRED
            ediDate: newEdiDate,  // REQUIRED
            MerchantKey: newMKey,  // REQUIRED
            // EncryptData: "NDFhOTA5NTViMGNmNTdhOGEyYWM3ZTU1MTBiMzM0ODQ%3D",  // REQUIRED (ediDate + MID + Amt + MerchantKey)
            EncryptData: this.makeEncKey(newEdiDate, newMID, newAmt, newMKey),  // REQUIRED (ediDate + MID + Amt + MerchantKey)
            MallIP: "52.79.241.184",  // REQUIRED
            UserIP: "127.0.0.1",  // REQUIRED
            MallResultFWD: "Y",  // REQUIRED  // Whether to call your own result page or Innopay's
            device: "mobile",  // REQUIRED
            // BrowserType: "",
            // MallReserved: "",
            // SUB_ID: "",
            // BuyerPostNo: "",
            // BuyerAddr: "",
            // BuyerAuthNum: "",
            // ParentEmail: "",
        }

        let paramsArr = [];
        for (var key in paramsObj) {
            if (paramsObj.hasOwnProperty(key)) {
                paramsArr.push(key + "=" + paramsObj[key])
            }
        }

        const paramsStr = paramsArr.join("&");

        // let jsCode = `window.ReactNativeWebView.postMessage(document.body.innerHTML);`;
        // let jsCode = `setTimeout(function() { window.ReactNativeWebView.postMessage(`<?php echo (json_encode($_REQUEST)); ?>`); }, 0);`;

        return (
            <WebView
                // source={{ uri: 'https://www.google.com/' }}
                // source={{ uri: 'http://damogoapi.wcoding.com:8880/html/payResults.php' }}
                source={{ uri: 'https://pg.innopay.co.kr/pay/interfaceURL.jsp?' + paramsStr }}
                style={styles.webview}
                onNavigationStateChange={this.onNavigationStateChange}
                startInLoadingState={true}
                useWebKit={true}
            // injectedJavaScript={jsCode}
            // onMessage={this.backFromWebView}  // Unfortunately not reliable for older browsers.
            />
        );
    }
}

const styles = StyleSheet.create({
    wrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
