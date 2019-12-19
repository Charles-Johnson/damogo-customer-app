import React from 'react';
import {
    View,
    ScrollView,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Dimensions
} from 'react-native'

import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
import DGButton from './common/DGButton';
import { StackActions, NavigationActions } from 'react-navigation';
import DGUploadedImage from './common/DGUploadedImage';

export default class WelcomeBack extends React.Component {
    state = {
        name: Config.name,
        phone: Config.phone,
        image_path: Config.image_path,
    }
    static navigationOptions = { header: null, }

    resetToCarousel = () => {
        const resetAction = StackActions.reset({  // Redirect to MainDrawer.
            index: 0,
            actions: [NavigationActions.navigate({ routeName: 'Carousel' })],
        });
        this.props.navigation.dispatch(resetAction);
    };

    render() {
        Config.log(3, "WelcomeBack: render.");
        // Config.log(5, "HowToUse: render: this.props:", this.props);
        // TODO move to constants
        const fullWidth = Dimensions.get('window').width; //full width
        let thisPic = Config.images.noFoodPic;
        if (this.state.image_path !== "") thisPic = { uri: Config.apiUrl + this.state.image_path, };
        else if (Config.image_path !== null && Config.image_path !== "") thisPic = { uri: Config.apiUrl + Config.image_path };
        Config.log(5, "Profile: render: thisPic:", thisPic);

        return (
            <View style={Styles.common.mainContainer}>
                <ScrollView contentContainerStyle={{ flexGrow: 1, width: fullWidth, }}>
                    <View style={[Styles.common.mainBody, styles.mainBody]}>
                        <Image style={styles.pic} resizeMode='cover' source={thisPic} />
                        <View style={styles.inputsWrapper}>
                            <DGText
                                style={styles.inputText}>
                                {Config.name}
                            </DGText>
                            <DGText
                                style={styles.inputText}>
                                {Config.phone}
                            </DGText>
                            <DGButton
                                // TODO i18n
                                text={"Continue as ..."}
                                onPress={this.resetToCarousel} />
                            <TouchableOpacity
                                // TODO disable and delete
                                onPress={() => { }}>
                                <Text>Not you?</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    body: {
        margin: 20,
        // flex: 1
    },
    inputText: {
        width: 250,
    },
    pic: {
        width: 150,
        height: 150,
        // borderRadius: 5,
        // borderWidth: 2, borderColor: Styles.colors.darkGrey,
    },

});