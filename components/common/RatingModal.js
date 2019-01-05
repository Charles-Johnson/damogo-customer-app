import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
    Modal,
    Alert,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import DGButton from './DGButton';

// import ApiConn from '../services/ApiConn';

export default class RatingModal extends React.Component {
    state = {
        ratingScore: 0,
    }

    changesMade = false;

    starPressed(inNew) {
        Config.log(3, "RatingModal: starPressed.");

        this.changesMade = true;

        this.setState({ ratingScore: inNew, });
    }

    handleBackPress() {
        if (this.changesMade) {
            Alert.alert(
                Config.i18n("alertChangesMadeTitle"),
                Config.i18n("alertChangesMadeText"),
                [
                    {
                        text: Config.i18n("alertDiscard"), onPress: () => {
                            Config.log(5, "RatingModal: handleBackPress: Cancelled.");
                            this.props.onRequestClose();
                        }
                        , style: 'cancel'
                    },
                    {
                        text: Config.i18n("alertSave"), onPress: async () => {
                            Config.log(5, "RatingModal: handleBackPress: Saving!");
                            this.props.onNewRating(this.state.ratingScore);
                        }
                    },
                ]);
        }
        else {
            this.props.onRequestClose();
        }

    }

    render() {
        return (
            <Modal
                {...this.props}
                animationType="slide"
                transparent={true}
            >
                <View style={styles.overlay}>
                    <View style={styles.main}>
                        <TouchableOpacity style={styles.modalHeaderCloseWrapper} onPress={() => this.handleBackPress()}>
                            <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                            {/* <DGText style={styles.modalHeaderIcon}>x</DGText> */}
                        </TouchableOpacity>
                        <View style={styles.titleWrapper}>
                            {/* <DGText style={styles.titleIcon}>{'\uf0f3'}</DGText> */}
                            <DGText style={styles.titleText}>{Config.i18n("ratingModalTitle")}</DGText>
                        </View>
                        <View style={styles.descWrapper}>
                            <DGText style={styles.descText}>{Config.i18n("ratingModalText")}</DGText>
                        </View>
                        <View style={styles.rowOfStars}>
                            <TouchableWithoutFeedback style={styles.modalPickupTextWrapper} onPress={() => this.starPressed(1)}>
                                <DGText style={[styles.starIcon, (this.state.ratingScore >= 1) ? styles.starEnabled : null]}>{'\uf005'}</DGText>
                            </TouchableWithoutFeedback>
                            <TouchableWithoutFeedback style={styles.modalPickupTextWrapper} onPress={() => this.starPressed(2)}>
                                <DGText style={[styles.starIcon, (this.state.ratingScore >= 2) ? styles.starEnabled : null]}>{'\uf005'}</DGText>
                            </TouchableWithoutFeedback>
                            <TouchableWithoutFeedback style={styles.modalPickupTextWrapper} onPress={() => this.starPressed(3)}>
                                <DGText style={[styles.starIcon, (this.state.ratingScore >= 3) ? styles.starEnabled : null]}>{'\uf005'}</DGText>
                            </TouchableWithoutFeedback>
                            <TouchableWithoutFeedback style={styles.modalPickupTextWrapper} onPress={() => this.starPressed(4)}>
                                <DGText style={[styles.starIcon, (this.state.ratingScore >= 4) ? styles.starEnabled : null]}>{'\uf005'}</DGText>
                            </TouchableWithoutFeedback>
                            <TouchableWithoutFeedback style={styles.modalPickupTextWrapper} onPress={() => this.starPressed(5)}>
                                <DGText style={[styles.starIcon, (this.state.ratingScore >= 5) ? styles.starEnabled : null]}>{'\uf005'}</DGText>
                            </TouchableWithoutFeedback>
                        </View>
                        <DGButton
                            style={styles.saveButton}
                            text={Config.i18n("alertSubmit")}
                            onPress={() => this.props.onNewRating(this.state.ratingScore)}
                        />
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
        backgroundColor: Styles.colors.darkBlue2,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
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
    rowOfStars: {
        flexDirection: 'row'
    },
    modalPickupTextWrapper: {
        // marginTop: 20,
        // paddingVertical: 5,
        // paddingHorizontal: 10,
        // borderWidth: 1,
        // borderColor: Styles.colors.textBlue,
        // borderRadius: 10,
    },
    starIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        color: Styles.colors.disabledGrey,
        fontSize: 30,
        marginHorizontal: 5,
        paddingVertical: 20,
    },
    starEnabled: {
        color: Styles.colors.textBlue,
    },
    saveButton: {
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
});