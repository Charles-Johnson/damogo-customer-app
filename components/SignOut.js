import React from 'react';
import {
    View,
    Text,
    Button
} from 'react-native'

import { NavigationActions, StackActions } from 'react-navigation';

import Config from './common/Config';
import Styles from './common/Styles';

import LoadingPopup from './common/LoadingPopup';

export default class SignOut extends React.Component {
    constructor() {
        super();

        this.state = {
            refreshing: false,  // For spinner while logging out. 
        }
    }
    async componentDidMount() {
        try {
            this.setState({ refreshing: true, });

            await Config.logOut();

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
        catch (e) {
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
                {/* <Button
                    onPress={() => {
                        Config.LogOut();
                        const resetAction = StackActions.reset({
                            index: 0,
                            actions: [NavigationActions.navigate({ routeName: 'Login' })],
                        });
                        this.props.navigation.dispatch(resetAction);
                    }} title={"Sign Out"} /> */}
                {loadingIcon}
            </View>
        )
    }
}