import React from 'react';
import {
    View,
    Text,
    Image,
    Alert,
} from 'react-native'

import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';

export default class Splash extends React.Component {
    async componentDidMount() {
        Config.log(3, "Splash: componentDidMount.");

        let sessionToken = "";

        // Using Promise.
        // Config.initializeConfig()
        //     .then((sessionToken) => {
        //         if (sessionToken !== null && sessionToken !== "") {  // See if there's already a sessionToken.
        //             Config.log(5, "Splash: componentDidMount: sessionToken:", sessionToken);

        //             ApiConn.getProfile()
        //                 .then((custData) => {
        //                     Config.log(5, "Splash: componentDidMount: custData:", custData);

        //                     if (Config.userDataMatchesAppConfig(custData)) {
        //                         Config.setNonAsyncKeys(custData);  // Set the cust data into Config.

        //                         this.props.navigation.navigate("MainDrawer");  // If all is good, lets just jump to the main screen!
        //                         this.waitAndMoveTo("MainDrawer");
        //                         return;  // Short-circuit return.
        //                     }


        //                 })
        //                 .catch((err) => {
        //                     Config.log(1, "Splash: componentDidMount: CATCH: err:", err);
        //                     try {
        //                         const jsonObj = JSON.parse(err);
        //                         if (jsonObj !== null && jsonObj.status == "ERR_05") {
        //                             Alert.alert(Config.i18n("alertSessionErrorTitle"), Config.i18n("alertSessionErrorText"));
        //                             this.waitAndMoveTo("Login");
        //                             return;  // Short-circuit return. 
        //                         }
        //                     }
        //                     catch (err) {
        //                         Config.log(1, "Splash: componentDidMount: CATCH: JSON.parse: CATCH: err:", err);
        //                     }
        //                 });
        //         }
        //         else {
        //             this.waitAndMoveTo("Carousel");  // All is good -- probably first launch.
        //         }

        //     })
        //     .catch((err) => {
        //         Config.log(1, "Splash: componentDidMount: INIT ERROR:", err);
        //         this.waitAndMoveTo("Login");
        //     });


        // Using async/await.
        // Just catching Config errors -- go to Carousel on errors.
        try {
            sessionToken = await Config.initializeConfig();  // Let the app start getting stuff...
        }
        catch (err) {
            Config.log(1, "Splash: componentDidMount: INIT ERROR:", err);
            this.waitAndMoveTo("Login");
        }

        // If user has a session_token, but the getProfile failed, it's probably a token problem. Go back to login.
        try {
            if (sessionToken !== null && sessionToken !== "") {  // See if there's already a sessionToken.
                Config.log(5, "Splash: componentDidMount: sessionToken:", sessionToken);

                const custData = await ApiConn.checkinAndGetProfile();  // Get profile data. Also checks session on backend.
                Config.log(5, "Splash: componentDidMount: custData:", custData);

                if (Config.userDataMatchesAppConfig(custData)) { // See if profile cust names match up. Shallow test for session.
                    Config.setNonAsyncKeys(custData);  // Set the cust data into Config.

                    await ApiConn.loadFavorites();  // Load the user favorites.

                    // this.props.navigation.navigate("MainDrawer");  // If all is good, lets just jump to the main screen!
                    this.waitAndMoveTo("MainDrawer");
                    return;  // Short-circuit return.
                }
            }
        }
        catch (err) {
            Config.log(1, "Splash: componentDidMount: CATCH: err:", err);
            try {
                const jsonObj = JSON.parse(err);
                if (jsonObj !== null && jsonObj.status == "ERR_06") {
                    Alert.alert(Config.i18n("alertSessionErrorTitle"), Config.i18n("alertSessionErrorText"));
                    this.waitAndMoveTo("Login");
                    return;  // Short-circuit return. 
                }
            }
            catch (err) {
                Config.log(1, "Splash: componentDidMount: CATCH: JSON.parse: CATCH: err:", err);
            }
        }

        this.waitAndMoveTo("Carousel");  // All is good -- probably first launch.
    }

    waitAndMoveTo(nextScreen) {
        Config.log(3, "Splash: waitAndMoveTo: nextScreen:", nextScreen);
        setTimeout(() => {
            // Config.log(5, "Splash: componentDidMount: this.props.navigation:", this.props.navigation);
            // Config.log(5, "Splash: componentDidMount: Config.mainNavigation:", Config.mainNavigation);

            // Go to the next page. However, don't make it possible to come back to the splash screen.
            const resetAction = StackActions.reset({
                index: 0,
                actions: [NavigationActions.navigate({ routeName: nextScreen })],
            });
            this.props.navigation.dispatch(resetAction);
            // }, 500);
        }, 0);
    }

    render() {
        Config.log(5, "Splash: render.");

        return (
            <View
                style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#ffffff'
                }}>
                <View
                    style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                    <Image
                        style={{
                            height: 60,
                            width: 200,
                            // borderWidth: 1, borderColor: 'red',
                        }}
                        resizeMode='contain'
                        source={Config.images.damogoLogo} />
                    <Text
                        style={{
                            fontFamily: Styles.fonts.mainFontRegular,
                            color: Styles.colors.darkGrey,
                            fontSize: 16,
                            // marginTop: 10
                        }}>
                        {Config.i18n("logoTagLine")}
                    </Text>
                </View>
            </View>
        )
    }
}
