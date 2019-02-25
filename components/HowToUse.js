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
        renderList = [1, 2, 3];
        let List = []
        for (let i = 0; i < renderList.length; i++) {
            List.push(<View style={styles.qanda} key={i}>
                <Text style={styles.question}>{Config.i18n("howToUse" + renderList[i])}</Text>
                <Text style={styles.answer}>{Config.i18n("howToUseAnswer" + renderList[i])}</Text>
            </View>)

        }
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
});