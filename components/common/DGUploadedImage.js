import React from 'react';
import {
    TouchableOpacity,
    Image,
    View,
    Text,
    StyleSheet,
} from 'react-native';

import Config from './Config';
import Styles from './Styles';

import ImagePicker from 'react-native-image-picker';

export default class DGUploadedImage extends React.Component {

    // When the user clicks on the image to change it.
    changeImage() {
        Config.log(3, "DGText: changeImage.");

        const options = {
            title: Config.i18n("popupTitleSelectImage"),
            // customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
            storageOptions: {
                skipBackup: true,
                path: 'damogo',
                waitUntilSaved: true,  // Without this, IOS pukes and doesn't send anything for POST or FILE.
                cameraRoll: true,  // Without this, IOS pukes and doesn't send anything for POST or FILE.
            },
            maxWidth: Config.UPLOAD_IMAGE_MAX_WIDTH,
            maxHeight: Config.UPLOAD_IMAGE_MAX_HEIGHT,
            quality: Config.UPLOAD_IMAGE_QUALITY,
            noData: true,
        };

        ImagePicker.showImagePicker(options, (response) => {
            // ImagePicker.launchImageLibrary(options, (response) => {
            Config.log(3, "DGText: changeImage: showImagePicker: response:", response);

            if (response.didCancel) {
                Config.log(3, "DGText: changeImage: showImagePicker: cancelled.");
            }
            else if (response.error) {
                Config.log(3, "DGText: changeImage: showImagePicker: Error: ", response.error);
            }
            else {
                // All went well -- the user chose or took a pic
                // const source = { uri: response.uri };

                // You can also display the image using data:
                // const source = { uri: 'data:image/jpeg;base64,' + response.data };

                this.props.onChange(response);  // Send it back to the parent component!
            }
        });
    }

    render() {
        return (
            <TouchableOpacity
                style={[styles.picWrapper, this.props.style]}
                onPress={() => this.changeImage()}
            >
                <Image style={styles.pic} resizeMode='cover' source={this.props.source} />
                <View style={styles.picEditWrapper}>
                    <Text style={styles.picEdit}>{'\uf044'}</Text>
                </View>
            </TouchableOpacity>
        );
    }
}

const styles = StyleSheet.create({
    picWrapper: {
        marginTop: 20,
        marginBottom: 10,
        width: 150,
        height: 150,
        borderRadius: 5,
        borderWidth: 3, borderColor: Styles.colors.medBlue1,
        overflow: 'hidden',
        position: 'relative',
    },
    pic: {
        width: 150,
        height: 150,
        // borderRadius: 5,
        // borderWidth: 2, borderColor: Styles.colors.darkGrey,
    },
    picEditWrapper: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        right: 0,
        bottom: 0,
        borderTopLeftRadius: 5,
        paddingTop: 8,
        paddingRight: 5,
        paddingBottom: 7,
        paddingLeft: 10,
        backgroundColor: Styles.colors.medBlue1,
    },
    picEdit: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 18,
        color: Styles.colors.textWhite,
    },
});