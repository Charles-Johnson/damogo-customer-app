import React from 'react'
import {View} from 'react-native'
import Header from 'src/components/Header'
import {StoreCartNavigation, StoreCartRoute} from '../StoreCartScreen'
import Banner from './Banner'
import CartItems from './CartItems'
import LoadingPopup from 'src/components/LoadingPopup'
import {StoreCartType} from 'src/config/Config'
import {ScrollView} from 'react-native-gesture-handler'

type Props = {
  navigation: StoreCartNavigation
  route: StoreCartRoute
  onKoreanBuy: (type: 0 | 1, product_ids: StoreCartType) => void
  onIndonesianBuy: (product_ids: StoreCartType) => void
  reserveButtonPressed: (product_ids: StoreCartType) => void
  onFreeItemsBuy: (product_ids: StoreCartType) => void
  refreshing: boolean
}
const StoreCart = (props: Props) => {
  const {
    route,
    navigation,
    refreshing,
    onKoreanBuy,
    onIndonesianBuy,
    reserveButtonPressed,
    onFreeItemsBuy
  } = props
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
      <ScrollView>
        <CartItems
          storeAndOffers={storeAndOffers}
          navigation={navigation}
          onKoreanBuy={onKoreanBuy}
          onIndonesianBuy={onIndonesianBuy}
          reserveButtonPressed={reserveButtonPressed}
          onFreeItemsBuy={onFreeItemsBuy}
        />
      </ScrollView>
    </View>
  )
}
export default StoreCart
