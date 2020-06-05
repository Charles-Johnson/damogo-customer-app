import React, {ReactChild} from 'react'
import {StyleSheet, ViewStyle, StyleProp, View} from 'react-native'

import Styles from '../config/Styles'

export default (props: {
  style?: StyleProp<ViewStyle>
  children: ReactChild | ReactChild[]
}) => (
  <View {...props} style={[styles.card, props.style]}>
    {props.children}
  </View>
)

const styles = StyleSheet.create({
  card: {
    marginBottom: 8,
    backgroundColor: Styles.colors.backgroundWhite
    // shadowColor: Styles.colors.darkGrey,
    // shadowOffset: {
    //   width: 0,
    //   height: 3
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 5
  }
})
