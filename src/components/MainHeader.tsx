import React, {ReactElement} from 'react'
import {View, StyleSheet, ViewStyle, TouchableOpacity} from 'react-native'

import Styles from '../config/Styles'
//@ts-ignore
import DGTextInput from './DGTextInput'
import DGText from './DGText'
import Config from '../config/Config'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {useSafeArea} from 'react-native-safe-area-context'
import Home from 'assets/svgs/home-white.svg'
import FilterIcon from 'src/components/svg/FilterIcon'

type Props = {
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  inputValue?: string
  title?: string
  placeholder?: string
  containerStyle?: ViewStyle
  styleWrapper?: ViewStyle
  inputStyle?: ViewStyle
  isWhiteBg?: boolean
  left?: 'search' | 'filter'
  right?: 'search' | 'filter'
  onChangeText?: (str: string) => void
  onEndEditing?: () => void
}

const MainHeader = (props: Props) => {
  const {
    onChangeText,
    onEndEditing,
    inputValue = '',
    leftIcon,
    rightIcon,
    title,
    isWhiteBg
  } = props
  const {top: paddingTop} = useSafeArea()
  return (
    <View
      style={[
        styles.container,
        isWhiteBg && styles.whiteContainer,
        props.containerStyle,
        {paddingTop}
      ]}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '90%'
        }}>
        <Home />
        <FilterIcon fill="#FFF" />
      </View>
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

export default MainHeader
const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: Styles.colors.medBlue1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 5
    // ...Styles.common.dropShadow
  } as const,
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    position: 'relative'
  } as const,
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
  } as const,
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
