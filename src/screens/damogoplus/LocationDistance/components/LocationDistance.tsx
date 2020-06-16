import React from 'react'
import {View} from 'react-native'
import Header from 'src/components/Header'
import {LocationDistanceNavigation} from '../LocationDistanceScreen'
import Styles from 'src/config/Styles'

type Props = {
  navigation: LocationDistanceNavigation
}
const LocationDistance = (props: Props) => {
  return (
    <View>
      <Header
        left="drawer"
        bgColor="#FFF"
        // left="filter"
        title={'Max Location Distance'}
        navigation={props.navigation}
        iconColor={Styles.colors.midGreyText}
      />
    </View>
  )
}
export default LocationDistance
