import React from 'react'
import {View, ScrollView, Text, StyleSheet} from 'react-native'

import Header from 'src/components/Header'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import {RouteProp} from '@react-navigation/native'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

type Props = {
  route: RouteProp<MainStackParamList, 'Faq'>
  navigation: StackNavigationProp<MainStackParamList, 'Faq'>
}

export default class Faq extends React.Component<Props> {
  static navigationOptions = {header: null}

  render() {
    Config.log(3, 'Faq: render.')
    // Config.log(5, "Faq: render: this.props:", this.props);

    // const thisName = "FAQ";
    const thisName = this.props.route.params.name
    let List = []
    const questions = Config.i18nArray('faqQuestion')
    const answers = Config.i18nArray('faqAnswer')
    for (let i = 0; i < 8; i++) {
      List.push(
        <View style={styles.qanda} key={i}>
          <Text style={styles.question}>{questions[i]}</Text>
          <Text style={styles.answer}>{answers[i]}</Text>
        </View>
      )
    }
    return (
      <View style={Styles.common.mainContainer}>
        <Header
          title={thisName}
          left="back"
          navigation={this.props.navigation}
        />
        <ScrollView>
          <View style={styles.body}>{List}</View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    margin: 20
  },
  qanda: {
    marginBottom: 20
  },
  question: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 18,
    color: Styles.colors.textBlue
  },
  answer: {
    marginTop: 5,
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: 18
  }
})
