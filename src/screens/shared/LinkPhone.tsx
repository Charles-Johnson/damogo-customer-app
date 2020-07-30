/* eslint-disable @typescript-eslint/no-unused-vars */
/*@ts-ignore*/
// WIP file, development paused for some time.
import React from 'react'
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Dimensions,
  TextStyle,
  Linking,
  ViewStyle,
  ActivityIndicator
} from 'react-native'

import Analytics from 'appcenter-analytics'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import LoadingPopup from 'src/components/LoadingPopup'
import DGText from 'src/components/DGText'
import DGLanguageToggle from 'src/components/DGLanguageToggle'
import ApiConn from 'src/services/ApiConn'
import DGPhoneVerification from 'src/components/DGPhoneVerification'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import Disclaimer from 'src/damogo-ui/Disclaimer'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {useSafeArea} from 'react-native-safe-area-context'
// import Facebook from '../../../assets/svgs/facebook.svg'
// import Google from '../../../assets/svgs/google.svg'
import DGSubtitle from '../../components/DGSubtitle'
import Google from '../../auth/Google'
import Facebook from '../../auth/Facebook'
// import Email from './auth/Email'
const {height} = Dimensions.get('window')
import {CommonActions} from '@react-navigation/native'
import firebase, {RNFirebase, AuthCredential} from 'react-native-firebase'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {CompositeNavigationProp} from '@react-navigation/native'
import {RouteProp} from '@react-navigation/native'

interface iProps {
  navigation: StackNavigationProp<MainStackParamList, 'LinkPhone'>
}
const LinkPhoneScreen = ({navigation}: iProps) => {
  const [loading, setLoading] = React.useState(false)
  const linkWithCredential = (creds: AuthCredential) => {
    var currUser = firebase.auth().currentUser
    console.log('returned creds: ', creds)
    console.log('current User: ', currUser)
    if (currUser) {
      currUser
        .linkWithCredential(creds)
        .then(newCreds => {
          console.log('new creds here: ', newCreds)
          // return firebase.auth().signInWithCredential(newCreds.credential)
        })
        .catch(e => {
          console.log('YAHA: ', e.code)
          if (
            e.message.indexOf(
              'credential is already associated with a different user account'
            ) !== 0
          ) {
            firebase
              .auth()
              .signInWithCredential(creds)
              .then(response => {
                response.user.delete().then(() => {
                  navigation.replace('SignOut', {forceLogOut: true})
                })
              })
              .catch(error => {
                console.error('ERROR SIGNING IN: ', error)
              })
          }
        })
    }
  }
  console.log(firebase.auth().currentUser)
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      {!loading ? (
        <DGPhoneVerification
          onDone={linkWithCredential}
          setLoading={setLoading}
          linking={true}
        />
      ) : (
        <LoadingPopup />
      )}
    </View>
  )
}

export default LinkPhoneScreen
