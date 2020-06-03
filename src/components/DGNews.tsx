import React from 'react'
import {
  View,
  Image,
  StyleSheet,
  ViewStyle,
  StyleProp,
  ImageRequireSource
} from 'react-native'

import DGText from './DGText'
import Styles from '../config/Styles'
import Damogo from '../../assets/svgs/damogo.svg'

export default (props: {
  style?: StyleProp<ViewStyle>
  image: ImageRequireSource
  title: string
  description: string
}) => (
  <View style={[styles.container, props.style]}>
    <View style={styles.imageContainer}>
      <Image style={styles.image} source={props.image} />
      <Damogo style={styles.logo} />
    </View>
    <View style={styles.aboutContainer}>
      <DGText style={styles.title} allowFontScaling={false}>
        {props.title}
      </DGText>
      <DGText style={styles.description} allowFontScaling={false}>
        {props.description}
      </DGText>
    </View>
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 10,
    backgroundColor: Styles.colors.backgroundWhite,
    borderWidth: 0.75,
    borderColor: Styles.colors.lightGrey
  },
  imageContainer: {
    flex: 2
  },
  image: {
    flex: 1,
    height: '100%'
  },
  logo: {
    flex: 1,
    position: 'absolute',
    right: 10,
    bottom: 10
  },
  aboutContainer: {
    flex: 1,
    marginLeft: 15,
    marginTop: 5
  },
  title: {
    fontWeight: 'bold',
    fontSize: 15,
    lineHeight: 24
    // color: Styles.colors.backgroundWhite
  },
  description: {
    fontSize: 14,
    lineHeight: 16,
    width: '90%',
    color: Styles.colors.midGrey5
  }
})
