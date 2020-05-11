import React from 'react'
import {View, Image, TouchableOpacity, ViewStyle, StyleProp} from 'react-native'

import Styles from './Styles'
import DGText from './DGText'
import {DrawerNavigationProp} from '@react-navigation/drawer'
import {StackNavigationProp} from '@react-navigation/stack'

const NavIcon = (
  inIcon: string,
  iconClickHandler: () => void,
  right?: null | boolean
) => {
  let thisIcon = null
  if (typeof inIcon === 'string') {
    thisIcon = (
      <DGText
        style={{
          fontFamily: Styles.fonts.awesomeSolid,
          fontSize: 25,
          color: Styles.colors.headerText
        }}>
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
        height: '100%',
        width: 60,
        // marginLeft: 10,
        justifyContent: 'center',
        alignItems: 'center',
        // position: 'absolute',
        // position: 'relative',
        // borderWidth: 1, borderColor: 'red',
        ...side
      }}>
      {thisIcon}
    </TouchableOpacity>
  )
}

type CustomHeader = {icon: string; onPress: () => void}

const Header = <
  T extends 'back' | 'drawer' | CustomHeader,
  U extends never
>(props: {
  left: T
  right?: {icon: string; onPress: () => void}
  title?: string
  titleStyle?: StyleProp<ViewStyle>
  addUnderHeader?: JSX.Element
  navigation: T extends 'drawer'
    ? DrawerNavigationProp<{[k in U]: object}, U>
    : T extends 'back'
    ? StackNavigationProp<{[k in U]: object}, U>
    : undefined
}) => {
  const {left, right, title, titleStyle, addUnderHeader, navigation} = props
  // Icon on the left side.
  let leftIcon = null
  if (left) {
    // Then see if one was requested.
    if (typeof left === 'string') {
      if (left === 'back') {
        leftIcon = NavIcon('\uf053', () =>
          (navigation as StackNavigationProp<{}>).goBack()
        )
      } // For some reason, the goBack needs to be called explicitly.
      else if (left === 'drawer') {
        leftIcon = NavIcon(
          '\uf0c9',
          (navigation as DrawerNavigationProp<{}>).openDrawer
        )
      }
    } else {
      const {icon, onPress} = left as CustomHeader
      leftIcon = NavIcon(icon, onPress)
    }
  }
  // }
  // else Config.log(1, "Header: pressed: ERROR: The menu can not open the drawer, most likely because a reference to the navigation was not passed in.");

  // Icon on the right side.
  let rightIcon = null
  if (right) {
    // Then see if one was requested.
    rightIcon = NavIcon(right.icon, right.onPress, true)
  } else {
    rightIcon = NavIcon('', () => {}, true)
  }

  let centerTitle = null
  if (title) {
    if (typeof title === 'string') {
      centerTitle = (
        <DGText
          style={[
            {
              color: Styles.colors.headerText,
              fontSize: 20,
              flex: 1,
              textAlign: 'center'
            },
            titleStyle
          ]}>
          {title}
        </DGText>
      )
    } else {
      centerTitle = title
    }
  }

  return (
    <View
      style={{
        width: '100%',
        backgroundColor: Styles.colors.medBlue1,
        justifyContent: 'center',
        alignItems: 'center',
        ...Styles.common.dropShadow
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          height: 50,
          width: '100%',
          position: 'relative'
        }}>
        {leftIcon}
        {centerTitle}
        {rightIcon}
      </View>
      {addUnderHeader || null}
    </View>
  )
}

export default Header
