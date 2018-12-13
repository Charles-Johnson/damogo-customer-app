import React from 'react';
import {
    View,
    ScrollView,
    Text,
    TouchableOpacity,
    Linking,
    StyleSheet,
} from 'react-native'

import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';

export default class CustomerSupport extends React.Component {
    static navigationOptions = { header: null, }

    mailPressed = () => {
        Config.log(5, "CustomerSupport: mailPressed.");
        Linking.openURL(`mailto:${Config.customerServiceEmail}?subject=Store App - Support Request`);
    }

    render() {
        Config.log(3, "CustomerSupport: render.");
        // Config.log(5, "CustomerSupport: render: this.props:", this.props);

        // const thisName = "Customer Support";
        const thisName = this.props.navigation.state.params.name;

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView>
                    <View style={styles.body}>
                        <Text style={styles.text}>
                            For any assistance, please don't hesitate to contact us at:
                        </Text>
                        <TouchableOpacity style={styles.mailLink} onPress={this.mailPressed}>
                            <Text style={styles.mailText}>{Config.customerServiceEmail}!</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        )
    }
}

const styles = StyleSheet.create({
    body: {
        margin: 20,
    },
    text: {
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 20,
    },
    mailLink: {
        margin: 20,
    },
    mailText: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 24,
        color: Styles.colors.textBlue,
        textAlign: 'center',
    },
});