import React from 'react'
import {Image, TouchableOpacity, ViewStyle, StyleSheet} from 'react-native'
import DGText from '../DGText'
import Styles from 'src/config/Styles'
import Badge from './Badge'
import Config from 'src/config/Config'
type Props = {
  inIcon: string
  iconClickHandler: () => void
  right?: null | boolean
  iconColor?: string
  showBadge?: boolean
  getCartCount: () => number
}
const NavIcon = (props: Props) => {
  const {
    inIcon,
    iconClickHandler,
    right,
    iconColor,
    showBadge = false,
    getCartCount
  } = props

  const [badgeCount, setBadgeCount] = React.useState(() => getCartCount())
  function updateBadge() {
    const newCount = getCartCount()
    console.log('newCount', newCount)
    setBadgeCount(newCount)
  }
  React.useEffect(() => {
    Config.addCartListener(updateBadge)
    return () => {
      Config.removeCartListener(updateBadge)
    }
  }, [])

  let thisIcon = null
  if (typeof inIcon === 'string') {
    thisIcon = (
      <DGText
        style={[
          styles.inIconText,
          {color: iconColor || Styles.colors.textWhiteCreamy}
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
      {badgeCount !== 0 && showBadge ? <Badge badgeCount={badgeCount} /> : null}
      {thisIcon}
    </TouchableOpacity>
  )
}
export default NavIcon
const styles = StyleSheet.create({
  inIconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25,
    color: Styles.colors.textWhiteCreamy
  },
  iconBtn: {
    height: '100%',
    width: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badge: {
    position: 'absolute',
    top: '10%',
    right: 7,
    width: 16,
    height: 16,
    borderRadius: 10,
    backgroundColor: Styles.colors.redOrangeBright,
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badgeLarge: {
    top: '5%',
    right: 7,
    width: 20,
    height: 20,
    borderRadius: 12
  }
})
