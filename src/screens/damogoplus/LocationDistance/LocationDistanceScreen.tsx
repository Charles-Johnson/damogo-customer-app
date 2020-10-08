import React from 'react'
import LocationDistance from './components/LocationDistance'
import {MainStackScreenProps} from 'src/navigation'

export type LocationDistanceNavigation = Props['navigation']
type Props = MainStackScreenProps<'LocationDistance'>

const LocationDistanceScreen = ({navigation}: Props) => {
  return <LocationDistance navigation={navigation} />
}
export default LocationDistanceScreen
