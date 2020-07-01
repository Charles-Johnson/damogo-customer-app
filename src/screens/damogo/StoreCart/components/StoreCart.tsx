import React from 'react'
import {View, Text} from 'react-native'
import Header from 'src/components/Header'
import {StoreCartNavigation, StoreCartRoute} from '../StoreCartScreen'
import Banner from './Banner'
import CartItems from './CartItems'
import LoadingPopup from 'src/components/LoadingPopup'

type Props = {
  navigation: StoreCartNavigation
  route: StoreCartRoute
  onBuy: (product_ids: object) => void
  refreshing: boolean
}
const StoreCart = (props: Props) => {
  const {route, navigation, onBuy, refreshing} = props
  const {storeAndOffers} = route.params
  if (refreshing) {
    return <LoadingPopup />
  }
  return (
    <View style={{flex: 1}}>
      <View>
        <Header
          title={'Store Cart'}
          left={{icon: '\uf104', onPress: navigation.goBack}}
          //@ts-ignore
          navigation={navigation}
        />
        <Banner store={storeAndOffers && storeAndOffers.store} />
      </View>
      <CartItems
        storeAndOffers={storeAndOffers}
        navigation={navigation}
        onBuy={onBuy}
      />
    </View>
  )
}
export default StoreCart
