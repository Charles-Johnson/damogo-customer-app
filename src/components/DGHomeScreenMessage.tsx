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

export default (
  props: {
    style?: StyleProp<TextStyle>
    image: ImageRequireSource
    damogoPlus: boolean
    description: string
  } & TextProps
) => {
  return (
    <View style={[styles.container, props.style]}>
      <Image style={styles.image} source={props.image} />
      <View style={styles.rightContainer}>
        <View
          style={
            props.damogoPlus ? styles.logoContainerPlus : styles.logoContainer
          }>
          <Damogo style={styles.logo} />
          {props.damogoPlus && (
            <DGText style={[styles.text, styles.textPlus]}>Plus</DGText>
          )}
        </View>
        <DGText style={[styles.text, props.style]} allowFontScaling={false}>
          {props.description}
        </DGText>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '95%',
    height: 154,
    margin: 10,
    borderRadius: 10,
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  rightContainer: {
    width: '60%'
  },
  image: {
    flex: 1,
    width: 100,
    height: 100,
    resizeMode: 'contain'
  },
  logoContainer: {
    flexDirection: 'row',
    marginBottom: 12
  },
  logoContainerPlus: {
    flexDirection: 'row',
    marginBottom: 7
  },
  logo: {
    marginTop: 5,
    marginRight: 7
  },
  text: {
    fontFamily: 'GibsonRegular',
    fontSize: 14,
    color: Styles.colors.backgroundWhite,
    width: '90%'
  },
  textPlus: {
    fontSize: 25
  }
})
