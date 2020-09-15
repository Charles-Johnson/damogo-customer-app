import React from 'react'
import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native'
import Styles from 'src/config/Styles'
import DGText from '../DGText'
type Props = {
  containerStyle?: StyleProp<ViewStyle>
  title: string
  onPress: () => void
  type?: 'solid' | 'outlined'
}
function ActionButton(props: Props) {
  const {containerStyle, title, onPress, type = 'solid'} = props
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.actioBtn,
        type === 'solid' ? styles.solidButton : styles.outlined,
        containerStyle
      ]}>
      <DGText
        style={[
          styles.actioBtnText,
          {color: type === 'solid' ? '#FFF' : Styles.colors.blueMed3}
        ]}>
        {title}
      </DGText>
    </TouchableOpacity>
  )
}

export default ActionButton

const styles = StyleSheet.create({
  actioBtn: {
    paddingVertical: 15,
    flex: 1,
    borderRadius: 3
  },
  actioBtnText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18
  },
  outlined: {
    borderColor: Styles.colors.blueMed3,
    borderWidth: 1
  },
  solidButton: {backgroundColor: Styles.colors.blueMed3}
})
