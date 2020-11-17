import React from 'react'
import {
  View,
  Image,
  StyleSheet,
  TextStyle,
  TextProps,
  StyleProp,
  ImageRequireSource
} from 'react-native'

import Damogo from '../../assets/svgs/damogo.svg'
import DGText from './DGText'
import Styles from '../config/Styles'
import {ComingSoon} from './DGComingSoon'
import {scaledSize} from 'src/damogo-ui/sizeUtils'

export default (
  props: {
    style?: StyleProp<TextStyle>
    image: ImageRequireSource
    damogoPlus: boolean
    description: string
    activeFeature: boolean
  } & TextProps
) => {
  return (
    <View style={[styles.container, props.style]}>
      <Image style={styles.image} source={props.image} />
      <View style={styles.rightContainer}>
        <View style={styles.logoContainer}>
          <Damogo style={styles.logo} />
          {props.damogoPlus && (
            <DGText style={[styles.text, styles.textPlus]}>Friends</DGText>
          )}
        </View>
        <DGText
          style={styles.text}
          allowFontScaling={false}
          avoidKoreanBreak={true}>
          {props.description}
        </DGText>
      </View>
      {props.activeFeature ? null : <ComingSoon />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: scaledSize(160),
    margin: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red'
  },
  rightContainer: {
    flex: 2,
    justifyContent: 'flex-start',
    height: '80%',
    paddingRight: 15
  },
  image: {
    flex: 1,
    resizeMode: 'contain',
    aspectRatio: 1,
    marginHorizontal: 20
  },
  logoContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center'
  },
  logo: {
    marginTop: 5,
    marginRight: 7
  },
  text: {
    fontSize: scaledSize(15),
    color: Styles.colors.bgCreamyWhite,
    flexWrap: 'wrap'
  },
  textPlus: {
    fontSize: scaledSize(25)
  }
})
