import React, {ReactChild} from 'react'
import {Text, StyleSheet, TextStyle, TextProps, StyleProp} from 'react-native'

export default (
  props: {
    style?: StyleProp<TextStyle>
    children: ReactChild | ReactChild[]
  } & TextProps
) => (
  <Text {...props} style={[styles.text, props.style]} allowFontScaling={false}>
    {props.children}
  </Text>
)

const styles = StyleSheet.create({
  text: {
    fontFamily: 'GibsonRegular',
    fontSize: 16
  }
})
