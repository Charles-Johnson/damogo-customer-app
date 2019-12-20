import React from 'react';
import {
    View,
    ScrollView,
    // Text,
    // TextInput,
    TouchableOpacity,
    Switch,
    Dimensions,
    Alert,
    StyleSheet,
    Platform,
} from 'react-native'

import firebase from 'react-native-firebase';

import Analytics from 'appcenter-analytics';
import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import DGTextInput from './common/DGTextInput';
import LoadingPopup from './common/LoadingPopup';

import ApiConn from './services/ApiConn';

export default class Settings extends React.Component {
    static navigationOptions = { header: null, }

    state = {
        enableNotifications: (Config.notification_enable === "1"),
        // muteNotifications: (Config.mute === "1"),
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
        refreshing: false,
    }


    toggleLanguage = () => {
        this.setState({ refreshing: true, });

        Config.toggleLanguage()
            .then(() => {
                this.setState({ refreshing: false, });
                // Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "SplashScreen" })], 0);

                ApiConn.changeLanguage()
                    .then(() => {
                        Config.log(5, "Settings: toggleLanguage: changeLanguage: UPDATED!");
                        // ApiConn.getStores([]);  // To force refresh of AllStores and StoresMap's FlatLists. Ugly. Don't want to create another dispatcher. Fix with redux.
                    })
                    .catch((error) => {
                        // this.setState({ refreshing: false, });
                        Analytics.trackEvent("ERROR: toggleLanguage: changeLanguage", { "Error": JSON.stringify(error) });
                        Config.log(1, "Settings: toggleLanguage: changeLanguage: ERROR:", error);
                    });  // Not gonna wait for this one

                ApiConn.getStores([]);  // To force refresh of AllStores and StoresMap's FlatLists. Ugly. Don't want to create another dispatcher. Fix with redux.
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: toggleLanguage", { "Error": JSON.stringify(error) });
                this.setState({ refreshing: false, });
                this.log(5, "Config: toggleLanguage: error:", error);
            });
    }

    changePasswordPressed = () => {
        Config.log(3, "Settings: changePasswordPressed.");

        if (this.state.oldPassword.length < 8
            || this.state.newPassword.length < 8
            || this.state.confirmPassword.length < 8
        ) {
            Alert.alert(Config.i18n("signupCheckPasswordTitle"), Config.i18n("signupPasswordLength"));
        }
        else if (this.state.newPassword !== this.state.confirmPassword) {
            Alert.alert(Config.i18n("signupCheckPasswordTitle"), Config.i18n("signupPasswordMismatch"));
        }
        else {
            this.changePassword(this.state.oldPassword, this.state.newPassword);
        }
    }

    // Per reac-native-firebase docs for updatePassword:
    // Important: this is a security sensitive operation that requires the user to have recently signed in.
    // If this requirement isn't met, ask the user to authenticate again and then call User#reauthenticateWithCredential.
    reauthenticate = (currentPassword) => {
        var user = firebase.auth().currentUser;
        console.log("       user:", user)
        // user.providerData.forEach(function (profile) {
        //     console.log("  profile:", profile);
        //     console.log("  Sign-in provider: " + profile.providerId);
        //     console.log("  Provider-specific UID: " + profile.uid);
        //     console.log("  Name: " + profile.displayName);
        //     console.log("  Email: " + profile.email);
        //     console.log("  Photo URL: " + profile.photoURL);
        // })
        // var cred = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        // return user.reauthenticateWithCredential(cred);
    }

    changePassword = (currentPassword, newPassword) => {
        Config.log(3, "Settings: changePassword.");

        this.reauthenticate(currentPassword)
            .then(() => {
                Config.log(5, "Settings: changePassword: reauthenticate: then.");

                var user = firebase.auth().currentUser;
                user.updatePassword(newPassword)
                    .then(() => {
                        Config.log(5, "Settings: changePassword: reauthenticate: updatePassword: SUCCESS.");
                        // console.log("Password updated!");
                    })
                    .catch((error) => {
                        // if (error.code)
                        Config.log(1, "Settings: changePassword: reauthenticate: updatePassword: CATCH: error:", error);
                        Alert.alert(Config.i18n("settingsBadPasswordTitle"), Config.i18n("settingsBadPasswordText"));
                    });
            })
            .catch((error) => {
                Analytics.trackEvent("ERROR: changePassword: reauthenticate", { "Error": JSON.stringify(error) });
                Config.log(1, "Settings: changePassword: reauthenticate: CATCH: error:", error);
                Alert.alert(Config.i18n("settingsBadPasswordTitle"), Config.i18n("settingsBadPasswordText"));
                ;
            });
    }

    changeNotification = (enabled) => {
        // For this one, seems better UX if the UI is updated before the backend.
        this.setState({ enableNotifications: enabled, });  // Update the UI

        // Update the backend.
        let newVal = 1;
        if (!enabled) { newVal = 0; }
        Config.setToStorage("notification_enable", "" + newVal)
            .then(() => {
                ApiConn.changeNotification(newVal)
                    .catch((error) => {
                        // this.setState({ refreshing: false, });
                        Analytics.trackEvent("ERROR: changeNotification: changeNotification", { "Error": JSON.stringify(error) });
                        Config.log(5, "Settings: changeNotification: changeNotification: ERROR:", error);
                    });  // Not gonna wait for this one.
            })
            .catch((error) => {
                // this.setState({ refreshing: false, });
                Analytics.trackEvent("ERROR: changeNotification: setToStorage", { "Error": JSON.stringify(error) });
                Config.log(5, "Settings: changeNotification: setToStorage: error:", error);
            });
    }
    deleteAccount = () => { // TODO request reauth modal
        firebase.auth().currentUser.delete()
    }


    // changeMute(enabled) {
    //     // For this one, seems better UX if the UI is updated before the backend.
    //     this.setState({ muteNotifications: enabled, });  // Update the UI

    //     // Update the backend.
    //     let newVal = 1;
    //     if (!enabled) { newVal = 0; }
    //     Config.setToStorage("mute", "" + newVal)
    //         // .then(() => {
    //         //     ApiConn.changeNotification(newVal);  // Not gonna wait for this one.
    //         // })
    //         .catch((error) => {
    //             // this.setState({ refreshing: false, });
    //             Config.log(5, "Settings: mute: setToStorage: error:", error);
    //         });
    // }

    render() {
        Config.log(3, "Settings: render.");
        // Config.log(5, "Faq: render: this.props:", this.props);

        // const thisName = "FAQ";
        const thisName = this.props.navigation.state.params.name;

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        let refreshSpinner = null;
        if (this.state.refreshing) { refreshSpinner = (<LoadingPopup />); }

        let scaleUpSwitch = null;
        if (Platform.OS === 'android') {
            scaleUpSwitch = { transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], };
        }

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={styles.body}>
                        <View style={styles.notificationWrapper}>
                            <DGText style={styles.sectionText}>{Config.i18n("settingsLanguageTitle")}</DGText>
                            <View style={styles.languageToggleWrapper}>
                                <DGText style={styles.settingsText}>{Config.i18n("settingsLanguageText")}</DGText>
                                <TouchableOpacity onPress={this.toggleLanguage}>
                                    <DGText style={styles.languageToggle}>{(Config.lang === "en") ? Config.i18n("name_ko") : Config.i18n("name_en")}</DGText>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.notificationWrapper}>
                            <DGText style={styles.sectionText}>{Config.i18n("settingsNotificationsTitle")}</DGText>
                            <View style={styles.settingsRowWrapper}>
                                <View style={styles.settingsTextWrapper}>
                                    <DGText style={styles.settingsText}>{Config.i18n("settingsNotificationsEnable")}</DGText>
                                </View>
                                <View style={styles.settingsSwitchWrapper}>
                                    <Switch
                                        onValueChange={this.changeNotification}
                                        thumbColor={Styles.colors.buttonBackground}
                                        trackColor={{ false: Styles.colors.disabledGrey, true: 'limegreen', }}
                                        ios_backgroundColor={Styles.colors.disabledGrey}
                                        style={scaleUpSwitch}
                                        value={this.state.enableNotifications}
                                    />
                                </View>
                            </View>
                            <View style={styles.notificationWrapper}>
                                {/* <DGText style={styles.sectionText}>{Config.i18n("settingsLanguageTitle")}</DGText> */}
                                {/* <View style={styles.languageToggleWrapper}> */}
                                {/* <DGText style={styles.settingsText}>{Config.i18n("settingsLanguageText")}</DGText> */}
                                {/* <TouchableOpacity onPress={this.reauthenticate}> */}
                                {/* TODO i18n */}
                                {/* <DGText style={styles.deleteAcc}>Delete account</DGText>
                                </TouchableOpacity> */}
                                {/* </View> */}
                            </View>
                            {/* <View style={styles.notificationWrapper}>
                                <DGText style={styles.sectionText}>{"PAYMENT OPTIONS"}</DGText>
                                <View style={styles.languageToggleWrapper}>
                                    <DGText style={styles.settingsText}>{"Coming Soon"}</DGText>
                                    <TouchableOpacity onPress={this.toggleLanguage}>
                                        <DGText style={styles.languageToggle}>{(Config.lang === "en") ? Config.i18n("name_ko") : Config.i18n("name_en")}</DGText>
                                    </TouchableOpacity>
                                </View>
                            </View> */}
                            {/* <View style={styles.settingsRowWrapper}>
                                <View style={styles.settingsTextWrapper}>
                                    <DGText style={styles.settingsText}>{Config.i18n("settingsNotificationsMute")}</DGText>
                                </View>
                                <View style={styles.settingsSwitchWrapper}>
                                    <Switch
                                        onValueChange={(val) => { this.changeMute(val); }}
                                        thumbColor={Styles.colors.buttonBackground}
                                        trackColor={{ false: Styles.colors.disabledGrey, true: 'limegreen', }}
                                        ios_backgroundColor={Styles.colors.disabledGrey}
                                        style={scaleUpSwitch}
                                        value={this.state.muteNotifications}
                                    />
                                </View>
                            </View> */}
                        </View>
                        {/* <View style={styles.passwordWrapper}>
                            <DGText style={styles.sectionText}>{Config.i18n("settingsChangePasswordTitle")}</DGText>
                            <DGText style={styles.settingsText}>{Config.i18n("settingsChangePasswordText")}</DGText>
                            <DGTextInput
                                placeholder={Config.i18n("settingsChangePasswordOld")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                onChangeText={(inStr) => { this.setState({ oldPassword: inStr }); }}
                                onEndEditing={() => this.setState({ oldPassword: this.state.oldPassword.trim() })}
                                value={this.state.oldPassword}
                                autoCapitalize='none'
                            />
                            <DGTextInput
                                placeholder={Config.i18n("settingsChangePasswordNew")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                onChangeText={(inStr) => { this.setState({ newPassword: inStr }); }}
                                onEndEditing={() => this.setState({ newPassword: this.state.newPassword.trim() })}
                                value={this.state.newPassword}
                                autoCapitalize='none'
                            />
                            <DGTextInput
                                placeholder={Config.i18n("settingsChangePasswordConfirm")}
                                placeholderTextColor={Styles.colors.textInputPlaceholder}
                                maxLength={36}
                                secureTextEntry={true}  // Obscures the letters (*'s).
                                textContentType="password"  // Allows autoentry of password from iOS keychain.
                                onChangeText={(inStr) => { this.setState({ confirmPassword: inStr }); }}
                                onEndEditing={() => this.setState({ confirmPassword: this.state.confirmPassword.trim() })}
                                value={this.state.confirmPassword}
                                autoCapitalize='none'
                            />
                            <TouchableOpacity
                                style={styles.buttonWrapper}
                                onPress={this.reauthenticate}>
                                <DGText style={styles.buttonText}>{Config.i18n("settingsChangePasswordButton")}</DGText>
                            </TouchableOpacity>
                        </View> */}
                    </View>
                </ScrollView>
                {refreshSpinner}
            </View >
        )
    }
}

const styles = StyleSheet.create({
    body: {
        flex: 1,
        width: '100%',
        padding: 20,
        backgroundColor: Styles.colors.lightGrey,
        // backgroundColor: 'pink',
    },
    languageToggleWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 14
    },
    deleteAcc: { color: 'red' },
    notificationWrapper: {
        marginTop: 20,
    },
    sectionText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 14,
    },
    settingsRowWrapper: {
        flexDirection: 'row',
        // marginHorizontal: 20,
        marginTop: 10,
    },
    settingsTextWrapper: {
        flex: 1,
    },
    settingsText: {
        fontSize: 14,
    },
    settingsSwitchWrapper: {
        width: 50,
        // borderWidth: 1, borderColor: 'red',
    },
    passwordWrapper: {
        marginTop: 20,
    },
    buttonWrapper: {
        marginTop: 10,
        width: 200,
        height: 40,
        justifyContent: "center",
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: 5,
        backgroundColor: Styles.colors.buttonBackground,
        // borderWidth: 1, borderColor: "black",
    },
    buttonText: {
        fontFamily: Styles.fonts.mainFontBold,
        color: Styles.colors.buttonTextColor,
        fontSize: 14,
    }
});