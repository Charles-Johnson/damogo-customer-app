import React from 'react'
import {View, StyleSheet} from 'react-native'

import Styles from './Styles'
//@ts-ignore
import {withNavigation} from 'react-navigation'
import FilterIcon from '../../assets/svgs/equalizer-line.svg'
import SearchIcon from '../../assets/svgs/search.svg'
import {Navigation} from '../StoreOffers'
import DGTextInput from './DGTextInput'

type Props = {
  navigation: Navigation<{}>
  onRightIconPress: () => void
  left: 'back' | 'drawer' | {icon: string; onPress: () => void}
  inputValue: string
  onChangeText: (str: string) => void
  onEndEditing: () => void
}

const HomeNavHeader = (props: Props) => {
  const {onChangeText, onEndEditing, inputValue, onRightIconPress} = props
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <SearchIcon style={styles.leftIconStyle} />
        <DGTextInput
          onChangeText={onChangeText}
          onEndEditing={onEndEditing}
          value={inputValue}
          style={styles.inputStyle}
          placeholder="식당, 음식명으로 검색하기"
          maxLength={50}
        />
        <FilterIcon style={styles.rightIconStyle} onPress={onRightIconPress} />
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
    ...Styles.common.dropShadow
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: '100%',
    position: 'relative'
  },
  inputStyle: {
    width: '98%',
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
