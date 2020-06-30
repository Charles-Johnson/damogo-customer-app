import React from 'react'
import {View} from 'react-native'
import Header from 'src/components/Header'
import {StoreCartNavigation, StoreCartRoute} from '../StoreCartScreen'
import Banner from './Banner'
import CartItems from './CartItems'

type Props = {
  navigation: StoreCartNavigation
  route: StoreCartRoute
}
const StoreCart = (props: Props) => {
  const {storeAndOffers} = props.route.params
  return (
    <View style={{flex: 1}}>
      <View>
        <Header
          title={'Store Cart'}
          left={{icon: '\uf104', onPress: props.navigation.goBack}}
          //@ts-ignore
          navigation={props.navigation}
        />
        <Banner store={storeAndOffers && storeAndOffers.store} />
      </View>
      <CartItems storeAndOffers={storeAndOffers} />
    </View>
  )
}
export default StoreCart
