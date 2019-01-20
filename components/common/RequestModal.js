import React from 'react';
import {
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
    Modal,
    Alert,
    Switch,
} from 'react-native';

import Styles from './Styles';
import Config from './Config';
import DGText from './DGText';
import DGButton from './DGButton';
import ApiConn from './../services/ApiConn';
// import ApiConn from '../services/ApiConn';

export default class RequestModal extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            notificationSwitch: true,
            gpsSwitch: true,
        }
    }
    componentDidMount(){
        // at first launch they are empty and not null
        // if empty leave default on both true
        if (Config.notifications!==""){
            this.setState({notificationSwitch:Config.notifications==="yes"?true:false})
        }
        if (Config.gps!==""){
            this.setState({gpsSwitch:Config.gps==="yes"?true:false})
        }
    }
    
    closeAndSave() {
        this.props.onRequestClose();

        // TODO backend request
        Config.setToStorage("notifications", this.state.notificationSwitch == true ? "yes" : "no")
            .then(()=>{
                ApiConn.changeNotification(this.state.notificationSwitch == true ? "yes" : "no")
            })
        Config.setToStorage("gps", this.state.gpsSwitch == true ? "yes" : "no");

        // function to reset navigation to MainDrawer
        this.props.resetToMainDrawer();
    }

    render() {
        return (
            <Modal
                {...this.props}
                transparent={true}
                animationType="slide"
            >
            <View style={{flex:1}}></View>
            <View style={styles.modalFilter}>
                {/* <View>
                    <View style={styles.modalHeader}>
                        <TouchableOpacity style={styles.modalHeaderCloseWrapper} onPress={this.props.onRequestClose}>
                            <DGText style={styles.modalHeaderIcon}>{'\uf060'}</DGText>
                        </TouchableOpacity>
                        <DGText style={[styles.modalHeaderIcon, styles.modalFilterIcon]}>{'\uf0f3'}</DGText>
                        <DGText style={styles.modalHeaderText}>{Config.i18n("permissionModalTitle")}</DGText>
                    </View>
                </View> */}
                <View style={styles.modalSectionWrapper}>
                    <DGText style={styles.modalTextTitle}>
                        {Config.i18n("permissionModalTitle")}
                    </DGText>
                </View>
                <View style={styles.modalSectionWrapper}>
                    <View style={styles.modalSubSection}>
                        <Switch
                            value={this.state.notificationSwitch}
                            onValueChange={() => this.setState({ notificationSwitch: !this.state.notificationSwitch })} />
                        <DGText style={styles.modalText}>
                            {Config.i18n("permissionModalLocation")}
                        </DGText>
                    </View>
                    <View style={styles.modalSubSectionMinusUpper}>
                        <Switch
                            value={this.state.gpsSwitch}
                            onValueChange={() => this.setState({ gpsSwitch: !this.state.gpsSwitch })} />
                        <DGText style={styles.modalText}>
                            {Config.i18n("permissionModalNotifications")}
                        </DGText>
                    </View>
                </View>
                
                <View style={styles.modalFooter}>
                    <DGText style={styles.modalText}>
                        {Config.i18n("permissionModalLater")}
                    </DGText>
                </View>

                <View style={styles.buttonSave}>
                    <DGButton
                        onPress={() => this.closeAndSave()}
                        text={Config.i18n("permissionModalButton")}
                        style={{width:80,borderRadius:40}}/>
                </View>
            </View>
            <View style={{flex:1}}></View>

            </Modal>
        );
    }
}

const styles = StyleSheet.create({
    modalFilter: {
        flex: 2,
        marginLeft: 30,
        marginRight: 30,
        // marginTop: 150,
        // marginBottom: 150,
        padding: 15,
        borderRadius: 10,
        backgroundColor: Styles.colors.darkBlue2,
    },
    modalText: {
        color: Styles.colors.textWhite,
    },
    modalTextTitle: {
        color: Styles.colors.textWhite,
        fontSize:35,
        textAlign:'center',
        padding:10
    },
    modalFooter:{
        color: Styles.colors.textWhite,
        paddingVertical:10,
        paddingTop:15,
        flexDirection:'row',
        justifyContent:'center',

    },
    modalHeader: {
        flexDirection: 'row',
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: Styles.colors.darkGrey,
    },
    modalHeaderCloseWrapper: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 40,
        // backgroundColor: 'red',
    },
    modalHeaderIcon: {
        fontFamily: Styles.fonts.awesomeSolid,
        fontSize: 20,
        color: Styles.colors.textWhite,
    },
    modalFilterIcon: {
        fontSize: 12,
    },
    modalHeaderText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 15,
        color: Styles.colors.textWhite,
        marginLeft: 10,
    },
    modalSectionWrapper: {
        // paddingBottom: 15,
        // marginVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
        // borderBottomWidth: 0.5,
        // borderBottomColor: Styles.colors.darkGrey,
    },
    modalSubSection:{
        paddingHorizontal:25,
        paddingVertical:20,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection:'row'
    },
    modalSubSectionMinusUpper:{
        paddingHorizontal:25,
        paddingVertical:20,
        paddingTop:-20,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection:'row'
    },
    buttonSave:{
        flexDirection:'row',
        justifyContent:'flex-end',
        paddingRight:20,
        fontFamily: Styles.fonts.awesomeSolid,

    }

});