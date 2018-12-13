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

export default class Faq extends React.Component {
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
                        <View style={styles.qanda}>
                            <Text style={styles.question}>Test question number one?</Text>
                            <Text style={styles.answer}>Test answer number one</Text>
                        </View>
                        <View style={styles.qanda}>
                            <Text style={styles.question}>Another test question with number two?</Text>
                            <Text style={styles.answer}>And another test answer with number number two</Text>
                        </View>
                        <View style={styles.qanda}>
                            <Text style={styles.question}>This is very long question that is needed to be here but lorem ipsum is too absurd to be here and anyways this text is also not great so yah?</Text>
                            <Text style={styles.answer}>The answer for long question might be short but i will make it long so we can see where it goes in terms of sizing and where to put the question and the answer, mb on the sides mb in middle or center so this should be enough for the first time</Text>
                        </View>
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