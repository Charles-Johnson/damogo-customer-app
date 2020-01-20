import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    Image,
    View,
    Modal,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import DGButton from './DGButton';

import Analytics from 'appcenter-analytics';
import QRGenerator from '../services/QRGenerator';

export default class QRModal extends React.Component {
    generateQR(text, options) {
        Config.log(3, "QRModal: generateQR.");

        options = options || {};
        let typeNumber = options.typeNumber || 4;
        let errorCorrectLevel = options.errorCorrectLevel || 'M';
        let size = options.size || 500;

        let qr;

        try {
            Config.log(3, "QRModal: generateQR: qrcode: text:", text, "typeNumber:", typeNumber, "errorCorrectLevel:", errorCorrectLevel);
            qr = QRGenerator(typeNumber, errorCorrectLevel);
            qr.addData(text);
            qr.make();
        } catch (e) {
            Analytics.trackEvent("ERROR: generateQR", { "Error": JSON.stringify(e) });
            if (typeNumber >= 40) {
                // throw new Error('Text too long to encode');
                Config.log(1, "QRModal: generateQR: qrcode: ERROR:", e);
            } else {
                Config.log(1, "QRModal: generateQR: qrcode: Going to to try the next type:", e);

                return generateQR(text, {
                    size: size,
                    errorCorrectLevel: errorCorrectLevel,
                    typeNumber: typeNumber + 1
                });
            }
        }

        // calc cellsize and margin
        let cellsize = parseInt(size / qr.getModuleCount());
        let margin = parseInt((size - qr.getModuleCount() * cellsize) / 2);

        return qr.createImgTag(cellsize, margin, size);
    };

    render() {
        let qrCodeImg = null;
        if (Config.exists("qrData", this.props) && this.props.qrData !== "") {
            const qrCode = this.generateQR(JSON.stringify(this.props.qrData));

            qrCodeImg = (
                <View style={styles.qrWrapper}>
                    <Image
                        style={styles.qrCodeImg}
                        source={{ uri: qrCode }}
                        resizeMode="contain"
                    />
                    <DGText style={styles.qrCodeText}>{this.props.qrData.receipt_code}</DGText>
                </View>
            );
        }
        else {
            qrCodeImg = (<View style={styles.qrWrapper}></View>)
        }

        return (
            <Modal
                {...this.props}
                animationType="slide"
                transparent={true}
            >
                <View style={styles.overlay}>
                    <View style={styles.main}>
                        <TouchableOpacity style={styles.modalHeaderCloseWrapper} onPress={this.props.onRequestClose}>
                            <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                            {/* <DGText style={styles.modalHeaderIcon}>x</DGText> */}
                        </TouchableOpacity>
                        <View style={styles.titleWrapper}>
                            {/* <DGText style={styles.titleText}>{Config.i18n("qrModalTitle")}</DGText> */}
                            <DGText style={styles.titleText}>{this.props.title}</DGText>
                        </View>
                        <View style={styles.descWrapper}>
                            <DGText style={styles.descText}>{Config.i18n("qrModalText")}</DGText>
                        </View>
                        {qrCodeImg}
                        <View style={styles.buttonWrapper}>
                            <DGButton
                                style={styles.closeButton}
                                text={Config.i18n("alertClose")}
                                onPress={this.props.onRequestClose}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        );
    }
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: Styles.colors.whiteOverlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    main: {
        width: '100%',
        backgroundColor: Styles.colors.darkBlue2,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
    },
    modalHeaderCloseWrapper: {
        position: 'absolute',
        left: 20,
        top: 20,
        width: 40,
        // backgroundColor: 'red',
    },
    modalHeaderIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.textWhite,
    },
    titleWrapper: {
        // marginTop: 20,
    },
    titleText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 25,
        color: Styles.colors.textWhite,
    },
    descWrapper: {
        marginTop: 10,
    },
    descText: {
        color: Styles.colors.lightGrey,
        textAlign: 'center',
    },

    qrWrapper: {
        height: 275,
        width: '100%',
        backgroundColor: Styles.colors.backgroundWhite,
        marginVertical: 20,
        padding: 20,
    },
    qrCodeImg: {
        width: '100%',
        height: 200,
    },
    qrCodeText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 20,
        textAlign: 'center',
        padding: 10,
    },

    closeButton: {
    },

});