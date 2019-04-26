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

import { WebView } from "react-native-webview";

export default class DGWebView extends React.Component {

    webview = null;

    componentDidMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
    }

    componentWillUnmount() {
        this.backHandler.remove();
    }

    componentDidCatch(error, info) {
        Config.log(5, "DGWebView: componentDidCatch: error:", error, "info:", info);
    }

    handleBackPress = () => {  // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
        Config.log(1, "Profile: handleBackPress.");

        if (Config.exists('failure', this.props)) { this.props.failure(); }

        return true;  // Need this for the BackHandler to not propagate.
    }

    render() {
        return (
            <WebView
                // source={{ uri: 'https://www.google.com/' }}
                // source={{ uri: 'http://damogoapi.wcoding.com:8880/html/payResults.php' }}
                // source={{ uri: 'https://testpg.firstpay.co.kr/jsp/mobile.jsp', method: 'POST', body: paramsStr }}
                // onShouldStartLoadWithRequest={this.onNavigationStateChange}  // Not called on first load for Android
                // onNavigationStateChange={this.onNavigationStateChange}
                startInLoadingState={true}
                useWebKit={true}
                // sharedCookiesEnabled={true}
                // cacheEnabled={false}
                nativeConfig={nativeWebView}
                {...this.props}
                ref={(me) => { this.webview = me; }}
                style={[styles.webview, this.props.style]}
            />
        );
    }
}

let nativeWebView = undefined;
if (Platform.OS !== 'ios') {  // Android requires a custom WebView handler for errant Intent URI's.
    nativeWebView = {
        component: requireNativeComponent('RCTCustomWebView', DGWebView, WebView.extraNativeComponentConfig),
    }
}

const styles = StyleSheet.create({
    webview: {
        flex: 1,
        // width: '100%',
        width: Dimensions.get('window').width,
        // flexGrow: 1,
        // alignSelf: 'stretch',
        borderWidth: 5, borderColor: 'red',
    },
});