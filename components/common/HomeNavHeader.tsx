import React, {ReactElement} from 'react'
import {View, StyleSheet, ViewStyle, TouchableOpacity} from 'react-native'

import Styles from './Styles'
//@ts-ignore
import {withNavigation} from 'react-navigation'
import {Navigation} from '../StoreOffers'
import DGTextInput from './DGTextInput'
import DGText from '../damogo-ui/DGText'
import Config from './Config'
import {scaledSize} from '../damogo-ui/sizeUtils'

type Props = {
  navigation: Navigation<{}>
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  inputValue: string
  title?: string
  placeholder?: string
  containerStyle?: ViewStyle
  styleWrapper?: ViewStyle
  inputStyle?: ViewStyle
  isWhiteBg?: boolean
  left?: 'search' | 'filter'
  right?: 'search' | 'filter'
  onChangeText: (str: string) => void
  onEndEditing: () => void
}

const HomeNavHeader = (props: Props) => {
  const {
    onChangeText,
    onEndEditing,
    inputValue = '',
    leftIcon,
    rightIcon,
    title,
    isWhiteBg
  } = props
  return (
    <View
      style={[
        styles.container,
        isWhiteBg && styles.whiteContainer,
        props.containerStyle
      ]}>
      <View style={styles.content}>
        {leftIcon ? (
          <TouchableOpacity style={styles.leftIconStyle}>
            {leftIcon}
          </TouchableOpacity>
        ) : null}
        {title ? <DGText style={styles.titleStyle}>{title}</DGText> : null}
        {!title && onChangeText && onEndEditing ? (
          <DGTextInput
            onChangeText={onChangeText}
            onEndEditing={onEndEditing}
            value={inputValue}
            style={[styles.inputStyle, props.inputStyle]}
            placeholder={props.placeholder || Config.i18n('searchPlaceholder')}
            maxLength={50}
            styleWrapper={[isWhiteBg && styles.noBorder, props.styleWrapper]}
          />
        ) : null}
        {rightIcon ? (
          <TouchableOpacity style={styles.rightIconStyle}>
            {rightIcon}
          </TouchableOpacity>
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
    paddingHorizontal: 5
    // ...Styles.common.dropShadow
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    position: 'relative'
  },
  whiteContainer: {
    paddingHorizontal: 0,
    paddingVertical: 3,
    backgroundColor: '#fff'
  },
  noBorder: {
    borderWidth: 0
  },
  titleStyle: {
    width: '100%',
    paddingVertical: 5,
    textAlign: 'center'
  },
  inputStyle: {
    backgroundColor: '#FFF',
    paddingHorizontal: 50,
    height: 40,
    fontSize: scaledSize(15, {maxDiff: 3})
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
