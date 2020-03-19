import React, {ReactChild} from 'react'
import {StyleSheet, ViewStyle, TouchableOpacity, Text} from 'react-native'
import Styles from '../common/Styles'

interface Props {
  style?: ViewStyle
  onPress: () => void
  children: ReactChild
}

export default function ProviderButton({style, onPress, children}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        style,
        {backgroundColor: Styles.colors.backgroundWhite}
      ]}
      onPress={() => onPress()}>
      {children}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: Styles.colors.separatorGrey,
    borderRadius: 50,
    shadowColor: Styles.colors.separatorGrey,
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.8,
    marginHorizontal: 10,
    padding: 15,
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
