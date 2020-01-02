import React, { Component } from 'react';
import {
    StatusBar,
    YellowBox,
    Text,
    // SafeAreaView,
    Platform,
} from 'react-native';

import { createDrawerNavigator, createStackNavigator, createBottomTabNavigator, SafeAreaView } from 'react-navigation'
// import firebase from 'react-native-firebase';

import Config from './components/common/Config';
import Styles from './components/common/Styles';

// For MainStack
import Splash from './components/Splash';
import Carousel from './components/Carousel';
import Login from './components/Login';
import Signup from './components/Signup';
import SideDrawer from './components/SideDrawer';  // MainDrawer
import StoreOffers from './components/StoreOffers';
import OfferDetail from './components/OfferDetail';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import DGFirstData from './components/common/DGFirstData';
// import WelcomeBack from './components/WelcomeBack';
// For MainDrawer
import Profile from './components/Profile'
import Settings from './components/Settings';
import CustomerSupport from './components/CustomerSupport';
import HowToUse from './components/HowToUse';
import Faq from './components/Faq';
import AboutDamogo from './components/About';
import SignOut from './components/SignOut';

// For HomeNav
import AllStoresList from './components/AllStoresList';
import StoresMap from './components/StoresMap';
import AllFavorites from './components/AllFavorites';
import AllReceipts from './components/AllReceipts';

import Notifications from './components/services/Notifications';

YellowBox.ignoreWarnings([
    "Remote debugger is in a background tab",  // This one is just annoying.
    "Warning: isMounted(...) is deprecated",  // This one might be a version thing within react-native and/or react-navigation.
    // "Require cycles",  // Warnings from react-native-firebase.
    // "Possible Unhandled Promise Rejection"  // These should be fixed.
]);

// TODO:
// all Config functions instead of asyncStorage.getItem get it from config if exists
export default class App extends Component {
    componentDidMount() {
        Notifications.startListeners();
        Notifications.createAndroidChannel();
    }

    componentWillUnmount() {
        Notifications.stopListeners();
    }

    // Trying to catch errors... not sure if this works?
    componentDidCatch(error, info) {
        Config.log(3, "App: componentDidCatch: error:", error, "info:", info);
    }

    render() {
        Config.log(5, "App: render.");

        // StatusBar.setBarStyle('dark-content');  // Set status bar to white/light color.
        // StatusBar.setBackgroundColor('transparent');  // Set status bar to white/light color.
        // StatusBar.setTranslucent(true);

        if (Platform.OS === 'ios') {
            return (
                <SafeAreaView style={{ flex: 1, }} forceInset={{ bottom: 'never' }}>
                    <MainStack ref={(navigatorRef) => {
                        Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
                    }} />
                </SafeAreaView>
            );
        }
        else {
            return (
                <MainStack ref={(navigatorRef) => {
                    Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
                }} />
            );
        }
    }
}


// These Navigators need to be created in reverse order of appearance!
// const HomeStack = createStackNavigator(
//     {
//         AllStoresList,
//         AllReceipts,
//         // EditTemplate,
//     }, {
//         initialRouteName: 'AllStoresList',
//         mode: 'card',
//         headerMode: 'none',
//         // cardOverlayEnabled: true,
//     }
// );

const HomeNav = createBottomTabNavigator(
    {
        AllStoresList: {
            screen: AllStoresList,
            navigationOptions: {
                tabBarLabel: '\uf02c',
                // tabBarIcon: <Text style={{ fontFamily: Styles.fonts.awesomeSolid, fontSize: 20, }}>{'\uf02c'}</Text>
            }
        },
        StoresMap: {
            screen: StoresMap,
            navigationOptions: {
                tabBarLabel: '\uf5a0',
            }
        },
        AllFavorites: {
            screen: AllFavorites,
            navigationOptions: {
                tabBarLabel: '\uf004',
            }
        },
        AllReceipts: {
            screen: AllReceipts,
            navigationOptions: {
                tabBarLabel: '\uf290',
                // tabBarLabel: 'What the',
            }
        },
    }, {
    tabBarOptions: {
        activeTintColor: Styles.colors.textWhite,
        inactiveTintColor: Styles.colors.lightBlue1,
        // activeTintColor: Styles.colors.darkBlue2,
        // inactiveTintColor: Styles.colors.textWhite,
        // showLabel: false,
        showIcon: false,
        labelStyle: {
            fontFamily: Styles.fonts.awesomeSolid,
            fontSize: 20,
            // backgroundColor: 'green',
        },
        tabStyle: {
            justifyContent: 'center',
            alignItems: 'center',
            // width: 100,
            // backgroundColor: 'red',
        },
        style: {
            backgroundColor: Styles.colors.headerBackground,
        },
    }
}
);

const MainDrawer = createDrawerNavigator(
    {
        OffersTabs: {
            screen: HomeNav,
            navigationOptions: {
                drawerLabel: "drawerItemOffersTabs",
            }
        },
        Profile: {
            screen: Profile,
            navigationOptions: {
                drawerLabel: "drawerItemProfile",
            }
        },
        Settings: {
            screen: Settings,
            navigationOptions: {
                drawerLabel: "drawerItemSettings",
            }
        },
        CustomerSupport: {
            screen: CustomerSupport,
            navigationOptions: {
                drawerLabel: "drawerItemCustomerSupport",
            }
        },
        HowToUse: {
            screen: HowToUse,
            navigationOptions: {
                drawerLabel: "drawerItemHowToUse",
            }
        },
        Faq: {
            screen: Faq,
            navigationOptions: {
                drawerLabel: "drawerItemFaq",
            }
        },
        TermsConditions: {
            screen: TermsConditions,
            navigationOptions: {
                drawerLabel: "drawerItemTermsConditions",
            }
        },
        AboutDamogo: {
            screen: AboutDamogo,
            navigationOptions: {
                drawerLabel: "drawerItemAbout",
            }
        },
        PrivacyPolicy: {
            screen: PrivacyPolicy,
            navigationOptions: {
                drawerLabel: "drawerItemPrivacy",
            }
        },
        SignOut: {
            screen: SignOut,
            navigationOptions: {
                drawerLabel: "drawerItemSignOut",
            }
        }
    }, {
    contentComponent: SideDrawer,
}
);

const MainStack = createStackNavigator(
    {
        Splash,
        Carousel,
        Login,
        Signup,
        MainDrawer,
        StoreOffers,
        OfferDetail,
        TermsConditions,
        PrivacyPolicy,
        DGFirstData,
        // WelcomeBack,
    },
    {
        initialRouteName: "Splash",
        headerMode: 'none',
    }
);
