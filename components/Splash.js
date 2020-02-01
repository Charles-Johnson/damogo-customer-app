import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    Image,
    Alert,
} from 'react-native'

import Analytics from 'appcenter-analytics';
import Config from './common/Config';
import Styles from './common/Styles';
import ApiConn from './services/ApiConn';

import { StackActions, NavigationActions } from 'react-navigation';
import codePush from "react-native-code-push";

import DGText from './common/DGText';

export default class Splash extends React.Component {
    async componentDidMount() {
        Config.log(3, "Splash: componentDidMount.");

        let sessionToken = "";

        // Just catching Config errors -- go to Carousel on errors.
        try {
            sessionToken = await Config.initializeConfig();  // Let the app start getting stuff...

            // Check for app updates via CodePush.
            if (Config.CODEPUSH_ENABLED) {
                codePush.sync({
                    updateDialog: {
                        appendReleaseDescription: true,
                        descriptionPrefix: Config.i18n("updateDescriptionPrefix"),
                        mandatoryContinueButtonLabel: Config.i18n("updateMandatoryContinueButtonLabel"),
                        mandatoryUpdateMessage: Config.i18n("updateMandatoryUpdateMessage"),
                        optionalIgnoreButtonLabel: Config.i18n("updateOptionalIgnoreButtonLabel"),
                        optionalInstallButtonLabel: Config.i18n("updateOptionalInstallButtonLabel"),
                        optionalUpdateMessage: Config.i18n("updateOptionalUpdateMessage"),
                        title: Config.i18n("updateTitle"),
                    },
                    installMode: codePush.InstallMode.IMMEDIATE,  // Default is codePush.InstallMode.ON_NEXT_RESTART
                    mandatoryInstallMode: codePush.InstallMode.IMMEDIATE,  // Default is codePush.InstallMode.IMMEDIATE
                });
            }
        }
        catch (err) {
            Analytics.trackEvent("ERROR: Splash componentDidMount: INIT ", { "Error": JSON.stringify(err) });
            Config.log(1, "Splash: componentDidMount: INIT ERROR:", err);
            this.moveTo("Login");
        }

        // If user has a session_token, but the getProfile failed, it's probably a token problem. Go back to login.
        try {
            if (sessionToken !== null && sessionToken !== "") {  // See if there's already a sessionToken.
                Config.log(5, "Splash: componentDidMount: sessionToken:", sessionToken);

                const custData = await ApiConn.checkinAndGetProfile();  // Get profile data. Also checks session on backend.
                Config.log(5, "Splash: componentDidMount: custData:", custData);

                if (Config.userDataMatchesAppConfig(custData)) { // See if profile cust names match up. Shallow test for session.
                    Config.setNonAsyncKeys(custData);  // Set the cust data into Config.

                    ApiConn.getStores([]);

                    await ApiConn.loadFavorites();  // Load the user favorites.
                    // if (await ApiConn.checkLatestNews()) {
                    // await ApiConn.loadNews();
                    // }
                    // this.props.navigation.navigate("MainDrawer");  // If all is good, lets just jump to the main screen!
                    this.moveTo("MainDrawer");
                    return;  // Short-circuit return.
                }
            }
        }
        catch (err) {
            Analytics.trackEvent("ERROR: Splash componentDidMount: CATCH ", { "Error": JSON.stringify(err) });
            Config.log(1, "Splash: componentDidMount: CATCH: err:", err);
            try {
                const jsonObj = JSON.parse(err);
                if (jsonObj !== null && jsonObj.status == "ERR_06") {
                    Alert.alert(Config.i18n("alertSessionErrorTitle"), Config.i18n("alertSessionErrorText"));
                    this.moveTo("Login");
                    return;  // Short-circuit return. 
                }
            }
            catch (err) {
                Config.log(1, "Splash: componentDidMount: CATCH: JSON.parse: CATCH: err:", err);
            }
        }

        // this.moveTo("Carousel");  // All is good -- probably first launch.
        this.moveTo("Login");  // All is good -- probably first launch.
    }

    moveTo(nextScreen) {
        Config.log(3, "Splash: moveTo: nextScreen:", nextScreen);
        // setTimeout(() => {
        // Config.log(5, "Splash: componentDidMount: this.props.navigation:", this.props.navigation);
        // Config.log(5, "Splash: componentDidMount: Config.mainNavigation:", Config.mainNavigation);

        // Go to the next page. However, don't make it possible to come back to the splash screen.
        const resetAction = StackActions.reset({
            index: 0,
            actions: [NavigationActions.navigate({ routeName: nextScreen })],
        });
        this.props.navigation.dispatch(resetAction);
        // }, 500);
    }

    render() {
        Config.log(5, "Splash: render.");

        return (
            <View style={styles.mainContainer}>
                <View
                    style={styles.centerSection}>
                    <Image
                        style={styles.centerImage}
                        resizeMode='contain'
                        source={Config.images.damogoLogoWhite} />
                    <DGText
                        style={styles.centerText}>
                        {Config.i18n("logoTagLine")}
                    </DGText>
                </View>
            </View>
        )
    }
}


const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#15B9FF'
    },
    centerSection: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    centerImage: {
        height: 60,
        width: 200,
    },
    centerText: {
        fontWeight: '700',
        // letterSpacing: 15,
        lineHeight: 20,
        color: Styles.colors.textWhite,
    },
});