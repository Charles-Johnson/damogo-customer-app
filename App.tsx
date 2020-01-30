//@ts-nocheck

import React, { Component } from 'react';
import {
    YellowBox,
} from 'react-native';

import { createDrawerNavigator, createStackNavigator, createBottomTabNavigator } from 'react-navigation'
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
import { handleBackground } from './components/HOC';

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

// import DGSlider from './components/common/DGSlider';
YellowBox.ignoreWarnings([
    "Remote debugger is in a background tab",  // This one is just annoying.
    "Warning: isMounted(...) is deprecated",  // This one might be a version thing within react-native and/or react-navigation.
    // "Require cycles",  // Warnings from react-native-firebase.
    // "Possible Unhandled Promise Rejection"  // These should be fixed.
]);

export default class App extends Component {
    componentDidMount() {
        Notifications.startListeners();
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
        return (
            <MainStack ref={(navigatorRef) => {
                Config.mainNavigation = navigatorRef && navigatorRef._navigation;  // So we can get the top level navigator from deeply nested Stacks.
            }} />
        );
    }
}

// type Screen = (props: object) => JSX.Element;

const transformScreens = (transformer: (Screen: Screen) => Screen, routes: { [s: string]: { screen: Screen } | Screen }): { [s: string]: { screen: Screen } } => {
    Object.keys(routes).map((key) => {
        if (routes[key].screen) {
            routes[key].screen = transformer(routes[key].screen);
        } else {
            routes[key] = transformer(routes[key]);
        }
    });
    return routes;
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
    transformScreens((screen: Screen) => handleBackground(screen, Styles.colors.backgroundBlue, 'light-content'), {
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
            }
        },
    }), {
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
        ...transformScreens((screen: Screen) => handleBackground(screen, Styles.colors.backgroundBlue, 'light-content'), {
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
        }),
    }, {
    contentComponent: handleBackground(SideDrawer, Styles.colors.backgroundBlue, 'light-content'),
}
);

const MainStack = createStackNavigator({
    Splash: handleBackground(Splash, Styles.colors.splashBackground, 'light-content'),
    Carousel: handleBackground(Carousel, Styles.colors.carouselBackground, 'light-content'),
    MainDrawer,
    ...transformScreens((screen: Screen) => handleBackground(screen, Styles.colors.backgroundWhite, 'dark-content'), {
        Login,
        Signup,
        StoreOffers,
        OfferDetail,
        TermsConditions,
        PrivacyPolicy,
        DGFirstData,
        // WelcomeBack,
    }),
},
    {
        initialRouteName: "Splash",
        headerMode: 'none',
    }
);
