import firebase from 'react-native-firebase'
import React, {useEffect, useState} from 'react'
import {Alert, Text, View, StyleSheet, ActivityIndicator} from 'react-native'
import {GoogleSignin, statusCodes} from '@react-native-community/google-signin'
import ProviderButton from './ProviderButton'
import {getProviderButtonTitle} from '../utils/firebaseUtils'
import ApiConn from '../services/ApiConn'
import Config from '../components/Config'
import Analytics from 'appcenter-analytics'
import GoogleSVG from '../../assets/svgs/google.svg'
const PROVIDER_ID = 'google.com'

interface Props {
  onDone: () => void
}

function Google({onDone}: Props) {
  const [loading, setLoading] = useState(false)
  const user = firebase.auth().currentUser
  const {isOnlyProvider, variant} = getProviderButtonTitle(user, PROVIDER_ID)

  async function handleGoogle() {
    if (!loading) {
      setLoading(true)

      try {
        await GoogleSignin.hasPlayServices()

        if (variant === 'UNLINK' && user) {
          await user.unlink(PROVIDER_ID)
        } else {
          await GoogleSignin.signIn()
          const {accessToken, idToken} = await GoogleSignin.getTokens()

          const credential = firebase.auth.GoogleAuthProvider.credential(
            idToken,
            accessToken
          )

          if (variant === 'LINK' && user) {
            await user.linkWithCredential(credential)
          } else if (variant === 'SIGN_IN') {
            const firebaseUserCredential = await firebase
              .auth()
              .signInWithCredential(credential)
            var idTokenResult = await firebaseUserCredential.user.getIdTokenResult() // Get idTokenResult so we can check claim. Otherwise, idToken is fine.
            ApiConn.loginCheck(idTokenResult.token)
              .then(() => {
                ApiConn.loginRequest(idTokenResult.token).then(
                  async sessionReceived => {
                    try {
                      if (
                        sessionReceived !== null &&
                        sessionReceived.session_id
                      ) {
                        // Assume successful login.
                        await Config.setToStorage(
                          'sessionToken',
                          sessionReceived.session_id
                        ) // Save the session_id to use later.
                        var profileData = await ApiConn.checkinAndGetProfile()
                        if (Config.setAppData(profileData)) {
                          ApiConn.getStores()
                          await ApiConn.loadFavorites() // Load the user favorites.
                          onDone()
                        } else {
                          setLoading(false)
                          throw {message: 'Could not determine user.'}
                        }
                      } else {
                        // User exists, but the login already exists?
                        setLoading(false)
                        Alert.alert(
                          Config.i18n('alertAlreadyRegisteredTitle'),
                          Config.i18n(
                            'alertAlreadyRegisteredText',
                            sessionReceived.message
                          )
                        )
                      }
                    } catch (err) {
                      Alert.alert(
                        Config.i18n('alertLoginErrorTitle'),
                        Config.i18n('alertLoginErrorText')
                      )
                      setLoading(false)
                      Config.log(
                        5,
                        'Google: loginCheck: loginRequest: CATCH:',
                        err
                      )
                      Analytics.trackEvent('ERROR', {
                        'Sign In with Google': JSON.stringify(err)
                      })
                    }
                  }
                )
              })
              .catch(error => {
                Alert.alert(
                  Config.i18n('alertLoginErrorTitle'),
                  Config.i18n('alertLoginErrorText')
                )
                setLoading(false)
                Config.log(5, 'Google: loginCheck: loginRequest: CATCH:', error)
                Analytics.trackEvent('ERROR', {
                  'Sign In with Google': JSON.stringify(error)
                })
              })
          }
        }
      } catch (error) {
        switch (error.code) {
          case statusCodes.SIGN_IN_CANCELLED:
            return Alert.alert('Google Auth Canceled')
          case statusCodes.IN_PROGRESS:
            return Alert.alert('Google Auth Already In Progress')
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            return Alert.alert('Google Auth Requires Play Services')
          default:
            Alert.alert('Google Auth Error', error.message)
        }
      } finally {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    GoogleSignin.configure({
      //   scopes: ['profile', 'email'],
      webClientId:
        '970232425845-uf1ksjeapbfqul5s63scbuttlgmpl7d6.apps.googleusercontent.com',
      forceConsentPrompt: false
    })
  }, [])

  if (isOnlyProvider) {
    return null
  }

  return (
    <View style={styles.bodyGroup}>
      <ProviderButton onPress={handleGoogle}>
        {!loading ? <GoogleSVG /> : <ActivityIndicator />}
      </ProviderButton>
      <Text>Google</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  bodyGroup: {
    flexDirection: 'column',
    // backgroundColor: 'red',
    alignItems: 'center'
  }
})

export default Google
