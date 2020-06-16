import React from 'react'
import {View, StyleSheet} from 'react-native'
import Header from 'src/components/Header'
import {LocationDistanceNavigation} from '../LocationDistanceScreen'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import MapView from 'react-native-maps'

type Props = {
  navigation: LocationDistanceNavigation
}
const LocationDistance = (props: Props) => {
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
        <MapView style={{height: 200}} />
      </View>
    </View>
  )
}
export default LocationDistance
const styles = StyleSheet.create({
  content: {
    backgroundColor: Styles.colors.lightGreyBackground,
    paddingTop: 20
  },
  mainTitle: {paddingLeft: 10, paddingBottom: 10}
})
