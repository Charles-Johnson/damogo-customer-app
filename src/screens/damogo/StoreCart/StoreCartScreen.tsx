import React from 'react'
import StoreCart from './components/StoreCart'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'

export type StoreCartNavigation = StackNavigationProp<
  MainStackParamList,
  'StoreCartScreen'
>
export type StoreCartRoute = RouteProp<MainStackParamList, 'StoreCartScreen'>

type Props = {
  navigation: StoreCartNavigation
  route: StoreCartRoute
}
const StoreCartScreen = (props: Props) => {
  return <StoreCart {...props} />
}
export default StoreCartScreen
