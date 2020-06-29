import React from 'react'
import StoreCart from './components/StoreCart'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'

export type StoreCartNavigation = StackNavigationProp<
  MainStackParamList,
  'StoreCartScreen'
>
type Props = {
  navigation: StoreCartNavigation
}
const StoreCartScreen = (props: Props) => {
  return <StoreCart {...props} />
}
export default StoreCartScreen
