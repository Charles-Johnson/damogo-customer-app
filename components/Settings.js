import React from 'react';
import {
    View,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    Switch,
    Dimensions,
    Alert,
    StyleSheet,
} from 'react-native'

import firebase from 'react-native-firebase';

import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';

export default class SettingScreen extends React.Component {
    static navigationOptions = { header: null, }

    state = {
        pushNotifications: true,
        muteNotifications: false,
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    }

    changePasswordPressed = () => {
        Config.log(3, "SettingScreen: changePasswordPressed.");

        if (this.state.newPassword === this.state.confirmPassword) {
            this.changePassword(this.state.oldPassword, this.state.newPassword);
        }
    }

    // Per reac-native-firebase docs for updatePassword:
    // Important: this is a security sensitive operation that requires the user to have recently signed in.
    // If this requirement isn't met, ask the user to authenticate again and then call User#reauthenticateWithCredential.
    reauthenticate = (currentPassword) => {
        var user = firebase.auth().currentUser;
        var cred = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        return user.reauthenticateWithCredential(cred);
    }

    changePassword = (currentPassword, newPassword) => {
        Config.log(3, "SettingScreen: changePassword.");

        this.reauthenticate(currentPassword)
            .then(() => {
                Config.log(5, "SettingScreen: changePassword: reauthenticate: then.");

                var user = firebase.auth().currentUser;
                user.updatePassword(newPassword)
                    .then(() => {
                        Config.log(5, "SettingScreen: changePassword: reauthenticate: updatePassword: SUCCESS.");
                        console.log("Password updated!");
                    })
                    .catch((error) => {
                        // if (error.code)
                        Config.log(1, "SettingScreen: changePassword: reauthenticate: updatePassword: CATCH: error:", error);
                        Alert.alert("Password Error", "There was a problem changing your password. Please check your new password and try again.");
                    });
            })
            .catch((error) => {
                Config.log(1, "SettingScreen: changePassword: reauthenticate: CATCH: error:", error);
                Alert.alert("Password Error", "There was a problem with your old password. Please re-enter it and try again.");
            });
    }

    render() {
        Config.log(3, "SettingScreen: render.");
        // Config.log(5, "Faq: render: this.props:", this.props);

        // const thisName = "FAQ";
        const thisName = this.props.navigation.state.params.name;

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={styles.body}>
                        <View style={styles.notificationWrapper}>
                            <Text style={styles.sectionText}>NOTIFICATIONS</Text>
                            <View style={styles.settingsRowWrapper}>
                                <View style={styles.settingsTextWrapper}>
                                    <Text style={styles.settingsText}>Enable notifications for new customer purchases.</Text>
                                </View>
                                <View style={styles.settingsSwitchWrapper}>
                                    <Switch
                                        onValueChange={(val) => { this.setState({ pushNotifications: val }); }}
                                        thumbColor={Styles.colors.darkBlue1}
                                        style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], }}
                                        value={this.state.pushNotifications}
                                    />
                                </View>
                            </View>
                            <View style={styles.settingsRowWrapper}>
                                <View style={styles.settingsTextWrapper}>
                                    <Text style={styles.settingsText}>Mute notification sounds.</Text>
                                </View>
                                <View style={styles.settingsSwitchWrapper}>
                                    <Switch
                                        onValueChange={(val) => { this.setState({ muteNotifications: val }); }}
                                        thumbColor={Styles.colors.buttonBackground}
                                        style={{ transform: [{ scaleX: 1.25 }, { scaleY: 1.25 }], }}
                                        value={this.state.muteNotifications}
                                    />
                                </View>
                            </View>
                        </View>
                        <View style={styles.passwordWrapper}>
                            <Text style={styles.sectionText}>CHANGE PASSWORD</Text>
                            <Text style={styles.settingsText}>Passwords must to be at least 6 characters.</Text>
                            <View style={[Styles.common.textInputWrapper, { backgroundColor: Styles.colors.backgroundWhite, }]}>
                                <TextInput
                                    style={Styles.common.textInput}
                                    placeholder="Old Password"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    maxLength={36}
                                    secureTextEntry={true}  // Obscures the letters (*'s).
                                    textContentType="password"  // Allows autoentry of password from iOS keychain.
                                    onChangeText={(inStr) => { this.setState({ oldPassword: inStr }); }}
                                    value={this.state.oldPassword}
                                />
                            </View>
                            <View style={[Styles.common.textInputWrapper, { backgroundColor: Styles.colors.backgroundWhite, }]}>
                                <TextInput
                                    style={Styles.common.textInput}
                                    placeholder="New Password"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    maxLength={36}
                                    secureTextEntry={true}  // Obscures the letters (*'s).
                                    textContentType="password"  // Allows autoentry of password from iOS keychain.
                                    onChangeText={(inStr) => { this.setState({ newPassword: inStr }); }}
                                    value={this.state.newPassword}
                                />
                            </View>
                            <View style={[Styles.common.textInputWrapper, , { backgroundColor: Styles.colors.backgroundWhite, }]}>
                                <TextInput
                                    style={Styles.common.textInput}
                                    placeholder="Confirm New Password"
                                    placeholderTextColor={Styles.colors.textInputPlaceholder}
                                    underlineColorAndroid="transparent"
                                    maxLength={36}
                                    secureTextEntry={true}  // Obscures the letters (*'s).
                                    textContentType="password"  // Allows autoentry of password from iOS keychain.
                                    onChangeText={(inStr) => { this.setState({ confirmPassword: inStr }); }}
                                    value={this.state.confirmPassword}
                                />
                            </View>
                            <TouchableOpacity
                                style={styles.buttonWrapper}
                                onPress={this.changePasswordPressed}>
                                <Text style={styles.buttonText}>SAVE PASSWORD</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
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
    notificationWrapper: {},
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
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 16,
    },
    settingsSwitchWrapper: {
        width: 50,
        // borderWidth: 1, borderColor: 'red',
    },
    passwordWrapper: {
        marginTop: 40,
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