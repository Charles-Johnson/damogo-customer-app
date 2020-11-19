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
  Platform,
  Animated
} from 'react-native'
import Analytics from 'appcenter-analytics'
import Config, {AppVersionStatus} from 'src/config/Config'
import Styles from 'src/config/Styles'
import ApiConn from 'src/services/ApiConn'
import SplashScreenSvg from 'assets/svgs/splashScreen.svg'
import {CommonActions} from '@react-navigation/native'
import {TouchableOpacity} from 'react-native-gesture-handler'
import {MainStackScreenProps} from 'src/navigation'
import CodePush from 'react-native-code-push'
import DGText from 'src/damogo-ui/DGText'
import {SimpleKey} from 'src/config/Lang'

type Props = MainStackScreenProps<'Splash'>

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

  let [progress] = useState(new Animated.Value(0))
  const setAnimatedProgress = (toValue: number) => {
    Animated.timing(progress, {
      toValue,
      duration: 200
    }).start()
  }
  let [progressMessage, setProgressMessage] = useState<SimpleKey>(
    'progressCheckingForUpdate'
  )
  const syncStatusChangeCallback = (statusCode: number) => {
    Config.log(5, 'statusCode', statusCode)
    switch (statusCode) {
      case 0:
        // UP_TO_DATE 100%
        setAnimatedProgress(100)
        setProgressMessage('progressUpToDate')
        return
      case 1:
        // UPDATE_INSTALLED 100%
        setAnimatedProgress(100)
        setProgressMessage('progressInstalledRestarting')
        return
      case 2:
        // UPDATE_IGNORED 100%
        return
      case 3:
        // UNKNOWN_ERROR
        Analytics.trackEvent('ERROR', {
          syncStatusChangeCallback: 'UNKNOWN_ERROR'
        })
        return
      case 4:
        // SYNC_IN_PROGRESS
        return
      case 5:
        // CHECKING_FOR_UPDATE 10%
        setAnimatedProgress(10)
        setProgressMessage('progressCheckingForUpdate')
        return
      case 6:
        // AWAITING_USER_ACTION
        return
      case 7:
        // DOWNLOADING_PACKAGE
        setProgressMessage('progressDownloadingPackage')
        return
      case 8:
        // INSTALLING_UPDATE 70% immidiately restarts the app
        setProgressMessage('progressInstalledRestarting')
        return
    }
  }
  const downloadProgressCallback = ({
    receivedBytes,
    totalBytes
  }: {
    receivedBytes: number
    totalBytes: number
  }) => {
    if ((receivedBytes / totalBytes) * 100 >= 80) {
      setProgressMessage('progressInstalledRestarting')
    } else if ((receivedBytes / totalBytes) * 100 >= 60) {
      setProgressMessage('progressDownloadedInstalling')
    }
    setAnimatedProgress((receivedBytes / totalBytes) * 100)
  }

  useEffect(() => {
    identifyNextScreen()
  }, [])

  const moveTo = (
    nextScreen: 'Carousel' | 'Login' | 'HomeScreen',
    navigation: Props['navigation']
  ) => {
    if (!show.current) {
      Config.log(3, 'Splash: moveTo: nextScreen:', nextScreen)

      // Go to the next page. However, don't make it possible to come back to the splash screen.
      setTimeout(() => {
        navigation.dispatch(
          CommonActions.reset({index: 1, routes: [{name: nextScreen}]})
        )
      }, 300)
    }
  }
  const codePushAndLogin = async () => {
    // Check app for updates before moving
    let sessionToken: string | undefined

    CodePush.sync(
      {
        installMode: CodePush.InstallMode.IMMEDIATE, // Default is CodePush.InstallMode.ON_NEXT_RESTART
        mandatoryInstallMode: CodePush.InstallMode.IMMEDIATE // Default is CodePush.InstallMode.IMMEDIATE
      },
      syncStatusChangeCallback,
      downloadProgressCallback
    ).then(async statusCode => {
      Config.log(5, 'statusCode', statusCode)
      if (statusCode === 0 || statusCode === 1) {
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
            Config.log(
              5,
              'Splash: componentDidMount: sessionToken:',
              sessionToken
            )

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
            'Splash componentDidMount: checkinAndGetProfile': JSON.stringify(
              err
            )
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
    })
  }
  const identifyNextScreen = async (skipVersionCheck?: boolean) => {
    let versionStatus: AppVersionStatus | undefined
    Config.log(3, 'Splash: componentDidMount.')

    if (!skipVersionCheck) {
      try {
        versionStatus = await Config.getVersionStatus() // Let the app start getting stuff...
        // versionStatus = 'NEED_UPDATING' // Let the app start getting stuff...
        setVersionStatus(versionStatus)
        if (versionStatus === 'NEED_UPDATING' || versionStatus === 'OPTIONAL') {
          show.current = true
        } else {
          codePushAndLogin()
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
    } else {
      codePushAndLogin()
    }
  }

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
      <View style={{alignItems: 'center'}}>
        <DGText>{Config.i18n(progressMessage)}</DGText>
        <View style={styles.progressWrapper}>
          <Animated.View
            style={[
              {
                width: progress.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%']
                })
              },
              styles.animatedProgress
            ]}
          />
        </View>
      </View>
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
  },
  progressWrapper: {
    width: Dimensions.get('screen').width * 0.8,
    backgroundColor: Styles.colors.whiteCreamy,
    height: 5,
    borderRadius: 5,
    marginTop: 8
  },
  animatedProgress: {
    backgroundColor: Styles.colors.pantone299c,
    height: 5,
    borderRadius: 5
  }
})
