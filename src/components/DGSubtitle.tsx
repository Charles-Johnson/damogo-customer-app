import React from 'react'
import {Text, View, StyleSheet, TextStyle, Dimensions} from 'react-native'
import DGText from './DGText'
import {scaledSize} from '../../src/damogo-ui/sizeUtils'
import Styles from 'src/config/Styles'

const {height} = Dimensions.get('window')

export default (props: {localizedSubtitle: string; textStyle?: TextStyle}) => {
  const subtitleArray = props.localizedSubtitle.split('_')
  return (
    <View style={styles.subtitleWrapper}>
      <Text>
        {subtitleArray.map((section, idx) => {
          const [text, bold, color] = section.split('=')
          const boldStyle = bold ? 'bold' : undefined
          return (
            <DGText
              key={idx}
              style={[
                styles.subtitleText,
                {fontWeight: boldStyle && 'bold'},
                {color: color && Styles.colors.carouselBackground},
                props.textStyle
              ]}>
              {text}
            </DGText>
          )
        })}
      </Text>
    </View>
  )
}
const styles = StyleSheet.create({
  subtitleWrapper: {
    width: '90%',
    paddingBottom: height / 40
  },
  subtitleText: {
    width: '90%',
    lineHeight: scaledSize(33),
    fontWeight: 'normal',
    paddingBottom: height / 40,
    fontSize: scaledSize(18, {minSize: 12})
  }
})
