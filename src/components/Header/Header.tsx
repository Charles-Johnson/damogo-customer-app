import React from 'react'
import {View, StyleProp, StyleSheet, TextStyle} from 'react-native'

import Styles from 'src/config/Styles'
import DGText from '../DGText'
import {NavigationProp} from '@react-navigation/native'
import {useSafeArea} from 'react-native-safe-area-context'
import NavIcon from './NavIcon'
import Store from 'src/damogo-models/Store'
import {Offer} from 'src/damogo-models'
type CustomHeader = {icon: string; onPress: () => void}

const Header = <
  T extends string | CustomHeader,
  U extends string | number | symbol
>(props: {
  left: T
  right?:
    | {
        icon: string
        onPress: () => void
        showBadge?: boolean
        // store?: Store
        // offers?: Offer[]
        cartCount: number
      }
    | undefined
  title?: string
  titleStyle?: StyleProp<TextStyle>
  addUnderHeader?: JSX.Element
  navigation: T extends string
    ? NavigationProp<{[k in U]: object | undefined}, U>
    : undefined
  bgColor?: string
  iconColor?: string
}) => {
  const {left, right, title, titleStyle, addUnderHeader, navigation} = props
  const cartCount = (right && right.cartCount) || 0
  // Icon on the left side.
  let leftIcon = null
  if (left) {
    // Then see if one was requested.
    if (typeof left === 'string') {
      leftIcon = (
        <NavIcon
          inIcon={'\uf053'}
          iconClickHandler={navigation && navigation.goBack}
          iconColor={props.iconColor}
          cartCount={cartCount}
        />
      )
      // For some reason, the goBack needs to be called explicitly.
    } else {
      const {icon, onPress} = left as CustomHeader
      leftIcon = (
        <NavIcon
          inIcon={icon}
          iconClickHandler={onPress}
          iconColor={props.iconColor}
          cartCount={cartCount}
        />
      )
    }
  }
  // }
  // else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");

  // Icon on the right side.
  let rightIcon = null
  if (right) {
    // Then see if one was requested.
    rightIcon = (
      <NavIcon
        iconColor={props.iconColor}
        inIcon={right.icon}
        iconClickHandler={right.onPress}
        right={true}
        showBadge={right.showBadge}
        cartCount={cartCount}
        // offers={right.offers}
        // store={right.store}
      />
    )
  } else {
    rightIcon = (
      <NavIcon
        inIcon={''}
        iconClickHandler={() => {}}
        right={true}
        iconColor={props.iconColor}
        cartCount={cartCount}
      />
    )
  }

  let centerTitle = null
  if (title) {
    if (typeof title === 'string') {
      centerTitle = (
        <DGText style={[styles.centerTitleStyle, titleStyle]}>{title}</DGText>
      )
    } else {
      centerTitle = title
    }
  }
  const {top: paddingTop} = useSafeArea()
  const backgroundColor = props.bgColor || Styles.colors.medBlue1
  return (
    <View
      style={[
        styles.mainContainer,
        {
          ...Styles.common.dropShadow,
          paddingTop,
          backgroundColor
        }
      ]}>
      <View style={styles.rowContainer}>
        {leftIcon}
        {centerTitle}
        {rightIcon}
      </View>
      {addUnderHeader || null}
    </View>
  )
}

export default Header
const styles = StyleSheet.create({
  centerTitleStyle: {
    color: Styles.colors.headerText,
    fontSize: 20,
    flex: 1,
    textAlign: 'center'
  },
  mainContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: '100%',
    position: 'relative'
  }
})
