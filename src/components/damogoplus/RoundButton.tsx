import React from 'react'
import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native'
import Styles from 'src/config/Styles'
import DGText from '../DGText'

type Props = {
  onPress: () => void
  isActive?: boolean
  containerStyle?: StyleProp<ViewStyle>
  title: string
  inactiveLight?: boolean
}
function RoundButton(props: Props) {
  const {onPress, isActive, title, inactiveLight} = props
  return (
    <TouchableOpacity
      style={[
        styles.actionBtn,
        isActive && styles.actionBtnActive,
        !isActive && inactiveLight && styles.actionBtnInactiveLight,
        props.containerStyle
      ]}
      onPress={onPress}>
      <DGText
        style={[styles.actionBtnText, isActive && styles.actionBtnTextActive]}>
        {title}
      </DGText>
    </TouchableOpacity>
  )
}

export default RoundButton

const styles = StyleSheet.create({
  actionBtn: {
    backgroundColor: Styles.colors.bgLightGrey,
    height: 40,
    borderRadius: 100
  },
  actionBtnActive: {
    backgroundColor: '#E4F7FF'
  },
  actionBtnInactiveLight: {
    backgroundColor: '#FFF',
    borderColor: Styles.colors.greyLight3,
    borderWidth: 1
  },
  actionBtnText: {
    lineHeight: 40,
    textAlign: 'center',
    fontSize: 14,
    color: Styles.colors.textMedGrey
  },
  actionBtnTextActive: {
    color: Styles.colors.blueMed3
  }
})
