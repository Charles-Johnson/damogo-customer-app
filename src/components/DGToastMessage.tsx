import React from 'react'
import {Text, Animated, StyleSheet} from 'react-native'

import Styles from '../config/Styles'
import Config from '../config/Config'
type Props = {
  message: string
}
export default class DGToastMessage extends React.Component<Props> {
  moveAnimation: Animated.Value
  fadeAnim: Animated.Value
  constructor(props: Props) {
    super(props)

    this.moveAnimation = new Animated.Value(0)
    this.fadeAnim = new Animated.Value(0) // init opacity 0
  }
  componentDidMount() {
    Config.log(5, 'DGToastMessage: componentDidMount')
    // TODO refactor me:D
    Animated.spring(this.moveAnimation, {
      toValue: -100,
      // duration: 500,
      useNativeDriver: true
    }).start()
    Animated.timing(
      // Uses easing functions
      this.fadeAnim, // The value to drive
      {
        toValue: 1,
        duration: 500,
        useNativeDriver: true
      } // Configuration
    ).start() // Don't forget start!
    setTimeout(() => {
      Animated.timing(
        // Uses easing functions
        this.fadeAnim, // The value to drive
        {
          toValue: 0,
          duration: 200,
          useNativeDriver: true
        } // Configuration
      ).start() // Don't forget start!
      Animated.spring(this.moveAnimation, {
        toValue: 0,
        // duration: 500,
        useNativeDriver: true
      }).start()
    }, 2000)
  }

  render() {
    const dynamicStyle = {
      transform: [{translateY: this.moveAnimation}],
      opacity: this.fadeAnim
    }
    return (
      <Animated.View style={[styles.mainWrapper, dynamicStyle]}>
        <Text style={styles.textStyle}>{this.props.message}</Text>
      </Animated.View>
    )
  }
}

const styles = StyleSheet.create({
  mainWrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.8)',
    position: 'absolute',
    bottom: 0,
    zIndex: 1,
    width: '50%',
    paddingVertical: 10,
    borderRadius: 13,
    alignItems: 'center'
  },
  textStyle: {
    color: Styles.colors.textCreamyWhite,
    paddingHorizontal: 15,
    textAlign: 'center'
  }
})
