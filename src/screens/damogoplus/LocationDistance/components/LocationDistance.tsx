import React, {useState} from 'react'
import {View, StyleSheet} from 'react-native'
import Header from 'src/components/Header'
import {LocationDistanceNavigation} from '../LocationDistanceScreen'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import Map from './Map'
import DistanceSlider from './Slider'
import Buttons from './Buttons'
import PriceSlider from './PriceSlider'

export type FilterButtonType =
  | 'Terbaru'
  | 'Terdekat'
  | 'Termurah'
  | 'Terfavorit'
type Props = {
  navigation: LocationDistanceNavigation
}
const LocationDistance = (props: Props) => {
  const [activeBtn, setActiveBtn] = useState<FilterButtonType>('Terbaru')
  const [searchOption, setSearchOption] = useState<1 | 2>(1)
  return (
    <View>
      <Header
        left="drawer"
        bgColor="#FFF"
        title={'Max Location Distance'}
        navigation={props.navigation}
        iconColor={Styles.colors.midGreyText}
      />
      <View style={styles.content}>
        <DGText style={styles.mainTitle}>Maksimal jarak lokasi</DGText>
        <Map />
        <DistanceSlider />
        <Buttons
          activeBtn={activeBtn}
          setActiveBtn={setActiveBtn}
          searchOption={searchOption}
          setSearchOption={setSearchOption}
        />
        <PriceSlider />
      </View>
    </View>
  )
}
export default LocationDistance
const styles = StyleSheet.create({
  content: {
    backgroundColor: Styles.colors.lightGreyBackground,
    paddingTop: 10
  },
  mainTitle: {paddingLeft: 20, paddingBottom: 10, backgroundColor: 'white'},
  mapWrapper: {
    height: 300
  }
})
