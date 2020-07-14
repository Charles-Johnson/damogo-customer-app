import React from 'react'
import {View, Alert, StyleSheet} from 'react-native'

import {GoogleSignin} from '@react-native-community/google-signin'

import Config from 'src/config/Config'
import Styles from 'src/config/Styles'

import Analytics from 'appcenter-analytics'
import LoadingPopup from 'src/components/LoadingPopup'
import ApiConn from 'src/services/ApiConn'
import Notifications from 'src/services/Notifications'
import firebase from 'react-native-firebase'
import {StackNavigationProp} from '@react-navigation/stack'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {CommonActions} from '@react-navigation/native'
import {RouteProp} from '@react-navigation/native'

type Props = {
  navigation: CompositeNavigationProp<
    StackNavigationProp<MainStackParamList, 'SignOut'>,
    CompositeNavigationProp<
      BottomTabNavigationProp<DamogoTabNavParamList>,
      StackNavigationProp<MainStackParamList>
    >
  >
  route: SignOutRoute
}
type SignOutRoute = RouteProp<MainStackParamList, 'SignOut'>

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

  async componentDidMount() {
    if (this.props.route.params && this.props.route.params.forceLogOut) {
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
        Config.log(1, 'SignOut: componentDidMount: Signing out: ERROR:', error)
      }

      // This one works.
      // this.props.navigation.navigate('Login')
      this.props.navigation.dispatch(
        CommonActions.reset({
          index: 1,
          routes: [{name: 'Splash', params: {skipCarousel: true}}]
        })
      )
    } else {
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

                // This one works.
                // this.props.navigation.navigate('Login')
                this.props.navigation.dispatch(
                  CommonActions.reset({index: 1, routes: [{name: 'Splash'}]})
                )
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
  }

  render() {
    let loadingIcon = null
    if (this.state.refreshing) {
      loadingIcon = <LoadingPopup />
    }

    return <View style={styles.mainContainer}>{loadingIcon}</View>
  }
}
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingTop: 100,
    alignItems: 'center',
    backgroundColor: Styles.colors.backgroundWhite
  }
})
