import React from 'react'
import {View} from 'react-native'
import Header from 'src/components/Header'
import {StoreCartNavigation} from '../StoreCartScreen'
import Banner from './Banner'
import CartItems from './CartItems'

type Props = {
  navigation: StoreCartNavigation
}
const StoreCart = (props: Props) => {
  return (
    <View>
      <Header
        title={'Store Cart'}
        left={{icon: '\uf104', onPress: props.navigation.goBack}}
        //@ts-ignore
        navigation={props.navigation}
      />
      <Banner />
      <CartItems />
    </View>
  )
}
export default StoreCart
