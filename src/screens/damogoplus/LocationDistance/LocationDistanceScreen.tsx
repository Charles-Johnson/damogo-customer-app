import React from 'react'
import LocationDistance from './components/LocationDistance'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

export type LocationDistanceNavigation = StackNavigationProp<
  MainStackParamList,
  'AboutDamogo'
>
type Props = {
  navigation: LocationDistanceNavigation
}
const LocationDistanceScreen = ({navigation}: Props) => {
  return <LocationDistance navigation={navigation} />
}
export default LocationDistanceScreen
