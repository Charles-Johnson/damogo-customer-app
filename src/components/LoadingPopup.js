import React from 'react'
import {StyleSheet, View, Animated, Easing} from 'react-native'

import Styles from '../config/Styles'
import Config from '../config/Config'

export default class LoadingPopup extends React.Component {
  rotationAngle = new Animated.Value(0)

  componentDidMount() {
    Animated.loop(
      Animated.timing(this.rotationAngle, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true
      })
    ).start()
  }

  render() {
    const spin = this.rotationAngle.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg']
    })

    return (
      <View style={styles.loadingIconOverlay}>
        <View style={styles.loadingIconWrapper}>
          <Animated.Image
            style={[styles.bowlIcon, {transform: [{rotate: spin}]}]}
            source={Config.images.bowlIcon}
          />
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  loadingIconOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100
  },
  loadingIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    height: 75,
    backgroundColor: Styles.colors.greyLight1,
    borderRadius: 10
  },
  bowlIcon: {
    width: 35,
    height: 35
  },
  loadingIcon: {
    width: 100,
    height: 50,
    backgroundColor: Styles.colors.greyDark1,
    color: Styles.colors.textWhiteCreamy,
    borderRadius: 10,
    fontFamily: Styles.fonts.awesomeSolid,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false
  }
})
