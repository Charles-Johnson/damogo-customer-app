import React, {ErrorInfo} from 'react'
import {
  BackHandler,
  StyleSheet,
  Dimensions,
  requireNativeComponent,
  Platform,
  NativeEventSubscription,
  StyleProp,
  ViewStyle
} from 'react-native'

import Config from '../config/Config'

import {WebView, WebViewProps} from 'react-native-webview'
import {WebViewNativeConfig} from 'react-native-webview/lib/WebViewTypes'

type Props = {
  failure: () => void
  style?: StyleProp<ViewStyle>
} & Partial<WebViewProps>

export default class DGWebView extends React.Component<Props> {
  webview: null | WebView = null
  backHandler?: NativeEventSubscription
  componentDidMount() {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackPress
    )
  }

  componentWillUnmount() {
    this.backHandler && this.backHandler.remove()
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    Config.log(5, 'DGWebView: componentDidCatch: error:', error, 'info:', info)
  }

  handleBackPress = () => {
    // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
    Config.log(1, 'Profile: handleBackPress.')

    if (this.props.failure) {
      this.props.failure()
    }

    return true // Need this for the BackHandler to not propagate.
  }

  render() {
    // Adding meta tags to prevent auto-zooming, which is making some bank websites wonky. Their on-screen keyboards appear dynamically, so are not sized for the devices.
    // const jsCodeString = `const meta = document.createElement('meta'); meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0'); meta.setAttribute('name', 'viewport'); document.getElementsByTagName('head')[0].appendChild(meta);`;
    const jsCodeString =
      "const meta = document.createElement('meta'); meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0'); meta.setAttribute('name', 'viewport'); document.getElementsByTagName('head')[0].appendChild(meta);"
    // const jsCodeString = '';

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
        injectedJavaScript={jsCodeString}
        nativeConfig={nativeWebView}
        {...this.props}
        ref={me => {
          this.webview = me
        }}
        style={[styles.webview, this.props.style]}
      />
    )
  }
}

let nativeWebView: WebViewNativeConfig | undefined
if (Platform.OS !== 'ios') {
  // Android requires a custom WebView handler for errant Intent URI's.
  nativeWebView = {
    component: requireNativeComponent(
      'RCTCustomWebView',
      // @ts-ignore
      DGWebView,
      // @ts-ignore
      WebView.extraNativeComponentConfig
    )
  }
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    // width: '100%',
    width: Dimensions.get('window').width
    // flexGrow: 1,
    // alignSelf: 'stretch',
  }
})
