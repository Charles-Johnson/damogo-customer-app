import React, {useState} from 'react'
import {View, StyleSheet, TouchableOpacity} from 'react-native'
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
      <View style={styles.actioBtnWrapper}>
        <TouchableOpacity style={[styles.actioBtn, styles.actioBtnReset]}>
          <DGText style={[styles.actioBtnText, {color: '#15B9FF'}]}>
            Reset
          </DGText>
        </TouchableOpacity>
        <View style={{width: 10}} />
        <TouchableOpacity
          style={[styles.actioBtn, styles.actioBtnWrapperSubmit]}>
          <DGText style={[styles.actioBtnText, {color: '#FFF'}]}>
            Terapkan
          </DGText>
        </TouchableOpacity>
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
  },
  actioBtnWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 15,
    backgroundColor: '#FFF',
    paddingHorizontal: 10
  },
  actioBtn: {
    paddingVertical: 20,
    flex: 1,
    borderRadius: 3
  },
  actioBtnReset: {
    borderColor: '#15B9FF',
    borderWidth: 1
  },
  actioBtnWrapperSubmit: {backgroundColor: '#15B9FF'},
  actioBtnText: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18
  }
})
