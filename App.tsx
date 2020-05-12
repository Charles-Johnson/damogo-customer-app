import React, {useEffect} from 'react'
import {YellowBox, StatusBar, Text, TextStyle} from 'react-native'
import {NavigationContainer, RouteProp} from '@react-navigation/native'
import {SafeAreaProvider} from 'react-native-safe-area-context'
import {
  createStackNavigator,
  StackNavigationProp
} from '@react-navigation/stack'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Config from './components/common/Config'
import Styles from './components/common/Styles'

// For MainStack
import Splash from './components/Splash'
import Carousel from './components/Carousel'
import Login from './components/Login'
import EmailLogin from './components/EmailLogin'
import Signup from './components/Signup'
import {SideDrawer} from './components/SideDrawer' // MainDrawer
import StoreOffers from './components/StoreOffers'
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
import {WeeklySchedule} from './components/models/Store'
import {TabNavRoute} from './components/common/StoreItem'

YellowBox.ignoreWarnings([
  'Remote debugger is in a background tab' // This one is just annoying.
])

type MainStackRoute =
  | 'Splash'
  | 'Carousel'
  | 'Login'
  | 'Signup'
  | 'HomeNav'
  | 'StoreOffers'
  | 'OfferDetail'
  | 'DGFirstData'

interface StackScreenProps<R extends MainStackRoute> {
  navigation: StackNavigationProp<MainStackParamList, R>
  route: RouteProp<MainStackParamList, R>
}

const withNotifications = <R extends MainStackRoute>(
  component: (props: StackScreenProps<R>) => JSX.Element
) => (props: StackScreenProps<R>) => {
  useEffect(() => {
    Notifications.startListeners(props.navigation)
    return Notifications.stopListeners
  }, []) // replaces componentDidMount and componentWillUnmount
  return component(props)
}

const Root = () => {
  return (
    <MainStack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <MainStack.Screen name="Splash" component={withNotifications(Splash)} />
      {Config.sessionToken || (
        <MainStack.Screen
          name="Carousel"
          component={withNotifications(Carousel)}
        />
      )}
      {Config.sessionToken || (
        <MainStack.Screen name="Login" component={withNotifications(Login)} />
      )}
      {Config.sessionToken || (
        <MainStack.Screen
          name="EmailLogin"
          component={withNotifications(EmailLogin)}
        />
      )}
      {Config.sessionToken || (
        <MainStack.Screen name="Signup" component={withNotifications(Signup)} />
      )}
      <MainStack.Screen name="HomeNav" component={withNotifications(HomeNav)} />
      <MainStack.Screen
        name="StoreOffers"
        component={withNotifications(StoreOffers)}
      />
      <MainStack.Screen
        name="OfferDetail"
        component={withNotifications(OfferDetail)}
      />
      <MainStack.Screen
        name="DGFirstData"
        component={withNotifications(DGFirstData)}
      />
    </MainStack.Navigator>
  )
}

export default () => {
  Config.log(5, 'App: render.')
  return (
    <SafeAreaProvider>
      <StatusBar
        backgroundColor={Styles.colors.medBlue1}
        barStyle={'light-content'}
      />
      <NavigationContainer>
        <Root />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export type MainStackParamList = {
  Splash: {}
  Carousel: {}
  Login: {}
  EmailLogin: {}
  Signup: {}
  HomeNav: {screen: TabNavRoute}
  StoreOffers: {store_id: number}
  OfferDetail:
    | {
        type: 'RECEIPT'
        receipt_code: string
        action?: 'REVIEW'
      }
    | {
        type: 'BROWSE'
        store_id: number
        product_id: number
        sell_by_date: string
        refreshStoreOffers: () => void
        pickupSchedule: WeeklySchedule
      }
  DGFirstData: {
    failure: () => void
    success: () => void
    order: {
      offer_qty: number
      product_name: string
      total_price: number
      receipt_code: string
      cust_name: string | null | undefined
      cust_phone: string | null | undefined
      cust_email: string | null | undefined
      store_name: string
      store_id: number
      product_id: number
    }
    goBack: () => void
    type: 1 | 0
  }
}

const MainStack = createStackNavigator<MainStackParamList>()

export type TabNavParamList = {
  AllStoresList: {}
  StoresMap: {}
  AllFavorites: {}
  AllReceipts: {}
  More: {}
}
const TabNav = createBottomTabNavigator<TabNavParamList>()

const HomeNav = () => (
  <TabNav.Navigator
    tabBarOptions={{
      activeTintColor: Styles.colors.medBlue1,
      inactiveTintColor: Styles.colors.midGrey4,
      showLabel: false,
      tabStyle: {
        justifyContent: 'center',
        alignItems: 'center'
      }
    }}
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color}): JSX.Element => {
        switch (route.name) {
          case 'AllStoresList':
            return (
              <>
                {focused ? <StoreListActive /> : <StoreListInactive />}
                <Text style={getStyle(color)}>{Config.i18n('listTab')}</Text>
              </>
            )
          case 'StoresMap':
            return (
              <>
                {focused ? <MapActive /> : <MapInactive />}
                <Text style={getStyle(color)}>{Config.i18n('mapTab')}</Text>
              </>
            )
          case 'AllFavorites':
            return (
              <>
                {focused ? <FavouriteActive /> : <FavouriteInactive />}
                <Text style={getStyle(color)}>{Config.i18n('likeTab')}</Text>
              </>
            )
          case 'AllReceipts':
            return (
              <>
                {focused ? <StoreActive /> : <StoreInactive />}
                <Text style={getStyle(color)}>
                  {Config.i18n('purchaseTab')}
                </Text>
              </>
            )
          case 'More':
            return (
              <>
                <MoreIcon />
                <Text style={getStyle(color)}>{Config.i18n('moreTitle')}</Text>
              </>
            )
        }
      }
    })}>
    <TabNav.Screen name="AllStoresList" component={AllStoresList} />
    <TabNav.Screen name="StoresMap" component={StoresMap} />
    <TabNav.Screen name="AllFavorites" component={AllFavorites} />
    <TabNav.Screen name="AllReceipts" component={AllReceipts} />
    <TabNav.Screen name="More" component={More} />
  </TabNav.Navigator>
)

export type MoreParamList = {
  Profile: {name: string}
  Settings: {}
  CustomerSupport: {name: string}
  HowToUse: {name: string}
  Faq: {name: string}
  AboutDamogo: {name: string}
  SignOut: {}
  SideDrawer: {}
}
const MoreStack = createStackNavigator<MoreParamList>()
const More = () => (
  <MoreStack.Navigator initialRouteName="SideDrawer" headerMode={'none'}>
    <MoreStack.Screen name="SideDrawer" component={SideDrawer} />
    <MoreStack.Screen name="Profile" component={Profile} />
    <MoreStack.Screen name="Settings" component={Settings} />
    <MoreStack.Screen name="CustomerSupport" component={CustomerSupport} />
    <MoreStack.Screen name="HowToUse" component={HowToUse} />
    <MoreStack.Screen name="Faq" component={Faq} />
    <MoreStack.Screen name="AboutDamogo" component={AboutDamogo} />
    <MoreStack.Screen name="SignOut" component={SignOut} />
  </MoreStack.Navigator>
)

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
