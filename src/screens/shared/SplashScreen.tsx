import React, {useEffect, useState, useRef} from 'react'
import {
  StyleSheet,
  View,
  Alert,
  Text,
  Modal,
  SafeAreaView,
  Dimensions,
  Linking,
  Platform
} from 'react-native'
import Analytics from 'appcenter-analytics'
import Config, {AppVersionStatus} from 'src/config/Config'
import Styles from 'src/config/Styles'
import ApiConn from 'src/services/ApiConn'
import SplashScreenSvg from 'assets/svgs/splashScreen.svg'
import {StackNavigationProp} from '@react-navigation/stack'
import {CommonActions} from '@react-navigation/native'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import {TouchableOpacity} from 'react-native-gesture-handler'

type SplashNavigation = StackNavigationProp<MainStackParamList, 'Splash'>
type SplashRoute = RouteProp<MainStackParamList, 'Splash'>

type Props = {
  navigation: SplashNavigation
  route: SplashRoute
}

const gotoLink = () => {
  Linking.openURL(
    Platform.OS === 'ios'
      ? 'https://apps.apple.com/us/app/damogo/id1460679727'
      : 'https://play.google.com/store/apps/details?id=com.damogocust'
  )
}
export default (props: Props) => {
  const show = useRef(false)
  let [status, setVersionStatus] = useState<AppVersionStatus | undefined>()

  const moveTo = (
    nextScreen: 'Carousel' | 'Login' | 'HomeScreen',
    navigation: SplashNavigation
  ) => {
    if (!show.current) {
      Config.log(3, 'Splash: moveTo: nextScreen:', nextScreen)

      // Go to the next page. However, don't make it possible to come back to the splash screen.
      navigation.dispatch(
        CommonActions.reset({index: 1, routes: [{name: nextScreen}]})
      )
    }
  }
  const identifyNextScreen = async (skipVersionCheck?: boolean) => {
    let versionStatus: AppVersionStatus | undefined
    // eslint-disable-next-line prettier/prettier
    Config.log(3, 'Splash: componentDidMount.')

    let sessionToken: string | undefined
    if (!skipVersionCheck) {
      try {
        versionStatus = await Config.getVersionStatus() // Let the app start getting stuff...
        setVersionStatus(versionStatus)
        if (versionStatus === 'NEED_UPDATING' || versionStatus === 'OPTIONAL') {
          show.current = true
        }
      } catch (err) {
        Analytics.trackEvent('ERROR', {
          'Splash componentDidMount: getVersionStatus': JSON.stringify(err)
        })
        Config.log(
          1,
          'Splash: componentDidMount: getVersionStatusT ERROR:',
          err
        )
      }
    }
    // Just catching Config errors -- go to Carousel on errors.
    try {
      sessionToken = await Config.initializeConfig() // Let the app start getting stuff...
    } catch (err) {
      Analytics.trackEvent('ERROR', {
        'Splash componentDidMount: InitializeConfig': JSON.stringify(err)
      })
      Config.log(1, 'Splash: componentDidMount: INIT ERROR:', err)
      if (props.route.params && props.route.params.skipCarousel) {
        moveTo('Login', props.navigation)
      } else {
        moveTo('Carousel', props.navigation)
      }
    }

    // If user has a session_token, but the getProfile failed, it's probably a token problem. Go back to login.
    try {
      if (sessionToken !== null && sessionToken !== '') {
        // See if there's already a sessionToken.
        Config.log(5, 'Splash: componentDidMount: sessionToken:', sessionToken)

        const custData = await ApiConn.checkinAndGetProfile() // Get profile data. Also checks session on backend.
        Config.log(5, 'Splash: componentDidMount: custData:', custData)

        // See if profile cust names match up. Shallow test for session.
        Config.profile = custData // Set the cust data into Config.

        // ApiConn.getStores()

        await ApiConn.loadFavorites() // Load the user favorites.

        moveTo('HomeScreen', props.navigation)
        return // Short-circuit return.
      }
    } catch (err) {
      Analytics.trackEvent('ERROR', {
        'Splash componentDidMount: checkinAndGetProfile': JSON.stringify(err)
      })
      Config.log(1, 'Splash: componentDidMount: CATCH: err:', err)
      try {
        const jsonObj = JSON.parse(err)
        if (jsonObj !== null && jsonObj.status === 'ERR_06') {
          Alert.alert(
            Config.i18n('alertSessionErrorTitle'),
            Config.i18n('alertSessionErrorText')
          )
          moveTo('Login', props.navigation)
          return // Short-circuit return.
        }
      } catch (e) {
        Config.log(
          1,
          'Splash: componentDidMount: CATCH: JSON.parse: CATCH: err:',
          e
        )
      }
    }
    if (props.route.params && props.route.params.skipCarousel) {
      moveTo('Login', props.navigation)
    } else {
      moveTo('Carousel', props.navigation)
    }
  }
  useEffect(() => {
    identifyNextScreen()
  }, [])
  Config.log(5, 'Splash: render.')

  return (
    <View style={styles.mainContainer}>
      <Modal
        animationType="fade"
        transparent={true}
        visible={status === 'NEED_UPDATING' || status === 'OPTIONAL'}>
        <SafeAreaView style={{alignItems: 'center'}}>
          <View style={styles.modal}>
            <Text style={styles.updateWarning}>
              {Config.i18n('updateAppPrompt')}
            </Text>
            <Text style={[styles.updateWarning, styles.newVersion]}>
              {Config.i18n('newVersionAvailable')}
            </Text>
            <TouchableOpacity
              onPress={() => {
                gotoLink()
              }}
              style={styles.updateBtn}>
              <Text style={styles.updateBtnText}>
                {Config.i18n('updateText')}
              </Text>
            </TouchableOpacity>
            {status === 'OPTIONAL' && (
              <TouchableOpacity
                onPress={() => {
                  show.current = false
                  setVersionStatus(undefined)
                  identifyNextScreen(true)
                }}
                style={styles.updateBtn}>
                <Text style={styles.updateBtnText}>
                  {Config.i18n('skipText')}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </SafeAreaView>
      </Modal>
      <SplashScreenSvg />
    </View>
  )
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#15B9FF'
  },
  centerSection: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  centerImage: {
    height: 60,
    width: 200
  },
  centerText: {
    fontWeight: '700',
    // letterSpacing: 15,
    lineHeight: 20,
    color: Styles.colors.textWhiteCreamy
  },
  modal: {
    width: '70%',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginTop: Dimensions.get('screen').height / 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5
  },
  updateWarning: {textAlign: 'center', color: 'red', fontSize: 20},
  newVersion: {fontSize: 15, marginTop: 5, color: Styles.colors.blueMed2},
  updateBtn: {
    backgroundColor: Styles.colors.blueMed2,
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginTop: 15,
    borderRadius: 10,
    minWidth: 100
  },
  updateBtnText: {
    textAlign: 'center',
    color: '#fff'
  }
})
