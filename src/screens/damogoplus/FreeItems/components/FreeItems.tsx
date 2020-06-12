import React from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import MainHeader from 'src/components/MainHeader'
import SearchIcon from 'assets/svgs/search.svg'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import ItemsCategory from 'src/components/ItemsCategory'

const FreeItems = () => {
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <MainHeader
        leftIcon={<SearchIcon />}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <ItemsCategory />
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
