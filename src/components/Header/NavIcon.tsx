import React from 'react'
import {
  Image,
  TouchableOpacity,
  ViewStyle,
  StyleSheet,
  View,
  Text
} from 'react-native'
import DGText from '../DGText'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import Store from 'src/damogo-models/Store'
import {Offer} from 'src/damogo-models'

type Props = {
  inIcon: string
  iconClickHandler: () => void
  right?: null | boolean
  iconColor?: string
  showBadge?: boolean
  store?: Store
  offers?: Offer[]
}
const NavIcon = (props: Props) => {
  const {
    inIcon,
    iconClickHandler,
    right,
    iconColor,
    showBadge = false,
    offers,
    store
  } = props

  const thisStoreId = store ? store.store_id : null
  const getCount = () => {
    const cartObject = Config.getCartObject()
    const storeCart = cartObject[thisStoreId || 0] || {}

    const storeCartProducts =
      (Array.isArray(offers) &&
        offers.filter(offer => storeCart && storeCart[offer.product_id] > 0)) ||
      []
    const count = storeCartProducts.reduce(
      (acc, item) => acc + storeCart[item.product_id],
      0
    )
    return count
  }
  const [badgeCount, setBadgeCount] = React.useState(() => getCount())
  const updateBadge = () => {
    setBadgeCount(
      thisStoreId && Config.getCartObject()[thisStoreId] ? getCount() : 0
    )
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
      {badgeCount !== 0 && showBadge ? (
        <View style={[styles.badge, badgeCount > 9 && styles.badgeLarge]}>
          <Text
            style={[
              {color: Styles.colors.textWhite},
              badgeCount > 9 && {fontSize: 12}
            ]}>
            {badgeCount}
          </Text>
        </View>
      ) : null}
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
  },
  badge: {
    position: 'absolute',
    top: '10%',
    right: 7,
    width: 16,
    height: 16,
    borderRadius: 10,
    backgroundColor: Styles.colors.brightRed,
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
