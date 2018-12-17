import React, { Component } from 'react';
import {
    StatusBar,
    YellowBox,
} from 'react-native';

import { createDrawerNavigator, createStackNavigator } from 'react-navigation'
// import firebase from 'react-native-firebase';

import Config from './components/common/Config';
import Styles from './components/common/Styles';

// For MainStack
import Splash from './components/Splash';
import Login from './components/Login';
import Carousel from './components/Carousel';
import SideDrawer from './components/SideDrawer';

// For SideDrawer
import Profile from './components/Profile'
import Settings from './components/Settings';
import CustomerSupport from './components/CustomerSupport';
import HowToUse from './components/HowToUse';
// import Faq from './components/Faq';
import TermsConditions from './components/TermsConditions';
import SignOut from './components/SignOut';

// For HomeStack
import AllStoresList from './components/AllStoresList';
// import AllTemplates from './components/AllTemplates';
// import EditTemplate from './components/EditTemplate';
// import ScanQR from './components/ScanQR';
import StoreOffers from './components/StoreOffers';
import OfferDetail from './components/OfferDetail';

YellowBox.ignoreWarnings([
    "Remote debugger is in a background tab",  // This one is just annoying.
    "Warning: isMounted(...) is deprecated",  // This one might be a version thing within react-native and/or react-navigation.
    // "Require cycles",  // Warnings from react-native-firebase.
    // "Possible Unhandled Promise Rejection"  // These should be fixed.
]);

// TODO
// all Config functions instead of asyncStorage.getItem get it from config if exists
export default class App extends Component {
    // Trying to catch errors... not sure if this works?
    componentDidCatch(error, info) {
        Config.log(3, "App: componentDidCatch: error:", error, "info:", info);
    }

    render() {
        Config.log(5, "App: render.");

        // StatusBar.setBarStyle('dark-content');  // Set status bar to white/light color.
        // StatusBar.setBackgroundColor('transparent');  // Set status bar to white/light color.
        // StatusBar.setTranslucent(true);

        return (
            <MainStack ref={(navigatorRef) => {
                Config.mainNavigation = navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
            }} />
        )
    }
}

// These Navigators need to be created in reverse order of appearance!
const HomeStack = createStackNavigator(
    {
        AllStoresList,
        // AllTemplates,
        // EditTemplate,
        // ScanQR,
        StoreOffers,
        OfferDetail,
    }, {
        initialRouteName: 'AllStoresList',
        mode: 'card',
        headerMode: 'none',
        // cardOverlayEnabled: true,
    }
);

const MainDrawer = createDrawerNavigator(
    {
        OffersTabs: {
            screen: HomeStack,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemOffersTabs"),
            }
        },
        Profile: {
            screen: Profile,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemProfile"),
            }
        },
        Settings: {
            screen: Settings,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemSettings"),
            }
        },
        CustomerSupport: {
            screen: CustomerSupport,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemCustomerSupport"),
            }
        },
        HowToUse: {
            screen: HowToUse,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemHowToUse"),
            }
        },
        // Faq: {
        //     screen: Faq,
        //     navigationOptions: {
        //         drawerLabel: Config.i18n("drawerItemFaq"),
        //     }
        // },
        TermsConditions: {
            screen: TermsConditions,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemTermsConditions"),
            }
        },
        SignOut: {
            screen: SignOut,
            navigationOptions: {
                drawerLabel: Config.i18n("drawerItemSignOut"),
            }
        },
    }, {
        contentComponent: SideDrawer,
    }
);

const MainStack = createStackNavigator(
    {
        Splash: {
            screen: Splash,
            navigationOptions: { header: null }
        },
        Carousel: {
            screen: Carousel,
            navigationOptions: { header: null }
        },
        Login: {
            screen: Login,
            navigationOptions: { header: null }
        },
        MainDrawer: {
            screen: MainDrawer,
            navigationOptions: { header: null }
        },
    },
    {
        initialRouteName: "Splash"
    }
);
