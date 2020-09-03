import React, {useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import MainHeader from 'src/components/MainHeader'
import {View, StyleSheet} from 'react-native'
import ItemsCategory, {CategoryObject} from 'src/components/ItemsCategory'

import Cosmetic from 'assets/svgs/cat-cosmetic.svg'
import Education from 'assets/svgs/cat-education.svg'
import Electronic from 'assets/svgs/cat-electronic.svg'
import Forniture from 'assets/svgs/cat-forniture.svg'
import ItemsFlatlist from 'src/components/ItemsFlatlist'
import {FakeDataObject, FreeItemsScreenNavigation} from '../PaidItemsScreen'
import SearchIcon from 'src/components/svg/SearchIcon'
import SplitBackground from 'src/components/SplitBackground'
import FoodNonfoodSelect from 'src/components/FoodNonfoodSelect'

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
  navigation: FreeItemsScreenNavigation
}
const PaidItems = ({data, navigation}: Props) => {
  const [activeCategory, setActiveCategory] = useState<string>(
    () => categories[0].name
  )
  const [isFoodCategory, setFoodCategory] = useState(() => true)
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <MainHeader
        goBack={() => navigation.navigate('HomeScreen')}
        leftIcon={<SearchIcon fill="#FFF" width="20" height="20" />}
        innerContentWidth={'92%'}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <View style={{width: '100%'}}>
        <SplitBackground
          topBgColor={Styles.colors.medBlue1}
          bottomBgColor={Styles.colors.lightGreyBackground}
          innerContentWidth="92%"
          paddingTop={5}>
          <FoodNonfoodSelect
            isFoodCategory={isFoodCategory}
            setFoodCategory={setFoodCategory}
          />
        </SplitBackground>
        <SplitBackground
          topBgColor={Styles.colors.lightGreyBackground}
          bottomBgColor={Styles.colors.lightGreyBackground}
          innerContentWidth="92%"
          containerStyle={{marginBottom: 10, marginTop: 10}}>
          <ItemsCategory
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        </SplitBackground>
      </View>
      <ItemsFlatlist
        data={data}
        innerContentWidth={'92%'}
        // renderHeader={() => (
        //   <SplitBackground
        //     topBgColor={Styles.colors.lightGreyBackground}
        //     bottomBgColor={Styles.colors.lightGreyBackground}
        //     innerContentWidth="100%"
        //     containerStyle={{marginBottom: 10, marginTop: 10}}>
        //     <ItemsCategory
        //       categories={categories}
        //       activeCategory={activeCategory}
        //       setActiveCategory={setActiveCategory}
        //     />
        //   </SplitBackground>
        // )}
      />
    </View>
  )
}
export default PaidItems

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Styles.colors.lightGreyBackground
  }
})
