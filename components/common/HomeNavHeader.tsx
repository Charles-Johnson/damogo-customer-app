import React, {ReactElement} from 'react'
import {View, StyleSheet, ViewStyle} from 'react-native'

import Styles from './Styles'
//@ts-ignore
import {withNavigation} from 'react-navigation'
import {Navigation} from '../StoreOffers'
import DGTextInput from './DGTextInput'

type Props = {
  navigation: Navigation<{}>
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  inputValue: string
  containerStyle?: ViewStyle
  styleWrapper?: ViewStyle
  inputStyle?: ViewStyle
  left?: 'search' | 'filter'
  right?: 'search' | 'filter'
  onChangeText: (str: string) => void
  onEndEditing: () => void
}

const HomeNavHeader = (props: Props) => {
  const {
    onChangeText,
    onEndEditing,
    inputValue,
    containerStyle,
    inputStyle,
    leftIcon,
    rightIcon,
    styleWrapper
  } = props
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.content}>
        {leftIcon ? <View style={styles.leftIconStyle}>{leftIcon}</View> : null}
        <DGTextInput
          onChangeText={onChangeText}
          onEndEditing={onEndEditing}
          value={inputValue}
          style={[styles.inputStyle, inputStyle]}
          placeholder="식당, 음식명으로 검색하기"
          maxLength={50}
          styleWrapper={styleWrapper}
        />
        {rightIcon ? (
          <View style={styles.rightIconStyle}>{rightIcon}</View>
        ) : null}
      </View>
    </View>
  )
}

export default withNavigation(HomeNavHeader)
const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: Styles.colors.medBlue3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 5,
    ...Styles.common.dropShadow
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    position: 'relative'
  },
  inputStyle: {
    backgroundColor: '#FFF',
    paddingHorizontal: 50,
    height: 40,
    fontSize: 15
  },
  inIconStyle: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25,
    color: Styles.colors.headerText
  },
  iconBtnStyle: {
    height: '100%',
    width: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  centerTitleStyle: {
    color: Styles.colors.headerText,
    fontSize: 20,
    flex: 1,
    textAlign: 'center'
  },
  leftIconStyle: {
    left: 40,
    zIndex: 9999
  },
  rightIconStyle: {
    right: 40,
    zIndex: 9999
  }
})
