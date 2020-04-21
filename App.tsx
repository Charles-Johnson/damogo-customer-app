import React, {Component} from 'react'
import {YellowBox, StatusBar, Text, TextStyle} from 'react-native'

import {
  // @ts-ignore
  createDrawerNavigator,
  // @ts-ignore
  createStackNavigator,
  // @ts-ignore
  createBottomTabNavigator,
  // @ts-ignore
  SafeAreaView
} from 'react-navigation'

import Config from './components/common/Config'
import Styles from './components/common/Styles'

// For MainStack
import Splash from './components/Splash'
import Carousel from './components/Carousel'
import Login from './components/Login'
import EmailLogin from './components/EmailLogin'
import Signup from './components/Signup'
import SideDrawer from './components/SideDrawer' // MainDrawer
import StoreOffers, {Navigation} from './components/StoreOffers'
import OfferDetail from './components/OfferDetail'
import TermsConditions from './components/TermsConditions'
import PrivacyPolicy from './components/PrivacyPolicy'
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
      <SafeAreaView
        style={{flex: 1, backgroundColor: Styles.colors.medBlue1}}
        forceInset={{bottom: 'never'}}>
        <StatusBar
          backgroundColor={Styles.colors.medBlue1}
          barStyle={'light-content'}
        />
        <MainStack
          ref={(navigatorRef: null | {_navigation: Navigation<{}>}) => {
            Config.mainNavigation = navigatorRef && navigatorRef._navigation //So we can get the top level navigator from deeply nested Stacks.
          }}
        />
      </SafeAreaView>
    )
  }
}

const HomeNav = createBottomTabNavigator(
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
      tabBar: (props: any) => console.log('taba ', props),
      tabStyle: {
        justifyContent: 'center',
        alignItems: 'center'
      }
    }
  }
)

const MainDrawer = createDrawerNavigator(
  {
    OffersTabs: {
      screen: HomeNav,
      navigationOptions: {
        drawerLabel: 'drawerItemOffersTabs'
      }
    },
    Profile: {
      screen: Profile,
      navigationOptions: {
        drawerLabel: 'drawerItemProfile'
      }
    },
    Settings: {
      screen: Settings,
      navigationOptions: {
        drawerLabel: 'drawerItemSettings'
      }
    },
    CustomerSupport: {
      screen: CustomerSupport,
      navigationOptions: {
        drawerLabel: 'drawerItemCustomerSupport'
      }
    },
    HowToUse: {
      screen: HowToUse,
      navigationOptions: {
        drawerLabel: 'drawerItemHowToUse'
      }
    },
    Faq: {
      screen: Faq,
      navigationOptions: {
        drawerLabel: 'drawerItemFaq'
      }
    },
    TermsConditions: {
      screen: TermsConditions,
      navigationOptions: {
        drawerLabel: 'drawerItemTermsConditions'
      }
    },
    AboutDamogo: {
      screen: AboutDamogo,
      navigationOptions: {
        drawerLabel: 'drawerItemAbout'
      }
    },
    PrivacyPolicy: {
      screen: PrivacyPolicy,
      navigationOptions: {
        drawerLabel: 'drawerItemPrivacy'
      }
    },
    SignOut: {
      screen: SignOut,
      navigationOptions: {
        drawerLabel: 'drawerItemSignOut'
      }
    }
  },
  {
    contentComponent: SideDrawer
  }
)

const MainStack = createStackNavigator(
  {
    Splash,
    Carousel,
    MainDrawer,
    Login,
    EmailLogin,
    Signup,
    StoreOffers,
    OfferDetail,
    TermsConditions,
    PrivacyPolicy,
    DGFirstData
  },
  {
    initialRouteName: 'Splash',
    headerMode: 'none'
  }
)
const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
