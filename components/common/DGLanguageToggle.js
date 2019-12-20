import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    Text,
} from 'react-native';
import Analytics from 'appcenter-analytics';

import Config from './Config';
import Styles from './Styles';
import DGText from './DGText';

export default class DGLanguageToggle extends React.Component {

    toggleLanguage() {
        Config.log(5, "DGLanguageToggle: toggleLanguage.");

        Config.toggleLanguage()
            .then(() => {
                if (Config.exists('onToggle', this.props)) {
                    this.props.onToggle();
                }
                // Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "SplashScreen" })], 0);
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: toggleLanguage", { "Error": JSON.stringify(error) });
                Config.log(5, "Config: toggleLanguage: error:", error);
            });
    }

    render() {
        return (
            <TouchableOpacity style={styles.langWrapper} onPress={() => this.toggleLanguage()}>
                <DGText style={[styles.langText, this.props.textStyle]}>{(Config.lang === "en") ? Config.i18n("name_ko") : Config.i18n("name_en")}</DGText>
            </TouchableOpacity>
        );
    }
}

const styles = StyleSheet.create({
    langWrapper: {
        position: 'absolute',
        top: 0,
        right: 0,
        margin: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    langText: {
        // fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
        textAlign: 'center',
        width: 80,
        paddingTop: 7,
        paddingBottom: 5,
        borderWidth: 1,
        borderRadius: 7,
    },
});