import React from 'react';
import {
    View,
    ScrollView,
    Text,
    StyleSheet,
    Image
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
                <ScrollView contentContainerStyle={{ flexGrow: 1, maxWidth: '100%' }}>
                    <View style={styles.body}>
                        <View style={styles.qanda}>
                            <Image
                                style={{
                                    // maxWidth: 200,
                                    // flex: 1,
                                    minHeight: 200,
                                    maxHeight: 400,
                                    // backgroundColor: 'red'
                                }}
                                resizeMode='contain'
                                source={Config.images.howToIcon1}
                            />
                            <Text style={styles.question}>{Config.i18n("howToUse1")}</Text>
                            <Text style={styles.answer}>{Config.i18n("howToUseAnswer1")}</Text>
                        </View>
                        <View style={styles.qanda}>
                            <Image
                                style={{
                                    // width: 200,
                                    // flex: 1,
                                    minHeight: 200,
                                    maxHeight: 400
                                    // backgroundColor: 'red'
                                }}
                                resizeMode='contain'
                                source={Config.lang === 'en' ? Config.images.howToIcon2 : Config.images.howToIconKor2}
                            />
                            <Text style={styles.question}>{Config.i18n("howToUse2")}</Text>
                            <Text style={styles.answer}>{Config.i18n("howToUseAnswer2")}</Text>
                        </View>
                        <View style={styles.qanda}>
                            <Image
                                style={{
                                    // width: 200,
                                    // flex: 1,
                                    minHeight: 200,
                                    maxHeight: 400
                                    // backgroundColor: 'red'
                                }}
                                resizeMode='contain'
                                source={Config.images.howToIcon3}
                            />
                            <Text style={styles.question}>{Config.i18n("howToUse3")}</Text>
                            <Text style={styles.answer}>{Config.i18n("howToUseAnswer3")}</Text>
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
        // flex: 1
    },
    qanda: {
        marginVertical: 20,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        borderColor: Styles.colors.textInputBorder,
        borderBottomWidth: 1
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