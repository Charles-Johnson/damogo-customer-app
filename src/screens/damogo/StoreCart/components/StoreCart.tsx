import React from 'react'
import {View} from 'react-native'
import Header from 'src/components/Header'
import {StoreCartNavigation} from '../StoreCartScreen'
import Banner from './Banner'
import CartItems from './CartItems'
import BuyButton from './BuyButton'

type Props = {
  navigation: StoreCartNavigation
}
const StoreCart = (props: Props) => {
  return (
    <View style={{justifyContent: 'space-between', flex: 1}}>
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
      <BuyButton />
    </View>
  )
}
export default StoreCart
