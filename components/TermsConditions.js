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

export default class TermsConditions extends React.Component {
    static navigationOptions = { header: null, }

    render() {
        Config.log(3, "Faq: render.");
        // Config.log(5, "Faq: render: this.props:", this.props);

        // const thisName = "FAQ";
        const thisName = this.props.navigation.state.params.name;
        let List = <Text style={styles.answer}>{Config.i18n("termsOfUse")}</Text>
        return (
            <View style={Styles.common.mainContainer}>
                <Header style={styles.headerText} title={thisName} left="back" />
                <ScrollView>
                    <View style={styles.body}>
                        {List}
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
    qanda: {
        marginBottom: 20,
    },
    question: {
        fontFamily: Styles.fonts.mainFontBold,
        fontSize: 18,
        color: Styles.colors.textBlue,
    },
    answer: {
        marginTop: 5,
        fontFamily: Styles.fonts.mainFontRegular,
        fontSize: 18,
    },
})