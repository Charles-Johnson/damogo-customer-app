import firebase from 'react-native-firebase'
import React, {useState} from 'react'
import {Alert, View, StyleSheet, Text, ActivityIndicator} from 'react-native'
import {AccessToken, LoginManager} from 'react-native-fbsdk'
import ProviderButton from './ProviderButton'
import {getProviderButtonTitle} from '../utils/firebaseUtils'
import ApiConn from '../services/ApiConn'
import Config from '../components/Config'
import Analytics from 'appcenter-analytics'
import FacebookSVG from '../../assets/svgs/facebook.svg'
const PROVIDER_ID = 'facebook.com'

interface Props {
  onDone: () => void
}

function Facebook({onDone}: Props) {
  const [loading, setLoading] = useState(false)
  const user = firebase.auth().currentUser
  const {isOnlyProvider, variant} = getProviderButtonTitle(user, PROVIDER_ID)

  async function handleFacebook() {
    if (!loading) {
      setLoading(true)
      try {
        if (variant === 'UNLINK' && user) {
          await user.unlink(PROVIDER_ID)
        } else {
          const {isCancelled} = await LoginManager.logInWithPermissions([
            'public_profile',
            'email'
          ])

          if (isCancelled) {
            Alert.alert('Facebook Auth Canceled')
          } else {
            const result = await AccessToken.getCurrentAccessToken()
            if (!result) {
              throw new Error('No Access Token was returned from Facebook SDK.')
            }

            const {accessToken} = result

            const credential = firebase.auth.FacebookAuthProvider.credential(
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
                  Config.log(
                    5,
                    'Google: loginCheck: loginRequest: CATCH:',
                    error
                  )
                  Analytics.trackEvent('ERROR', {
                    'Sign In with Google': JSON.stringify(error)
                  })
                })
            }
          }
        }
      } catch (error) {
        Alert.alert('Facebook Auth Error', error.message)
      } finally {
        setLoading(false)
      }
    }
  }

  if (isOnlyProvider) {
    return null
  }

  return (
    <View style={localStyles.bodyGroup}>
      <ProviderButton onPress={handleFacebook}>
        {!loading ? <FacebookSVG /> : <ActivityIndicator />}
      </ProviderButton>
      <Text>Facebook</Text>
    </View>
  )
}
const localStyles = StyleSheet.create({
  bodyGroup: {
    flexDirection: 'column',
    // backgroundColor: 'red',
    alignItems: 'center'
  }
})

export default Facebook
