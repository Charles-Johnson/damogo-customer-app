import React, {ReactChild} from 'react'
import {Text, StyleSheet, TextStyle, TextProps, StyleProp} from 'react-native'
import BreakWordText from 'src/components/BreakWordText'
import Config from 'src/config/Config'

export default (
  props: {
    style?: StyleProp<TextStyle>
    children: ReactChild | ReactChild[]
    avoidKoreanBreak?: boolean
  } & TextProps
) => {
  const {avoidKoreanBreak, children, style, ...rest} = props

  if (avoidKoreanBreak && Config.lang === 'ko') {
    return (
      <BreakWordText
        textStyle={[styles.text, style]}
        textProps={rest}
        children={children}
      />
    )
  }
  return (
    <Text
      {...rest}
      style={[styles.text, style]}
      allowFontScaling={false}
      adjustsFontSizeToFit>
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  text: {
    fontFamily: 'GibsonRegular',
    fontSize: 16
  }
})
