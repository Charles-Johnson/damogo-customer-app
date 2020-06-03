import React from 'react'
import {View, ScrollView, Text, StyleSheet} from 'react-native'

import Header from 'src/components/Header'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import {RouteProp} from '@react-navigation/native'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

type Props = {
  route: RouteProp<MainStackParamList, 'HowToUse'>
  navigation: StackNavigationProp<MainStackParamList, 'HowToUse'>
}

export default class HowToUse extends React.Component<Props> {
  static navigationOptions = {header: null}

  render() {
    Config.log(3, 'HowToUse: render.')
    // Config.log(5, "HowToUse: render: this.props:", this.props);

    // const thisName = "How to Use";
    const thisName = this.props.route.params.name

    return (
      <View style={Styles.common.mainContainer}>
        <Header
          title={thisName}
          left="back"
          navigation={this.props.navigation}
        />
        <ScrollView contentContainerStyle={{flexGrow: 1, maxWidth: '100%'}}>
          <View style={styles.body}>
            <View style={styles.qanda}>
              <Text style={styles.question}>{Config.i18n('howToUse1')}</Text>
              <Text style={styles.answer}>
                {Config.i18n('howToUseAnswer1')}
              </Text>
            </View>
            <View style={styles.qanda}>
              <Text style={styles.question}>{Config.i18n('howToUse2')}</Text>
              <Text style={styles.answer}>
                {Config.i18n('howToUseAnswer2')}
              </Text>
            </View>
            <View style={styles.qanda}>
              <Text style={styles.question}>{Config.i18n('howToUse3')}</Text>
              <Text style={styles.answer}>
                {Config.i18n('howToUseAnswer3')}
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    margin: 20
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
    color: Styles.colors.textBlue
  },
  answer: {
    marginTop: 5,
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: 18
  }
})
