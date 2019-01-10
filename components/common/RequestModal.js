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

// import ApiConn from '../services/ApiConn';

export default class RequestModal extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            notificationSwitch: true,
            gpsSwitch: true
        }
    }

    closeAndSave() {
        this.props.onRequestClose();

        // setting to storage to turn off notifications and gps by "if"
        Config.setToStorage("notifications", this.state.notificationSwitch == true ? "yes" : "no");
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
                <View>
                    <DGText>For best user experience</DGText>
                    <DGText>DamoGo needs to activate</DGText>
                    <DGText>these features</DGText>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Switch
                        value={this.state.notificationSwitch}
                        onValueChange={() => this.setState({ notificationSwitch: !this.state.notificationSwitch })} />
                    <DGText>
                        Turn on location to view
                        nearest stores with
                        discounted food
                    </DGText>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <Switch
                        value={this.state.gpsSwitch}
                        onValueChange={() => this.setState({ gpsSwitch: !this.state.gpsSwitch })} />
                    <DGText>
                        Get real time notifications
                        when stores upload new
                        discounted food
                    </DGText>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <DGText>You also can adjust this later</DGText>
                </View>
                <View style={{ flexDirection: "row" }}>
                    <DGButton
                        onPress={() => this.closeAndSave()}
                        text="Save and Close" />
                </View>
            </Modal>
        );
    }
}