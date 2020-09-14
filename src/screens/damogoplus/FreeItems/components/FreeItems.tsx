import React, {useState} from 'react'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'

import MainHeader from 'src/components/MainHeader'
import {View, StyleSheet} from 'react-native'

import ItemsFlatlist from 'src/components/ItemsFlatlist'
import {FreeItemsScreenNavigation} from '../FreeItemsScreen'
import SearchIcon from 'src/components/svg/SearchIcon'
import SplitBackground from 'src/components/SplitBackground'
import FoodNonfoodSelect from 'src/components/FoodNonfoodSelect'
import DGText from 'src/damogo-ui/DGText'
import {FakeDataObject} from '../data/fakeData'

type Props = {
  data: FakeDataObject[]
  navigation: FreeItemsScreenNavigation
}
const FreeItems = ({data, navigation}: Props) => {
  const [isFoodCategory, setFoodCategory] = useState(() => true)
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <MainHeader
        goBack={() => navigation.navigate('HomeScreen')}
        leftIcon={<SearchIcon fill="#FFF" width="20" height="20" />}
        onFilterPress={() => {
          navigation.navigate('LocationDistance')
        }}
        innerContentWidth={'92%'}
        onChangeText={() => {}}
        onEndEditing={() => {}}
        inputValue={Config.filterSearch}
      />
      <View style={{width: '100%'}}>
        <SplitBackground
          topBgColor={Styles.colors.blueMedMain}
          bottomBgColor={Styles.colors.bgLightGrey}
          innerContentWidth="92%"
          paddingTop={5}>
          <FoodNonfoodSelect
            isFoodCategory={isFoodCategory}
            setFoodCategory={setFoodCategory}
          />
        </SplitBackground>
      </View>
      <ItemsFlatlist
        data={data}
        innerContentWidth={'92%'}
        renderHeader={() => (
          <DGText style={styles.mainTitle}>Pilih kategori</DGText>
        )}
      />
    </View>
  )
}
export default FreeItems

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Styles.colors.bgLightGrey
  },
  mainTitle: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24,
    marginTop: 15,
    width: '92%'
  }
})
