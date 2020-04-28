import React from 'react'
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Dimensions
} from 'react-native'

import Header from './common/Header'
import Config from './common/Config'
import Styles from './common/Styles'
import DGText from './common/DGText'
import WhatsApp from '../assets/svgs/WhatsApp.svg'

export default class CustomerSupport extends React.Component {
  static navigationOptions = {header: null}

  mailPressed = () => {
    Config.log(5, 'CustomerSupport: mailPressed.')
    Linking.openURL(
      `mailto:${
        Config.customerServiceEmail
      }?subject=Store App - Support Request`
    )
  }
  waPressed = () => {
    Config.log(5, 'CustomerSupport: waPressed.')
    Linking.openURL(Config.i18n('linkWAMe'))
  }
  render() {
    Config.log(3, 'CustomerSupport: render.')
    // Config.log(5, "CustomerSupport: render: this.props:", this.props);

    // const thisName = "Customer Support";
    const thisName = this.props.navigation.state.params.name
    const {width} = Dimensions.get('window')
    const linkSize = width * 0.5
    return (
      <View style={Styles.common.mainContainer}>
        <Header style={styles.headerText} title={thisName} left="back" />
        <View style={styles.body}>
          <DGText style={styles.text}>
            {Config.i18n('customerSupportText')}
          </DGText>
          <TouchableOpacity style={styles.mailLink} onPress={this.mailPressed}>
            <Text style={styles.mailText}>{Config.customerServiceEmail}</Text>
          </TouchableOpacity>
          <DGText>Or</DGText>
          <TouchableOpacity style={styles.mailLink} onPress={this.waPressed}>
            <WhatsApp width={linkSize} />
          </TouchableOpacity>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  body: {
    margin: 20,
    flex: 1,
    alignItems: 'center'
  },
  text: {
    // fontFamily: Styles.fonts.mainFontRegular,
    // fontSize: 20,
  },
  mailLink: {
    margin: 20
  },
  mailText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 24,
    color: Styles.colors.textBlue,
    textAlign: 'center'
  }
})
