import React from 'react'
import {View, Alert} from 'react-native'

import {GoogleSignin} from '@react-native-community/google-signin'

import Config from './common/Config'
import Styles from './common/Styles'

import Analytics from 'appcenter-analytics'
import LoadingPopup from './common/LoadingPopup'
import ApiConn from './services/ApiConn'
import Notifications from './services/Notifications'
import firebase from 'react-native-firebase'
import {DrawerNavigationProp} from '@react-navigation/drawer'
import {DrawerNavParamList} from '../App'

type Props = {
  navigation: DrawerNavigationProp<DrawerNavParamList, 'Signout'>
}

type State = {
  refreshing: boolean
}

export default class SignOut extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)

    this.state = {
      refreshing: false // For spinner while logging out.
    }
  }

  componentDidMount() {
    try {
      Alert.alert(
        Config.i18n('signOutConfirmTitle'),
        Config.i18n('signOutConfirmText'),
        [
          {
            text: Config.i18n('alertCancel'),
            onPress: () => {
              Config.log(5, 'SignOut: componentDidMount: Cancelled.')
              this.props.navigation.goBack()
            },
            style: 'cancel'
          },
          {
            text: Config.i18n('signOutOK'),
            onPress: async () => {
              Config.log(5, 'SignOut: componentDidMount: Signing out!')

              this.setState({refreshing: true})

              try {
                Notifications.unsubscribeFromFavorites()
                await Promise.all([
                  ApiConn.logout(),
                  Config.logout(),
                  GoogleSignin.signOut(),
                  firebase.auth().signOut()
                ])
                // await GoogleSignin.revokeAccess();
                // await GoogleSignin.signOut();
              } catch (error) {
                Analytics.trackEvent('ERROR', {
                  'componentDidMount: Signing out': JSON.stringify(error)
                })
                Config.log(
                  1,
                  'SignOut: componentDidMount: Signing out: ERROR:',
                  error
                )
              }

              this.setState({refreshing: false})

              // Config.log(5, "SignOut: componentDidMount: Config.mainNavigation:", Config.mainNavigation)

              // This redirects okay, but does not reset the stack. Boo.
              // const resetAction = Config.mainNavigation.reset({
              //     index: 0,
              //     actions: [Config.mainNavigation.navigate({ routeName: 'Login' })],
              // });
              // Config.mainNavigation.dispatch(resetAction);

              // This one works.
              this.props.navigation.navigate('Splash')
            }
          }
        ],
        {cancelable: false}
      )
    } catch (e) {
      Analytics.trackEvent('ERROR', {
        'componentDidMount: Signing out': JSON.stringify(e)
      })
      Config.log(1, 'SignOut: componentDidMount: CATCH: e:', e)
    }
  }

  render() {
    let loadingIcon = null
    if (this.state.refreshing) {
      loadingIcon = <LoadingPopup />
    }

    return (
      <View
        style={{
          flex: 1,
          paddingTop: 100,
          alignItems: 'center',
          backgroundColor: Styles.colors.backgroundWhite
        }}>
        {loadingIcon}
      </View>
    )
  }
}
