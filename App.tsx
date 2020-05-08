import React, {Component} from 'react'
import {YellowBox, StatusBar, Text, TextStyle} from 'react-native'
import {NavigationContainer} from '@react-navigation/native'
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context'
import {createStackNavigator} from '@react-navigation/stack'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {createDrawerNavigator} from '@react-navigation/drawer'

import Config from './components/common/Config'
import Styles from './components/common/Styles'

// For MainStack
import Splash from './components/Splash'
import Carousel from './components/Carousel'
import Login from './components/Login'
import EmailLogin from './components/EmailLogin'
import Signup from './components/Signup'
import {SideDrawer} from './components/SideDrawer' // MainDrawer
import StoreOffers, {Navigation} from './components/StoreOffers'
import OfferDetail from './components/OfferDetail'
import DGFirstData from './components/common/DGFirstData'

// For MainDrawer
import Profile from './components/Profile'
import Settings from './components/Settings'
import CustomerSupport from './components/CustomerSupport'
import HowToUse from './components/HowToUse'
import Faq from './components/Faq'
import AboutDamogo from './components/About'
import SignOut from './components/SignOut'

// For HomeNav
import AllStoresList from './components/AllStoresList'
import StoresMap from './components/StoresMap'
import AllFavorites from './components/AllFavorites'
import AllReceipts from './components/AllReceipts'

import Notifications from './components/services/Notifications'
// import codePush from 'react-native-code-push'
import StoreListActive from './assets/svgs/stores-list-fill.svg'
import StoreListInactive from './assets/svgs/stores-list-line.svg'
import FavouriteActive from './assets/svgs/heart-fill.svg'
import FavouriteInactive from './assets/svgs/heart-line.svg'
import MapActive from './assets/svgs//map-pin-fill.svg'
import MapInactive from './assets/svgs/map-pin-line.svg'
import StoreActive from './assets/svgs/store-fill.svg'
import StoreInactive from './assets/svgs/store-line.svg'
import MoreIcon from './assets/svgs/more-fill.svg'

YellowBox.ignoreWarnings([
  'Remote debugger is in a background tab' // This one is just annoying.
])

export default class App extends Component {
  componentDidMount() {
    Notifications.startListeners()
  }

  componentWillUnmount() {
    Notifications.stopListeners()
  }
  // codePushStatusDidChange(status: CodePush.SyncStatus) {
  //   switch (status) {
  //     case codePush.SyncStatus.CHECKING_FOR_UPDATE:
  //       console.log('Checking for updates.')
  //       break
  //     case codePush.SyncStatus.DOWNLOADING_PACKAGE:
  //       console.log('Downloading package.')
  //       break
  //     case codePush.SyncStatus.INSTALLING_UPDATE:
  //       console.log('Installing update.')
  //       break
  //     case codePush.SyncStatus.UP_TO_DATE:
  //       console.log('Up-to-date.')
  //       break
  //     case codePush.SyncStatus.UPDATE_INSTALLED:
  //       console.log('Update installed.')
  //       break
  //   }
  // }

  render() {
    Config.log(5, 'App: render.')
    return (
      <SafeAreaProvider>
        <StatusBar
          backgroundColor={Styles.colors.medBlue1}
          barStyle={'light-content'}
        />
        <NavigationContainer>
          <MainStack.Navigator initialRouteName="Splash">
            <MainStack.Screen name="Splash" component={Splash} />
            {Config.sessionToken || (
              <MainStack.Screen name="Carousel" component={Carousel} />
            )}
            {Config.sessionToken || (
              <MainStack.Screen name="Login" component={Login} />
            )}
            {Config.sessionToken || (
              <MainStack.Screen name="EmailLogin" component={EmailLogin} />
            )}
            {Config.sessionToken || (
              <MainStack.Screen name="Signup" component={Signup} />
            )}
            <MainStack.Screen name="HomeNav" component={HomeNav} />
            <MainStack.Screen name="MainDrawer" component={MainDrawer} />
            <MainStack.Screen name="StoreOffers" component={StoreOffers} />
            <MainStack.Screen name="OfferDetail" component={OfferDetail} />
            <MainStack.Screen name="DGFirstData" component={DGFirstData} />
          </MainStack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    )
  }
}

export const safeAreaify = (screen: JSX.Element): JSX.Element => (
  <SafeAreaView style={{flex: 1, backgroundColor: Styles.colors.medBlue1}}>
    {screen}
  </SafeAreaView>
)

const TabNav = createBottomTabNavigator()

const HomeNav = () => (
  <TabNav.Navigator>
    <TabNav.Screen name="AllStoresList" component={AllStoresList} />
    <TabNav.Screen name="StoresMap" component={StoresMap} />
    <TabNav.Screen name="AllFavorites" component={AllFavorites} />
    <TabNav.Screen name="AllReceipts" component={AllReceipts} />
    <TabNav.Screen name="More" component={() => null} />
  </TabNav.Navigator>
)
const config = [
  {
    AllStoresList: {
      screen: AllStoresList,
      navigationOptions: {
        tabBarLabel: (props: {focused: boolean; tintColor: string}) => {
          return (
            <>
              {props.focused ? <StoreListActive /> : <StoreListInactive />}
              <Text style={getStyle(props.tintColor)}>
                {Config.i18n('listTab')}
              </Text>
            </>
          )
        }
      }
    },
    StoresMap: {
      screen: StoresMap,
      navigationOptions: {
        tabBarLabel: (props: {focused: boolean; tintColor: string}) => {
          return (
            <>
              {props.focused ? <MapActive /> : <MapInactive />}
              <Text style={getStyle(props.tintColor)}>
                {Config.i18n('mapTab')}
              </Text>
            </>
          )
        }
      }
    },
    AllFavorites: {
      screen: AllFavorites,
      navigationOptions: {
        tabBarLabel: (props: {focused: boolean; tintColor: string}) => {
          return (
            <>
              {props.focused ? <FavouriteActive /> : <FavouriteInactive />}
              <Text style={getStyle(props.tintColor)}>
                {Config.i18n('likeTab')}
              </Text>
            </>
          )
        }
      }
    },
    AllReceipts: {
      screen: AllReceipts,
      navigationOptions: {
        tabBarLabel: (props: {focused: boolean; tintColor: string}) => {
          return (
            <>
              {props.focused ? <StoreActive /> : <StoreInactive />}
              <Text style={getStyle(props.tintColor)}>
                {Config.i18n('purchaseTab')}
              </Text>
            </>
          )
        }
      }
    },
    More: {
      screen: () => null,
      navigationOptions: {
        tabBarLabel: (props: {tintColor: string}) => {
          return (
            <>
              <MoreIcon />
              <Text style={getStyle(props.tintColor)}>
                {Config.i18n('moreTitle')}
              </Text>
            </>
          )
        },
        tabBarOnPress: (props: {navigation: Navigation<{}>}) =>
          props.navigation.openDrawer()
      }
    }
  },
  {
    tabBarOptions: {
      activeTintColor: Styles.colors.medBlue1,
      inactiveTintColor: Styles.colors.midGrey4,
      // showLabel: false,
      showIcon: false,
      labelStyle: {
        // fontFamily: Styles.fonts.awesomeSolid
      },
      tabStyle: {
        justifyContent: 'center',
        alignItems: 'center'
      }
    }
  }
]

const DrawerNav = createDrawerNavigator()
const MainDrawer = () => (
  <DrawerNav.Navigator drawerContent={SideDrawer}>
    <DrawerNav.Screen name="Profile" component={Profile} />
    <DrawerNav.Screen name="Settings" component={Settings} />
    <DrawerNav.Screen name="CustomerSupport" component={CustomerSupport} />
    <DrawerNav.Screen name="HowToUse" component={HowToUse} />
    <DrawerNav.Screen name="Faq" component={Faq} />
    <DrawerNav.Screen name="AboutDamogo" component={AboutDamogo} />
    <DrawerNav.Screen name="Signout" component={SignOut} />
  </DrawerNav.Navigator>
)

const MainStack = createStackNavigator()

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
