import React, {useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import MainHeader from 'src/components/MainHeader'
import {View, StyleSheet, ScrollView} from 'react-native'

import ItemsFlatlist from 'src/components/ItemsFlatlist'
import {FakeDataObject, FreeItemsScreenNavigation} from '../FreeItemsScreen'
import SearchIcon from 'src/components/svg/SearchIcon'
import SplitBackground from 'src/components/SplitBackground'
import FoodNonfoodSelect from 'src/components/FoodNonfoodSelect'

type Props = {
  data: FakeDataObject[]
  navigation: FreeItemsScreenNavigation
}
const FreeItems = ({data, navigation}: Props) => {
  const [isFoodCategory, setFoodCategory] = useState(() => true)
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <MainHeader
        goBack={navigation.goBack}
        goToMap={() => navigation.navigate('DGPMapScreen')}
        leftIcon={<SearchIcon fill="#FFF" width="20" height="20" />}
        onFilterPress={() => {
          navigation.navigate('LocationDistance')
        }}
        innerContentWidth={'92%'}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <ScrollView style={{width: '100%'}}>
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
        <ItemsFlatlist data={data} innerContentWidth={'92%'} />
      </ScrollView>
    </View>
  )
}
export default FreeItems

const styles = StyleSheet.create({
  mainContainer: {
    // backgroundColor: '#4B4B4B'
    backgroundColor: Styles.colors.lightGreyBackground
  }
})
