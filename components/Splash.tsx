import React, {useEffect} from 'react'
import {StyleSheet, View, Alert} from 'react-native'
import Analytics from 'appcenter-analytics'
import Config from './common/Config'
import Styles from './common/Styles'
import ApiConn from './services/ApiConn'
import SplashScreenSvg from '../assets/svgs/splashScreen.svg'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from '../App'

type SplashNavigation = StackNavigationProp<MainStackParamList, 'Splash'>

type Props = {
  navigation: SplashNavigation
}

const moveTo = (
  nextScreen: 'Carousel' | 'HomeNav' | 'Login',
  navigation: SplashNavigation
) => {
  Config.log(3, 'Splash: moveTo: nextScreen:', nextScreen)

  // Go to the next page. However, don't make it possible to come back to the splash screen.
  navigation.navigate(nextScreen)
  // }, 500);
}

export default (props: Props) => {
  useEffect(() => {
    ;(async () => {
      Config.log(3, 'Splash: componentDidMount.')

      let sessionToken: string | undefined

      // Just catching Config errors -- go to Carousel on errors.
      try {
        sessionToken = await Config.initializeConfig() // Let the app start getting stuff...
      } catch (err) {
        Analytics.trackEvent('ERROR', {
          'Splash componentDidMount: InitializeConfig': JSON.stringify(err)
        })
        Config.log(1, 'Splash: componentDidMount: INIT ERROR:', err)
        moveTo('Carousel', props.navigation)
      }

      // If user has a session_token, but the getProfile failed, it's probably a token problem. Go back to login.
      try {
        if (sessionToken !== null && sessionToken !== '') {
          // See if there's already a sessionToken.
          Config.log(
            5,
            'Splash: componentDidMount: sessionToken:',
            sessionToken
          )

          const custData = await ApiConn.checkinAndGetProfile() // Get profile data. Also checks session on backend.
          Config.log(5, 'Splash: componentDidMount: custData:', custData)

          // See if profile cust names match up. Shallow test for session.
          Config.profile = custData // Set the cust data into Config.

          ApiConn.getStores()

          await ApiConn.loadFavorites() // Load the user favorites.
          // if (await ApiConn.checkLatestNews()) {
          // await ApiConn.loadNews();
          // }
          // this.props.navigation.navigate("MainDrawer");  // If all is good, lets just jump to the main screen!
          moveTo('HomeNav', props.navigation)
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

      moveTo('Carousel', props.navigation) // All is good -- probably first launch.
      // this.moveTo("Login") // For testing
    })()
  }, [])
  Config.log(5, 'Splash: render.')

  return (
    <View style={styles.mainContainer}>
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
    color: Styles.colors.textWhite
  }
})
