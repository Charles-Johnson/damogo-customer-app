import React, {ReactChild} from 'react'
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  StyleProp,
  TextStyle,
  TouchableOpacityProps
} from 'react-native'

// import Config from './Config';
import Styles from '../config/Styles'
import {scaledSize} from 'src/damogo-ui/sizeUtils'

type Props = {
  onPress: () => void
  style: StyleProp<ViewStyle>
  textStyle?: StyleProp<TextStyle>
  text?: string
  loading?: boolean
  children?: ReactChild
} & TouchableOpacityProps

export default class DGButton extends React.Component<Props> {
  render() {
    return (
      <TouchableOpacity
        {...this.props}
        style={[styles.buttonWrapper, this.props.style]}
        onPress={this.props.onPress}>
        {this.props.loading ? (
          <ActivityIndicator size="small" />
        ) : (
          this.props.children || (
            <Text style={[styles.text, this.props.textStyle]}>
              {this.props.text}
            </Text>
          )
        )}
      </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
  buttonWrapper: {
    marginVertical: 20,
    width: 200,
    height: scaledSize(40),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: Styles.colors.buttonBackground
    // borderWidth: 1, borderColor: "black",
  },
  text: {
    fontFamily: Styles.fonts.mainFontBold,
    color: Styles.colors.buttonTextColor,
    fontSize: 16
  }
})
