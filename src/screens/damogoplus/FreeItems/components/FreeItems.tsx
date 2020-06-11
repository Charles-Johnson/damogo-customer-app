import React from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import HomeNavHeader from 'src/components/HomeNavHeader'
import FilterIcon from 'assets/svgs/equalizer-line.svg'
import SearchIcon from 'assets/svgs/search.svg'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'

const FreeItems = () => {
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <HomeNavHeader
        leftIcon={<SearchIcon />}
        rightIcon={<FilterIcon onPress={() => {}} />}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <DGText>FreeItems Screen With Header</DGText>
    </View>
  )
}
export default FreeItems

const styles = StyleSheet.create({
  mainContainer: {
    // backgroundColor: 'rgb(240, 255, 255)'
  }
})
