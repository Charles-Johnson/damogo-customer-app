import React, {useEffect} from 'react'
import {RouteProp, NavigationContainer} from '@react-navigation/native'
import {
  createStackNavigator,
  StackNavigationProp
} from '@react-navigation/stack'

// For MainStack
import Splash from 'src/screens/shared/SplashScreen'
import Carousel from 'src/screens/shared/CarouselScreen'
import Login from 'src/screens/shared/LoginScreen'
import EmailLogin from 'src/screens/shared/EmailLoginScreen'
import Signup from 'src/screens/shared/SignupScreen'
import StoreOffers from 'src/screens/damogo/StoreOffers'
import StoreCartScreen from 'src/screens/damogo/StoreCart'
import OfferDetail from 'src/screens/damogo/OfferDetailScreen'

// For MainDrawer
import SideDrawer from 'src/screens/shared/SideDrawer' // MainDrawer
import Profile from 'src/screens/damogo/ProfileScreen'
import Settings from 'src/screens/damogo/SettingsScreen'
import CustomerSupport from 'src/screens/shared/CustomerSupport'
import HowToUse from 'src/screens/shared/HowToUseScreen'
import Faq from 'src/screens/shared/FaqScreen'
import AboutDamogo from 'src/screens/shared/AboutScreen'
import SignOut from 'src/screens/shared/SignOutScreen'
import LinkPhoneScreen from 'src/screens/shared/LinkPhone'

import HomeScreen from 'src/screens/shared/HomeScreen'

import Notifications from 'src/services/Notifications'
import {WeeklySchedule} from 'src/damogo-models/Store'
import {TabNavRoute} from 'src/components/StoreItem'
import DGFirstData from 'src/components/DGFirstData'
import DamogoNav from './DamogoNav'
import DamogoPlusNav from './DamogoPlusNav'
import {StoreOffersType, Offer} from 'src/damogo-models'
import LocationDistanceScreen from 'src/screens/damogoplus/LocationDistance'
// import {StatusBar} from 'react-native'

type MainStackRoute =
  | 'Splash'
  | 'Carousel'
  | 'Login'
  | 'Signup'
  | 'DamogoNav'
  | 'HomeScreen'
  | 'StoreOffers'
  | 'StoreCartScreen'
  | 'OfferDetail'
  | 'DGFirstData'
  | 'LocationDistance'
  | 'LinkPhone'

interface StackScreenProps<R extends MainStackRoute> {
  navigation: StackNavigationProp<MainStackParamList, R>
  route: RouteProp<MainStackParamList, R>
}

const withNotifications = <R extends MainStackRoute>(
  component: (props: StackScreenProps<R>) => JSX.Element
) => (props: StackScreenProps<R>) => {
  useEffect(() => {
    Notifications.startListeners(props.navigation)
    return () => {
      Notifications.stopListeners()
    }
  }, []) // replaces componentDidMount and componentWillUnmount
  return component(props)
}
// Does work but with a delay, not using atm
// const withLightStatusBar = <R extends MainStackRoute>(
//   component: (props: StackScreenProps<R>) => JSX.Element
// ) => (props: StackScreenProps<R>) => {
//   useEffect(() => {
//     StatusBar.setBarStyle('light-content')
//     return () => {
//       StatusBar.setBarStyle('dark-content')
//     }
//   }) // replaces componentDidMount and componentWillUnmount
//   return component(props)
// }

export type MainStackParamList = {
  Splash: {skipCarousel?: boolean}
  Carousel: {}
  Login: {}
  EmailLogin: {}
  Signup: {}
  HomeScreen: {}
  DamogoNav: {screen: TabNavRoute}
  DamogoPlusNav: {}
  StoreOffers: {store_id: number}
  StoreCartScreen: {
    storeAndOffers: StoreOffersType
    refreshStoreOffers: (
      callback?: (storeAndOffers: StoreOffersType) => void
    ) => void
  }
  OfferDetail:
    | {
        type: 'RECEIPT'
        receipt_code: string
        action?: 'REVIEW'
      }
    | {
        type: 'BROWSE'
        store_id: number
        offers: Offer[]
        product_id: number
        sell_by_date: string
        refreshStoreOffers: () => void
        pickupSchedule: WeeklySchedule
        navigateToCart: () => void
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
      offersInCart?: Offer[]
    }
    goBack?: () => void
    type: 1 | 0
  }
  LocationDistance: {}
  SideDrawer: {}
  Profile: {name: string}
  Settings: {}
  LinkPhone: {}
  CustomerSupport: {name: string}
  HowToUse: {name: string}
  Faq: {name: string}
  AboutDamogo: {name: string}
  SignOut: {forceLogOut?: boolean}
}
const MainStack = createStackNavigator<MainStackParamList>()

const RootNavgation = () => {
  return (
    <MainStack.Navigator
      initialRouteName="Splash"
      screenOptions={{headerShown: false}}>
      <MainStack.Screen name="Splash" component={Splash} />
      <MainStack.Screen name="Carousel" component={Carousel} />
      <MainStack.Screen name="Login" component={Login} />
      <MainStack.Screen name="EmailLogin" component={EmailLogin} />
      <MainStack.Screen name="Signup" component={Signup} />
      <MainStack.Screen
        name="HomeScreen"
        component={withNotifications(HomeScreen)}
      />
      <MainStack.Screen name="StoreCartScreen" component={StoreCartScreen} />
      <MainStack.Screen name="DamogoNav" component={DamogoNav} />
      <MainStack.Screen name="DamogoPlusNav" component={DamogoPlusNav} />
      <MainStack.Screen name="StoreOffers" component={StoreOffers} />
      <MainStack.Screen name="OfferDetail" component={OfferDetail} />
      <MainStack.Screen name="DGFirstData" component={DGFirstData} />
      <MainStack.Screen name="SideDrawer" component={SideDrawer} />
      <MainStack.Screen name="Profile" component={Profile} />
      <MainStack.Screen name="Settings" component={Settings} />
      <MainStack.Screen name="LinkPhone" component={LinkPhoneScreen} />
      <MainStack.Screen name="CustomerSupport" component={CustomerSupport} />
      <MainStack.Screen name="HowToUse" component={HowToUse} />
      <MainStack.Screen name="Faq" component={Faq} />
      <MainStack.Screen name="AboutDamogo" component={AboutDamogo} />
      <MainStack.Screen
        name="LocationDistance"
        component={LocationDistanceScreen}
      />
      <MainStack.Screen name="SignOut" component={SignOut} />
    </MainStack.Navigator>
  )
}
export default () => {
  return (
    <NavigationContainer>
      <RootNavgation />
    </NavigationContainer>
  )
}
