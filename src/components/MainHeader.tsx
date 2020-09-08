import React, {ReactElement} from 'react'
import {View, StyleSheet, ViewStyle, TouchableOpacity} from 'react-native'

import Styles from '../config/Styles'
//@ts-ignore
import DGTextInput from './DGTextInput'
import DGText from './DGText'
import Config from '../config/Config'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {useSafeArea} from 'react-native-safe-area-context'
import Arrow from 'assets/svgs/arrow-white.svg'
import FilterIcon from 'src/components/svg/FilterIcon'
import LocationIcon from 'src/components/svg/Location'
import Home from './svg/Home'

type Props = {
  leftIcon?: ReactElement
  rightIcon?: ReactElement
  inputValue?: string
  title?: string
  placeholder?: string
  innerContentWidth?: string | number
  containerStyle?: ViewStyle
  styleWrapper?: ViewStyle
  inputStyle?: ViewStyle
  isWhiteBg?: boolean
  left?: 'search' | 'filter'
  right?: 'search' | 'filter'
  goBack: () => void
  goToMap?: () => void
  onChangeText?: (str: string) => void
  onEndEditing?: () => void
  onFilterPress?: () => void
}

const MainHeader = (props: Props) => {
  const {
    onChangeText,
    onEndEditing,
    inputValue = '',
    leftIcon,
    rightIcon,
    onFilterPress,
    goBack,
    goToMap
  } = props
  const {top: paddingTop} = useSafeArea()
  return (
    <View style={[styles.container, props.containerStyle, {paddingTop}]}>
      <View
        style={{
          width: props.innerContentWidth || Styles.common.innerContentWidth
        }}>
        <View style={styles.upperRow}>
          <TouchableOpacity onPress={goBack}>
            <Home />
          </TouchableOpacity>
          <View style={styles.navSection}>
            <TouchableOpacity style={styles.navSectionRow} onPress={goToMap}>
              <LocationIcon fill="#FFF" />
              <DGText style={[styles.navText]}> Location</DGText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navSectionRow} onPress={goToMap}>
              <DGText style={styles.navText}>Kec. Mertoyudan, Magelang</DGText>
              <Arrow style={styles.arrowIconStyle} />
            </TouchableOpacity>
          </View>
          {onFilterPress ? (
            <TouchableOpacity onPress={onFilterPress}>
              <FilterIcon fill="#FFF" />
            </TouchableOpacity>
          ) : (
            <View /> // So that container flex works as expected
          )}
        </View>
        <View style={styles.content}>
          {leftIcon ? (
            <TouchableOpacity style={styles.leftIconStyle}>
              {leftIcon}
            </TouchableOpacity>
          ) : null}
          {onChangeText && onEndEditing ? (
            <DGTextInput
              onChangeText={onChangeText}
              onEndEditing={onEndEditing}
              value={inputValue}
              placeholderTextColor="#FFF"
              underlineColorAndroid="#FFF"
              style={[styles.inputStyle, props.inputStyle]}
              placeholder={
                props.placeholder || Config.i18n('searchPlaceholder')
              }
              maxLength={50}
              styleWrapper={[styles.inputWrapper, props.styleWrapper]}
            />
          ) : null}
          {rightIcon ? (
            <TouchableOpacity style={styles.rightIconStyle}>
              {rightIcon}
            </TouchableOpacity>
          ) : null}
        </View>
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
    paddingVertical: 5
  } as const,
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // width: '92%',
    position: 'relative',
    marginVertical: 3
  },
  whiteContainer: {
    paddingHorizontal: 0,
    paddingVertical: 3,
    backgroundColor: '#fff'
  },
  inputWrapper: {
    borderWidth: 0,
    margin: 0,
    borderRadius: 20
  },
  titleStyle: {
    width: '100%',
    paddingVertical: 5,
    textAlign: 'center'
  },
  inputStyle: {
    backgroundColor: '#6BD5FF',
    paddingHorizontal: 40,
    height: 35,
    marginHorizontal: 0,
    fontSize: scaledSize(15, {maxDiff: 3}),
    color: '#FFF',
    borderRadius: 5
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
    left: 10,
    position: 'absolute',
    zIndex: 9999
  },
  rightIconStyle: {
    right: 10,
    position: 'absolute',
    zIndex: 9999
  },
  upperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // width: '92%',
    width: '100%',
    marginTop: 20,
    marginBottom: 10
  },
  navText: {textAlign: 'center', color: '#FFF'},
  navSection: {
    // marginBottom: 20
  },
  navSectionRow: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center'
  },
  arrowIconStyle: {marginLeft: 5, marginTop: 5}
})
