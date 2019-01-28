import React from 'react';
import {
    View,
    ScrollView,
    Text,
    StyleSheet
} from 'react-native'

import Header from './common/Header';
import Config from './common/Config';
import Styles from './common/Styles';
import DGText from './common/DGText';
export default class HowToUse extends React.Component {
    static navigationOptions = { header: null, }

    render() {
        Config.log(3, "HowToUse: render.");
        // Config.log(5, "HowToUse: render: this.props:", this.props);

        // const thisName = "How to Use";
        const thisName = this.props.navigation.state.params.name;

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView>
                    <View style={styles.body}>
                        <DGText style={styles.text}>{Config.i18n("howToUse")}</DGText>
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
        // fontFamily: Styles.fonts.mainFontRegular,
        // fontSize: 20,
    }
});