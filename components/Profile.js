import React from 'react';
import {
    StyleSheet,
    // KeyboardAvoidingView,
    View,
    ScrollView,
    // Text,
    // TextInput,
    // Image,
    // TouchableOpacity,
    Dimensions,
    Alert,
    BackHandler,
} from 'react-native'

import { NavigationActions } from 'react-navigation';
import Analytics from 'appcenter-analytics';

import Config from './common/Config';
import Styles from './common/Styles';
import Header from './common/Header';
import LoadingPopup from './common/LoadingPopup';
import DGTextInput from './common/DGTextInput';
import DGButton from './common/DGButton';
import DGUploadedImage from './common/DGUploadedImage';

import ApiConn from './services/ApiConn';

export default class Profile extends React.Component {
    static navigationOptions = { header: null, }

    constructor(props) {
        super(props);

        this.state = {
            // Fill with values from Config.
            name: Config.name === Config.phone ? '' : Config.name,
            phone: Config.phone,
            image_path: Config.image_path,

            refreshing: false,  // For spinner while saving template.
        }

        this.changesMade = false;
    }

    componentDidMount() {
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress);
    }

    handleBackPress = () => {  // Need to use the arrow here, as it is passed for both adding and removing as an event handler.
        Config.log(3, "Profile: backPressed.");

        Config.log(5, "Profile: backPressed: this.changesMade:", this.changesMade);
        if (this.changesMade) {
            Alert.alert(
                Config.i18n("alertChangesMadeTitle"),
                Config.i18n("alertChangesMadeText"),
                [
                    {
                        text: Config.i18n("alertDiscard"), onPress: () => {
                            Config.log(5, "Profile: handleBackPress: Cancelled.");
                            this.props.navigation.goBack();
                        }
                        , style: 'cancel'
                    },
                    {
                        text: Config.i18n("alertSave"), onPress: async () => {
                            Config.log(5, "Profile: handleBackPress: Saving!");
                            this.saveProfilePressed();
                        }
                    },
                ]);
        }
        else {
            this.props.navigation.goBack();
        }

        return true;  // Need this for the BackHandler to not propagate.
    }

    handleNewPic(inPic) {
        Config.log(5, "Profile: handleNewPic: inPic:", inPic);

        this.changesMade = true;

        ApiConn.sendPic(inPic)
            .then((results) => {
                Config.log(5, "DGText: changeImage: SUCCESS. New image URL: ", results[0]);

                this.setState({
                    refreshing: false,
                    image_path: results[0],
                });

                // this.props.navigation.goBack();  // Go back to the template list!
                // ApiConn.getListOfTemplates();  // Force new list of templates!
            })
            .catch((error) => {
                // this.setState({ refreshing: false, });
                Analytics.trackEvent("ERROR: changeImage", { "Error": JSON.stringify(error) });
                Config.log(1, "DGText: changeImage: ERROR:", error);
            });
    }

    saveProfilePressed = () => {
        Config.log(5, "Profile: saveProfilePressed: this.state:", this.state);

        this.setState({ refreshing: true, });  // Start the spinner!

        if (this.changesMade) {
            ApiConn.updateProfile(this.state)
                .then(() => {
                    this.setState({ refreshing: false, });  // Stop the spinner!
                    Alert.alert(Config.i18n("alertProfileSavedTitle"), Config.i18n("alertProfileSavedText"));
                    // this.props.navigation.navigate("Splash");
                    Config.mainNavigation.reset([NavigationActions.navigate({ routeName: "Splash" })], 0);
                })
                .catch((error) => {
                    Analytics.trackEvent("ERROR: saveProfilePressed: updateStoreProfile", { "Error": JSON.stringify(error) });
                    Config.log(1, "Profile: saveProfilePressed: updateStoreProfile: CATCH: ERROR:", error);
                    this.changesMade = false // No changes made dont let it try to update profile next time. Otherwise infinite loop if you change and change back to original one.
                    this.setState({ refreshing: false, });  // Stop the spinner!
                    Alert.alert(Config.i18n("alertNoChangesTitle"), Config.i18n("alertNoChangesText"));
                });
        }
        else {
            this.setState({ refreshing: false, });
        }

    }

    render() {
        Config.log(5, "Profile: render: Config:", Config, "this.state:", this.state);

        let loadingIcon = null;
        if (this.state.refreshing) {
            loadingIcon = (<LoadingPopup />);
        }

        const thisName = this.props.navigation.state.params.name;
        Config.log(5, "Profile: render: thisName:", thisName);

        let thisPic = Config.images.noFoodPic;
        if (this.state.image_path !== "") thisPic = { uri: Config.apiUrl + this.state.image_path, };
        else if (Config.image_path !== null && Config.image_path !== "") thisPic = { uri: Config.apiUrl + Config.image_path };
        Config.log(5, "Profile: render: thisPic:", thisPic);

        // Need to use Dimensions for the ScrollView crappiness.
        const fullWidth = Dimensions.get('window').width; //full width

        return (
            // <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Styles.colors.backgroundWhite, }} behavior="position">
            <View style={[Styles.common.mainContainer, styles.mainContainer]}>
                <Header
                    style={styles.headerText}
                    title={thisName}
                    left={{ icon: '\uf053', onPress: this.handleBackPress, }}
                />
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={[Styles.common.mainBody, styles.mainBody]}>
                        <DGUploadedImage
                            source={thisPic}
                            onChange={(inPic) => this.handleNewPic(inPic)}
                        />
                        <View style={styles.inputsWrapper}>
                            <DGTextInput
                                style={styles.inputText}
                                placeholder={Config.i18n("placeholderName")}
                                onChangeText={(inStr) => { this.changesMade = true; this.setState({ name: inStr }); }}
                                value={this.state.name}
                                icon={'\uf2bb'}
                                autoCapitalize='words'
                                textContentType='name'
                                maxLength={45}
                            />
                            {/* <DGTextInput
                                style={styles.inputText}
                                placeholder={Config.i18n("placeholderPhone")}
                                onChangeText={(inStr) => { this.changesMade = true; this.setState({ phone: inStr }); }}
                                value={this.state.phone}
                                keyboardType="numeric"
                                icon={'\uf095'}
                                textContentType='telephoneNumber'
                                maxLength={20}
                            /> */}
                            {/* {this.renderStandardInput("Store", "user_name", false)}
                            {this.renderStandardInput("Owner", "owner_name")}
                            {this.renderStandardInput("Address", "postal_address")}
                            {this.renderStandardInput("Phone", "phone_num")}
                            {this.renderStandardInput("Web", "homepage")}
                            {this.renderStandardInput("Days", "open_days")}
                            {this.renderStandardInput("Hours", "open_hours")} */}
                            <DGButton
                                style={styles.buttonWrapper}
                                text={Config.i18n("buttonSaveProfile")}
                                onPress={this.saveProfilePressed}
                            />
                        </View>
                    </View>
                </ScrollView>
                {loadingIcon}
            </View>
            //</KeyboardAvoidingView>
        );
    }
}

const styles = StyleSheet.create({
    // mainContainer: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.
    // mainBody: { flex: 0, },  // Flex values screw up KeyboardAvoidingViews.

    inputsWrapper: {
        width: '100%',
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    inputLabel: {
    },
    inputText: {
        width: 250,
    },
    buttonWrapper: {
        marginTop: 20,
        width: 200,
    },
})