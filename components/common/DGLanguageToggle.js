import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
} from 'react-native';
import Analytics from 'appcenter-analytics';

import Config from './Config';
import Styles from './Styles';
import DGText from './DGText';
import OutsideClickWrapper from './OutsideClickWrapper';

const languages = {
    en: 'English',
    in: 'Indonesian',
    ko: '한국어',
}
export default class DGLanguageToggle extends React.Component {
    state = {
        dropped: false
    }
    toggleLanguage(l) {
        this.setState({ dropped: false })
        Config.log(5, "DGLanguageToggle: toggleLanguage.");

        Config.setLanguage(l)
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
            <OutsideClickWrapper visible={this.state.dropped} onOutsideClick={() => this.setState({ dropped: false })}>
                <View style={styles.langWrapper}>
                    <TouchableOpacity onPress={() => this.setState(({ dropped: prev }) => ({ dropped: !prev }))}>
                        <Text style={[styles.selectedLangWrapper]} >
                            <DGText style={styles.selectedLang}>{languages[Config.lang]}</DGText>
                            <DGText style={{ fontFamily: Styles.fonts.awesomeSolid, color: Styles.colors.medBlue3, }}>
                                {' \uf0dd'}
                            </DGText>
                        </Text>
                    </TouchableOpacity>
                    {this.state.dropped &&
                        <View style={[styles.droppedWrapper]}>
                            {Object.keys(languages).map(key => (
                                <TouchableOpacity style={{
                                    marginVertical: 5,
                                    paddingHorizontal: 8,
                                    // zIndex: 9,
                                }}
                                    key={key}
                                    onPress={() => this.toggleLanguage(key)}
                                >
                                    <Text style={{
                                        fontSize: 11,
                                        color: Styles.colors[Config.lang === key ? 'medBlue3' : 'midGrey4'],
                                        fontWeight: '600',
                                        width: '100%'
                                    }}>
                                        {languages[key]}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    }
                </View>
            </OutsideClickWrapper>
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
    selectedLangWrapper: {
        textAlign: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        minWidth: 80,
        padding: 8,
        borderColor: Styles.colors.medBlue3,
        borderWidth: 1,
        borderRadius: 15,
    },
    selectedLang: {
        fontSize: 14,
        color: Styles.colors.medBlue3,
        width: '100%',
    },
    droppedWrapper: {
        marginVertical: 10,
        minWidth: 80,
        minHeight: 70,
        borderRadius: 5,
        backgroundColor: '#FFFFFF',
        paddingVertical: 5,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5
    }
});