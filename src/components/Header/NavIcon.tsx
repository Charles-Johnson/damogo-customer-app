import React from 'react'
import {Image, TouchableOpacity, ViewStyle, StyleSheet} from 'react-native'
import DGText from '../DGText'
import Styles from 'src/config/Styles'

type Props = {
  inIcon: string
  iconClickHandler: () => void
  right?: null | boolean
  iconColor?: string
}
const NavIcon = (props: Props) => {
  const {inIcon, iconClickHandler, right, iconColor} = props

  let thisIcon = null
  if (typeof inIcon === 'string') {
    thisIcon = (
      <DGText
        style={[
          styles.inIconText,
          {color: iconColor || Styles.colors.headerText}
        ]}>
        {inIcon}
      </DGText>
    )
  } else {
    thisIcon = (
      <Image style={{width: 20}} resizeMode="contain" source={inIcon} />
    )
  }

  // Determine what side to put the icon on.
  let side: ViewStyle = {left: 0}
  if (typeof right !== 'undefined' && right !== null && right) {
    side = {right: 0}
  } // If on right.

  return (
    <TouchableOpacity
      onPress={iconClickHandler}
      style={{
        ...styles.iconBtn,
        ...side
      }}>
      {thisIcon}
    </TouchableOpacity>
  )
}
export default NavIcon
const styles = StyleSheet.create({
  inIconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25,
    color: Styles.colors.headerText
  },
  iconBtn: {
    height: '100%',
    width: 60,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
