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

export default class AboutDamogo extends React.Component {
    static navigationOptions = { header: null, }

    render() {
        Config.log(3, "Faq: render.");
        // Config.log(5, "Faq: render: this.props:", this.props);

        // const thisName = "FAQ";
        const thisName = this.props.navigation.state.params.name;

        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView>
                    <View style={styles.body}>
                        <DGText style={styles.bodyText}>{Config.i18n("aboutDamogo")}</DGText>
                        <DGText style={styles.legalInfo}>{Config.i18n("aboutDamogoLegalInfo")}</DGText>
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
    bodyText: {
        marginTop: 5,
        flexWrap: 'wrap',
        lineHeight: 20,
    },
    legalInfo: {
        fontSize: 14,
        marginTop: 20,
        flexWrap: 'wrap',
        lineHeight: 20,
    },
})