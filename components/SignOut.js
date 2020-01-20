import React from 'react';
import {
    View,
    Alert,
} from 'react-native'

import { NavigationActions, StackActions } from 'react-navigation';
// import { GoogleSignin, statusCodes } from 'react-native-google-signin';

import Config from './common/Config';
import Styles from './common/Styles';

import Analytics from 'appcenter-analytics';
import LoadingPopup from './common/LoadingPopup';
import ApiConn from './services/ApiConn';
import Notifications from './services/Notifications';

export default class SignOut extends React.Component {
    constructor() {
        super();

        this.state = {
            refreshing: false,  // For spinner while logging out. 
        }
    }

    componentDidMount() {
        try {
            Alert.alert(
                Config.i18n("signOutConfirmTitle"),
                Config.i18n("signOutConfirmText"),
                [
                    {
                        text: Config.i18n("alertCancel"), onPress: () => {
                            Config.log(5, "SignOut: componentDidMount: Cancelled.");
                            this.props.navigation.goBack();
                        }
                        , style: 'cancel'
                    },
                    {
                        text: Config.i18n("signOutOK"), onPress: async () => {
                            Config.log(5, "SignOut: componentDidMount: Signing out!");

                            this.setState({ refreshing: true, });

                            try {
                                await ApiConn.logout();
                                Notifications.unsubscribeFromFavorites();
                                await Config.logout();
                                // await GoogleSignin.revokeAccess();
                                // await GoogleSignin.signOut();
                            }
                            catch (error) {
                                Analytics.trackEvent("ERROR: componentDidMount: Signing out:", { "Error": JSON.stringify(error) });
                                Config.log(1, "SignOut: componentDidMount: Signing out: ERROR:", error);
                            }

                            this.setState({ refreshing: false, });

                            // Config.log(5, "SignOut: componentDidMount: Config.mainNavigation:", Config.mainNavigation)

                            // This redirects okay, but does not reset the stack. Boo.
                            // const resetAction = Config.mainNavigation.reset({
                            //     index: 0,
                            //     actions: [Config.mainNavigation.navigate({ routeName: 'Login' })],
                            // });
                            // Config.mainNavigation.dispatch(resetAction);

                            // This one works.
                            Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "Splash" })], 0);
                        }
                    },
                ],
                { cancelable: false },
            );
        }
        catch (e) {
            Analytics.trackEvent("ERROR: componentDidMount:", { "Error": JSON.stringify(e) });
            Config.log(1, "SignOut: componentDidMount: CATCH: e:", e);
        }
    }

    render() {
        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        return (
            <View style={{ flex: 1, paddingTop: 100, alignItems: 'center', backgroundColor: Styles.colors.backgroundWhite, }}>
                {loadingIcon}
            </View>
        )
    }
}