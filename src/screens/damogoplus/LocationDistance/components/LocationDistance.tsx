import React, {useState} from 'react'
import {View, StyleSheet, TouchableOpacity} from 'react-native'
import Header from 'src/components/Header'
import {LocationDistanceNavigation} from '../LocationDistanceScreen'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import Map from './Map'
import Buttons from './Buttons'
import {useSafeArea} from 'react-native-safe-area-context'
import DamogoSlider from 'src/components/DamogoSlider'
import Home from 'src/components/svg/Home'
import Ladder from 'assets/svgs/ladder.svg'
import Config from 'src/config/Config'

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
  const {bottom: paddingBottom} = useSafeArea()

  return (
    <View style={styles.container}>
      <View>
        <Header
          left="drawer"
          bgColor="#FFF"
          title={'Max Location Distance'}
          titleStyle={styles.headerTitle}
          navigation={props.navigation}
          iconColor={Styles.colors.text.midGreyText}
        />
        <View style={styles.content}>
          <DGText style={styles.mainTitle}>Maksimal jarak lokasi</DGText>
          <Map />
          <DamogoSlider
            onLeftIconPress={() => {}}
            onRightIconPress={() => {}}
            leftIcon={<Home fill="#AAA" />}
            rightIcon={<Ladder />}
            min={0}
            max={4}
            LRpadding={70}
            single={true}
            labels={Config.i18nArray('distanceLabels')}
          />
          <Buttons
            activeBtn={activeBtn}
            setActiveBtn={setActiveBtn}
            searchOption={searchOption}
            setSearchOption={setSearchOption}
          />
          <DamogoSlider
            title="Harga"
            leftText="Min"
            rightText="Max"
            min={0}
            max={4}
            LRpadding={70}
            single={false}
            labels={Config.i18nArray('priceLabels')}
          />
        </View>
      </View>
      <View style={[styles.actioBtnWrapper, {paddingBottom}]}>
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
  container: {justifyContent: 'space-between', flex: 1},
  content: {
    backgroundColor: Styles.colors.background.lightGreyBackground,
    paddingTop: 10
  },
  mainTitle: {paddingLeft: 20, paddingBottom: 10, backgroundColor: 'white'},
  headerTitle: {color: '#000', fontWeight: 'bold', fontSize: 20},
  mapWrapper: {
    height: 300
  },
  actioBtnWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    backgroundColor: '#FFF',
    paddingHorizontal: 10
  },
  actioBtn: {
    paddingVertical: 15,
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
