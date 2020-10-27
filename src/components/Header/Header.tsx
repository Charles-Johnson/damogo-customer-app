import React from 'react'
import {View, StyleProp, StyleSheet, TextStyle, ViewStyle} from 'react-native'

import Styles from 'src/config/Styles'
import DGText from '../DGText'
import {NavigationProp} from '@react-navigation/native'
import {useSafeArea} from 'react-native-safe-area-context'
import NavIcon from './NavIcon'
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
        getCartCount: () => number
      }
    | undefined
  title?: string
  titleStyle?: StyleProp<TextStyle>
  containerStyle?: StyleProp<ViewStyle>
  addUnderHeader?: JSX.Element
  navigation: T extends string
    ? NavigationProp<{[k in U]: object | undefined}, U>
    : undefined
  bgColor?: string
  iconColor?: string
}) => {
  const {left, right, title, titleStyle, addUnderHeader, navigation} = props
  const getCartCount = right ? right.getCartCount : () => 0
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
          getCartCount={getCartCount}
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
          getCartCount={getCartCount}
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
        getCartCount={getCartCount}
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
        getCartCount={getCartCount}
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
  const backgroundColor = props.bgColor || Styles.colors.blueMedMain
  return (
    <View
      style={[
        styles.mainContainer,
        {
          ...Styles.common.dropShadow,
          paddingTop,
          backgroundColor
        },
        props.containerStyle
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
    color: Styles.colors.textWhiteCreamy,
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
