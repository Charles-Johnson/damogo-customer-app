import React, {useEffect} from 'react'
import {YellowBox, StatusBar, Text, TextStyle} from 'react-native'
import {NavigationContainer, RouteProp} from '@react-navigation/native'
import {SafeAreaProvider} from 'react-native-safe-area-context'
import {
  createStackNavigator,
  StackNavigationProp
} from '@react-navigation/stack'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Config from './src/components/Config'
import Styles from './src/components/Styles'

// For MainStack
import Splash from './src/Splash'
import Carousel from './src/Carousel'
import Login from './src/Login'
import EmailLogin from './src/EmailLogin'
import Signup from './src/Signup'
import {SideDrawer} from './src/SideDrawer' // MainDrawer
import StoreOffers from './src/StoreOffers'
import OfferDetail from './src/OfferDetail'
import DGFirstData from './src/components/DGFirstData'

// For MainDrawer
import Profile from './src/Profile'
import Settings from './src/Settings'
import CustomerSupport from './src/CustomerSupport'
import HowToUse from './src/HowToUse'
import Faq from './src/Faq'
import AboutDamogo from './src/About'
import SignOut from './src/SignOut'

// For DamogoNav
import AllStoresList from './src/AllStoresList'
import StoresMap from './src/StoresMap'
import AllFavorites from './src/AllFavorites'
import AllReceipts from './src/AllReceipts'
import HomeScreen from './src/HomeScreen'
import Notifications from './src/services/Notifications'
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
import {WeeklySchedule} from './src/models/Store'
import {TabNavRoute} from './src/components/StoreItem'

YellowBox.ignoreWarnings([
  'Remote debugger is in a background tab' // This one is just annoying.
])

type MainStackRoute =
  | 'Splash'
  | 'Carousel'
  | 'Login'
  | 'Signup'
  | 'DamogoNav'
  | 'HomeScreen'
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
export type MainStackParamList = {
  Splash: {}
  Carousel: {}
  Login: {}
  EmailLogin: {}
  Signup: {}
  HomeScreen: {}
  DamogoNav: {screen: TabNavRoute}
  DamogoPlusNav: {}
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
  SideDrawer: {}
  Profile: {name: string}
  Settings: {}
  CustomerSupport: {name: string}
  HowToUse: {name: string}
  Faq: {name: string}
  AboutDamogo: {name: string}
  SignOut: {}
}
const MainStack = createStackNavigator<MainStackParamList>()

const Root = () => {
  return (
    <MainStack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <MainStack.Screen name="Splash" component={withNotifications(Splash)} />
      <MainStack.Screen
        name="Carousel"
        component={withNotifications(Carousel)}
      />
      <MainStack.Screen name="Login" component={withNotifications(Login)} />
      <MainStack.Screen
        name="EmailLogin"
        component={withNotifications(EmailLogin)}
      />
      <MainStack.Screen name="Signup" component={withNotifications(Signup)} />
      <MainStack.Screen
        name="HomeScreen"
        component={withNotifications(HomeScreen)}
      />
      <MainStack.Screen
        name="DamogoNav"
        component={withNotifications(DamogoNav)}
      />
      <MainStack.Screen
        name="DamogoPlusNav"
        component={withNotifications(DamogoPlusNav)}
      />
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
      <MainStack.Screen name="SideDrawer" component={SideDrawer} />
      <MainStack.Screen name="Profile" component={Profile} />
      <MainStack.Screen name="Settings" component={Settings} />
      <MainStack.Screen name="CustomerSupport" component={CustomerSupport} />
      <MainStack.Screen name="HowToUse" component={HowToUse} />
      <MainStack.Screen name="Faq" component={Faq} />
      <MainStack.Screen name="AboutDamogo" component={AboutDamogo} />
      <MainStack.Screen name="SignOut" component={SignOut} />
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

export type TabNavParamList = {
  AllStoresList: {}
  StoresMap: {}
  AllFavorites: {}
  AllReceipts: {}
  More: {}
}
const TabNav = createBottomTabNavigator<TabNavParamList>()

const DamogoNav = () => (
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
    <TabNav.Screen name="More" component={SideDrawer} />
  </TabNav.Navigator>
)
const DamogoPlusNav = () => (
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
                <Text style={getStyle(color)}>Gratis</Text>
              </>
            )
          case 'StoresMap':
            return (
              <>
                {focused ? <MapActive /> : <MapInactive />}
                <Text style={getStyle(color)}>Berbayar</Text>
              </>
            )
          case 'AllFavorites':
            return (
              <>
                {focused ? <FavouriteActive /> : <FavouriteInactive />}
                <Text style={getStyle(color)}>Bagikan</Text>
              </>
            )
          case 'AllReceipts':
            return (
              <>
                {focused ? <StoreActive /> : <StoreInactive />}
                <Text style={getStyle(color)}>Obrolan</Text>
              </>
            )
          case 'More':
            return (
              <>
                <MoreIcon />
                <Text style={getStyle(color)}>Daftar</Text>
              </>
            )
        }
      }
    })}>
    <TabNav.Screen name="AllStoresList" component={AllStoresList} />
    <TabNav.Screen name="StoresMap" component={StoresMap} />
    <TabNav.Screen name="AllFavorites" component={AllFavorites} />
    <TabNav.Screen name="AllReceipts" component={AllReceipts} />
    <TabNav.Screen name="More" component={SideDrawer} />
  </TabNav.Navigator>
)

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
