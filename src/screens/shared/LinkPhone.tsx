/* eslint-disable @typescript-eslint/no-unused-vars */
/*@ts-ignore*/
// WIP file, development paused for some time.
import React from 'react'
import {View} from 'react-native'
import firebase, {AuthCredential} from 'react-native-firebase'
import DGPhoneVerification from 'src/components/DGPhoneVerification'
import LoadingPopup from 'src/components/LoadingPopup'
import Config from 'src/config/Config'
import {MainStackScreenProps} from 'src/navigation'

type Props = MainStackScreenProps<'LinkPhone'>

const LinkPhoneScreen = ({navigation}: Props) => {
  const [loading, setLoading] = React.useState(false)
  const linkWithCredential = (creds: AuthCredential) => {
    var currUser = firebase.auth().currentUser
    Config.log(5, 'returned creds: ', creds)
    Config.log(5, 'current User: ', currUser)
    if (currUser) {
      currUser
        .linkWithCredential(creds)
        .then(newCreds => {
          Config.log(5, 'new creds here: ', newCreds)
          // return firebase.auth().signInWithCredential(newCreds.credential)
        })
        .catch(e => {
          Config.log(5, 'YAHA: ', e.code)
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
  Config.log(5, firebase.auth().currentUser)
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
