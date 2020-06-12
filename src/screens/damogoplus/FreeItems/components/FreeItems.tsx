import React, {useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import MainHeader from 'src/components/MainHeader'
import SearchIcon from 'assets/svgs/search.svg'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import ItemsCategory, {CategoryObject} from 'src/components/ItemsCategory'

import Cosmetic from 'assets/svgs/cat-cosmetic.svg'
import Education from 'assets/svgs/cat-education.svg'
import Electronic from 'assets/svgs/cat-electronic.svg'
import Forniture from 'assets/svgs/cat-forniture.svg'

const categories: CategoryObject[] = [
  {
    name: 'Kosmetic',
    icon: Cosmetic
  },
  {
    name: 'Electronic',
    icon: Electronic
  },
  {
    name: 'Forniture',
    icon: Forniture
  },
  {
    name: 'Education',
    icon: Education
  }
]
const FreeItems = () => {
  const [activeCategory, setActiveCategory] = useState<string>(
    () => categories[0].name
  )
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <MainHeader
        leftIcon={<SearchIcon />}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <ItemsCategory
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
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
