import React from 'react';
import {
    View,
    WebView,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

// import Config from './Config';
import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';

import ApiConn from '../services/ApiConn';

export default class DGFavorites extends React.Component {
    componentDidMount() {

    }

    render() {
        let paramsObj = {
            PayMethod: "CARD",  // REQUIRED
            GoodsCnt: "1",  // REQUIRED
            GoodsName: "Test+product",  // REQUIRED
            Amt: "1000",  // REQUIRED
            Moid: "mnoid1234567890",
            MID: "testpay01m",  // REQUIRED
            ReturnURL: "https%3A%2F%2Fpg.innopay.co.kr%2Fpay%2FreturnPay.jsp",  // REQUIRED
            // ResultYN: "N",
            // RetryURL: "https%3A%2F%2Fpg.innopay.co.kr%2Fpay%2FreturnPay.jsp",
            // mallUserID: "mn_test",
            BuyerName: "mn_John",  // REQUIRED
            BuyerTel: "012345678",  // REQUIRED
            BuyerEmail: "gun1%40infinisoft.co.kr",  // REQUIRED
            // OfferingPeriod: "2016.1.25+%7E+2016.5.25",
            EncodingType: "utf-8",
            FORWARD: "N",  // REQUIRED
            ediDate: "20190130164704",  // REQUIRED
            MerchantKey: "Ma29gyAFhvv%2F%2Be4%2FAHpV6pISQIvSKziLIbrNoXPbRS5nfTx2DOs8OJve%2BNzwyoaQ8p9Uy1AN4S1I0Um5v7oNUg%3D%3D",  // REQUIRED
            EncryptData: "NDFhOTA5NTViMGNmNTdhOGEyYWM3ZTU1MTBiMzM0ODQ%3D",  // REQUIRED
            MallIP: "127.0.0.1",  // REQUIRED
            UserIP: "127.0.0.1",  // REQUIRED
            MallResultFWD: "N",  // REQUIRED
            device: "pc",  // REQUIRED
            // BrowserType: "",
            // MallReserved: "",
            // SUB_ID: "",
            // BuyerPostNo: "",
            // BuyerAddr: "",
            // BuyerAuthNum: "",
            // ParentEmail: "",
        }

        return (
            <View style={styles.wrapper}>
                <WebView
                    source={{ uri: 'http://sportforlio.com/' }}
                    style={styles.webview}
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