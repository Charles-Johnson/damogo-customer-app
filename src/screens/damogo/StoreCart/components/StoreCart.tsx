import React from 'react'
import {View} from 'react-native'
import Header from 'src/components/Header'
import {StoreCartNavigation, StoreCartRoute} from '../StoreCartScreen'
import Banner from './Banner'
import CartItems from './CartItems'
import LoadingPopup from 'src/components/LoadingPopup'
import Config, {StoreCartType} from 'src/config/Config'

export type StandardBuyFunc = (storeCart: StoreCartType) => void
export type KoreanBuyFunc = (type: 0 | 1, storeCart: StoreCartType) => void

type Props = {
  navigation: StoreCartNavigation
  route: StoreCartRoute
  onKoreanBuy: KoreanBuyFunc
  onIndonesianBuy: StandardBuyFunc
  reserveButtonPressed: StandardBuyFunc
  onFreeItemsBuy: StandardBuyFunc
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
  const {store} = route.params
  if (refreshing) {
    return <LoadingPopup />
  }
  return (
    <View style={{flex: 1}}>
      <View>
        <Header
          title={Config.i18n('storeCart')}
          left={{
            icon: '\uf104',
            onPress: () =>
              navigation.navigate('StoreOffers', {store_id: store.id})
          }}
          navigation={undefined}
        />
        <Banner store={store} />
      </View>
      <CartItems
        store={store}
        navigation={navigation}
        onKoreanBuy={onKoreanBuy}
        onIndonesianBuy={onIndonesianBuy}
        reserveButtonPressed={reserveButtonPressed}
        onFreeItemsBuy={onFreeItemsBuy}
      />
    </View>
  )
}
export default StoreCart
