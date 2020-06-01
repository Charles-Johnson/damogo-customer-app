import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StyleSheet,
  Dimensions
} from 'react-native'

import Header from 'src/components/Header'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import WhatsApp from 'assets/svgs/WhatsApp.svg'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'CustomerSupport'>
  route: RouteProp<MainStackParamList, 'CustomerSupport'>
}

export default class CustomerSupport extends React.Component<Props> {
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
    const thisName = this.props.route.params.name
    const {width} = Dimensions.get('window')
    const linkSize = width * 0.5
    return (
      <View style={Styles.common.mainContainer}>
        <Header
          title={thisName}
          left="back"
          navigation={this.props.navigation}
        />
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
