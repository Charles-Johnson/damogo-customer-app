/* eslint-disable @typescript-eslint/no-unused-vars */
/*@ts-ignore*/
// WIP file, development paused for some time.
import {StackNavigationProp} from '@react-navigation/stack'
import React from 'react'
import {Dimensions, View} from 'react-native'
import firebase, {AuthCredential} from 'react-native-firebase'
import DGPhoneVerification from 'src/components/DGPhoneVerification'
import LoadingPopup from 'src/components/LoadingPopup'
import {MainStackParamList} from 'src/navigation'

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
