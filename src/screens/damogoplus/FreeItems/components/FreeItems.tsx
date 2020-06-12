import React, {useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import MainHeader from 'src/components/MainHeader'
import {View, StyleSheet, ScrollView} from 'react-native'
import ItemsCategory, {CategoryObject} from 'src/components/ItemsCategory'

import Cosmetic from 'assets/svgs/cat-cosmetic.svg'
import Education from 'assets/svgs/cat-education.svg'
import Electronic from 'assets/svgs/cat-electronic.svg'
import Forniture from 'assets/svgs/cat-forniture.svg'
import ItemsFlatlist from 'src/components/ItemsFlatlist'
import {FakeDataObject} from '../FreeItemsScreen'
import SearchIcon from 'src/components/svg/SearchIcon'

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
type Props = {
  data: FakeDataObject[]
}
const FreeItems = ({data}: Props) => {
  const [activeCategory, setActiveCategory] = useState<string>(
    () => categories[0].name
  )
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <MainHeader
        leftIcon={<SearchIcon fill="#FFF" width="20" height="20" />}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <ScrollView style={{width: '100%'}}>
        <ItemsCategory
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
        <ItemsFlatlist data={data} />
      </ScrollView>
    </View>
  )
}
export default FreeItems

const styles = StyleSheet.create({
  mainContainer: {
    // backgroundColor: 'rgb(240, 255, 255)'
  },
  selectedTitle: {
    width: '92%',
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24
  }
})
