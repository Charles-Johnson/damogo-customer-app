import React, {ReactElement} from 'react'
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TextStyle
} from 'react-native'

import Styles from '../config/Styles'
//@ts-ignore
import DGTextInput from './DGTextInput'
import DGText from './DGText'
import Config from '../config/Config'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {useSafeArea} from 'react-native-safe-area-context'

export type HomeNavHeaderProps = {
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  inputValue?: string
  title?: string
  titleStyle?: TextStyle
  placeholder?: string
  containerStyle?: ViewStyle
  styleWrapper?: ViewStyle
  inputStyle?: ViewStyle
  isWhiteBg?: boolean
  leftBack?: boolean
  left?: 'search' | 'filter'
  right?: 'search' | 'filter'
  onChangeText?: (str: string) => void
  onEndEditing?: () => void
  leftBackPressed?: () => void
  leftIconStyle?: ViewStyle
}

const HomeNavHeader = (props: HomeNavHeaderProps) => {
  const {
    onChangeText,
    onEndEditing,
    leftBackPressed,
    inputValue = '',
    leftIcon,
    rightIcon,
    title,
    isWhiteBg,
    titleStyle,
    leftBack,
    leftIconStyle
  } = props
  const {top: paddingTop} = useSafeArea()
  return (
    <View
      style={[
        styles.container,
        isWhiteBg && styles.whiteContainer,
        {paddingTop},
        props.containerStyle
      ]}>
      <View style={styles.content}>
        {leftBack ? (
          <DGText
            style={{
              fontFamily: Styles.fonts.awesomeSolid,
              fontSize: 25,
              color: Styles.colors.headerText,
              marginHorizontal: 5
            }}
            onPress={() => {
              leftBackPressed!()
            }}>
            {'\uf015'}
          </DGText>
        ) : null}
        {leftIcon ? (
          <TouchableOpacity style={[styles.leftIconStyle, leftIconStyle]}>
            {leftIcon}
          </TouchableOpacity>
        ) : null}
        {title ? (
          <DGText style={[styles.titleStyle, titleStyle]}>{title}</DGText>
        ) : null}
        {!title && onChangeText && onEndEditing ? (
          <DGTextInput
            onChangeText={onChangeText}
            onEndEditing={onEndEditing}
            value={inputValue}
            style={[styles.inputStyle, props.inputStyle]}
            styleWrapper={[
              isWhiteBg && styles.noBorder,
              props.styleWrapper,
              {flex: 1}
            ]}
            placeholder={props.placeholder || Config.i18n('searchPlaceholder')}
            maxLength={50}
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

export default HomeNavHeader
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
    alignItems: 'center',
    width: '100%',
    height: 40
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
    textAlign: 'center',
    color: Styles.colors.textWhite
  },
  inputStyle: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 50,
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
    left: 50,
    aspectRatio: 1,
    position: 'absolute',
    zIndex: 9999
  },
  rightIconStyle: {
    right: 10,
    zIndex: 9999,
    position: 'absolute'
  }
})
