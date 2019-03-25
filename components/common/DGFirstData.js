import React from 'react';
import {
    View,
    BackHandler,
    StyleSheet,
    Dimensions,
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
        Config.log(5, "DGFirstData: onNavigationStateChange: data:", data);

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
        else
            // To handle intents that try to open third-party apps for things like ACS.
            if (data.url.indexOf("intent") === 0) {
                Config.log(5, 'DGFirstData: onNavigationStateChange: Trying to open web intent:', data.url);

                if (this.webview !== null) {  // Try to stop webview from trying to load web intents, since they don't work.
                    Config.log(5, 'DGFirstData: onNavigationStateChange: Stopping page load.');
                    this.webview.stopLoading();
                    // Platform.select({  // SO DAMN HACKY.
                    //     ios: () => this.webview.stopLoading(),
                    //     android: () => this.webview.goBack()
                    // })();
                }

                const startOfUrl = 6;
                const endOfUrl = data.url.indexOf("#Intent");
                const newUrl = data.url.substring(startOfUrl, endOfUrl);

                const startOfScheme = data.url.indexOf("scheme=") + 7;
                const endOfScheme = data.url.indexOf(";", startOfScheme);
                const newScheme = data.url.substring(startOfScheme, endOfScheme);

                let newLink = newScheme + newUrl;

                Config.log(5, 'DGFirstData: onNavigationStateChange: converted to deep link:', newLink);

                Linking.canOpenURL(newLink)
                    .then((supported) => {
                        if (supported) {
                            Config.log(5, 'DGFirstData: onNavigationStateChange: canOpenURL: Linking supported:', newLink);
                            return Linking.openURL(newLink)
                                .catch((err) => Config.log(1, 'DGFirstData: onNavigationStateChange: openURL: Linking error to [', newLink, ']:', err));
                            // .catch(() => null);
                        }
                        else {
                            Config.log(1, 'DGFirstData: onNavigationStateChange: canOpenURL: Not supported: ', newLink);
                        }
                    })
                    .catch((err) => Config.log(1, 'DGFirstData: onNavigationStateChange: canOpenURL: ERROR: [', newLink, ']:', err));

                return false;  // For when this function is called onShouldStartLoadWithRequest, to keep the webview from trying to continue loading.
            }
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
            Currency: 'KRW',
            SelectPayment: 'CRDT',
            TMode: 'MOB',
            LangType: 'ENG',
            BillType: '00',
            // CardSelect: '09',  // International
            CardSelect: '01:02:03:04:05:07:12',  // Cards are colon-delimited
            CcNameOnCard: newCustName,
            PhoneNO: newCustPhone,
            Email: newCustEmail,
            // SupportDate:
            EncodeType: 'U',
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
                    onNavigationStateChange={this.onNavigationStateChange}  // Android
                    startInLoadingState={true}
                    useWebKit={true}
                    nativeConfig={{ props: { webContentsDebuggingEnabled: true } }}
                // injectedJavaScript={jsCode}
                // onMessage={this.backFromWebView}  // Unfortunately not reliable for older browsers.
                />
                {/* </ErrorBoundary> */}
            </View>
        );
    }
}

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
