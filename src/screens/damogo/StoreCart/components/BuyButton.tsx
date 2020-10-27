import React from 'react'
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'
import {useSafeArea} from 'react-native-safe-area-context'
import Config, {StoreCartType} from 'src/config/Config'
import {StandardBuyFunc, KoreanBuyFunc} from './StoreCart'
import {
  StoreAllFieldsFragment as Store,
  OfferFieldsFragment as Offer
} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'
import Styles from 'src/config/Styles'

type Props = {
  hasItems: boolean
  supTotal: number
  storeCart: StoreCartType
  reserveButtonPressed: StandardBuyFunc
  onIndonesianBuy: StandardBuyFunc
  onFreeItemsBuy: StandardBuyFunc
  onKoreanBuy: KoreanBuyFunc
  store: Store
  farmDisabled?: boolean
}
const BuyButton = (props: Props) => {
  const {
    storeCart,
    reserveButtonPressed,
    onKoreanBuy,
    onIndonesianBuy,
    onFreeItemsBuy,
    store,
    supTotal,
    hasItems,
    farmDisabled
  } = props
  const storeWithMethods = new StoreMethods(store)
  const offers = store.availableOffers
  const totalPrice = storeWithMethods.displayPrice(supTotal) || ''
  const {bottom} = useSafeArea()
  const isSharer = store.category === 'SHARER' || false
  const buttonType = getButtonType(store, supTotal, hasItems)
  const isDisabled = farmDisabled || !hasItems

  return (
    <View style={[styles.container, {paddingBottom: bottom}]}>
      <View style={styles.totalAmountWrapper}>
        <Text style={styles.totalAmountText}>{Config.i18n('totalPrice')}</Text>
        <Text style={[styles.totalAmountText, {fontWeight: 'bold'}]}>
          {isSharer ? Config.i18n('free') : totalPrice}
        </Text>
      </View>
      {buttonType === 'P' && (
        <TouchableOpacity
          disabled={isDisabled}
          style={[styles.actionBtn, isDisabled && styles.actionBtnDisabled]}
          onPress={() => {
            const filteredCart = filterCart(storeCart, offers)
            reserveButtonPressed(filteredCart)
          }}>
          <Text style={styles.actionBtnText}>
            {Config.i18n('buttonReserve')}
          </Text>
        </TouchableOpacity>
      )}
      {buttonType === 'I' && (
        <View style={styles.koreanButtonsWrapper}>
          <TouchableOpacity
            disabled={isDisabled}
            style={[styles.actionBtn, isDisabled && styles.actionBtnDisabled]}
            onPress={() => {
              const filteredCart = filterCart(storeCart, offers)
              onIndonesianBuy(filteredCart)
            }}>
            <Text style={styles.actionBtnText}>{Config.i18n('buttonBuy')}</Text>
          </TouchableOpacity>
        </View>
      )}
      {buttonType === 'K' && (
        <View style={styles.koreanButtonsWrapper}>
          <TouchableOpacity
            disabled={isDisabled}
            style={[styles.actionBtn, isDisabled && styles.actionBtnDisabled]}
            onPress={() => {
              const filteredCart = filterCart(storeCart, offers)
              onKoreanBuy(0, filteredCart)
            }}>
            <Text style={styles.actionBtnText}>
              {Config.i18n('buttonBuyDomestic')}
            </Text>
          </TouchableOpacity>
          <View style={{width: 20}} />
          <TouchableOpacity
            disabled={isDisabled}
            style={[styles.actionBtn, isDisabled && styles.actionBtnDisabled]}
            onPress={() => {
              const filteredCart = filterCart(storeCart, offers)
              onKoreanBuy(1, filteredCart)
            }}>
            <Text style={styles.actionBtnText}>
              {Config.i18n('buttonBuyForeign')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
      {buttonType === 'F' && (
        <View style={styles.koreanButtonsWrapper}>
          <TouchableOpacity
            disabled={isDisabled}
            style={[styles.actionBtn, isDisabled && styles.actionBtnDisabled]}
            onPress={() => {
              const filteredCart = filterCart(storeCart, offers)
              onFreeItemsBuy(filteredCart)
            }}>
            <Text style={styles.actionBtnText}>
              {Config.i18n('getForFree')}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}
export default BuyButton

const filterCart = (storeCart: StoreCartType, offers: Offer[]) => {
  const filteredCart = {...storeCart}
  Object.keys(storeCart).forEach((key: string) => {
    const exists =
      Array.isArray(offers) &&
      offers.some(offer => String(offer.productId) === String(key))
    if (!exists) {
      delete filteredCart[Number(key)]
    }
  })
  return filteredCart
}
type ButtonType = 'P' | 'I' | 'K' | 'F' | undefined
const getButtonType = (
  store: Store,
  subTotal: number,
  hasItems: boolean
): ButtonType => {
  if (!store) {
    return undefined
  }
  if (store.country.pilot) {
    return 'P'
  }
  if (hasItems && !(subTotal > 0)) {
    return 'F'
  }
  if (store.country.cca2 === 'KR') {
    return 'K'
  }
  if (store.country.cca2 === 'ID') {
    return 'I'
  }
  return undefined
}
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    marginTop: 20
  },
  actionBtn: {
    paddingVertical: 15,
    backgroundColor: '#15B9FF',
    borderRadius: 3,
    flex: 1,
    justifyContent: 'center'
  },
  actionBtnDisabled: {
    backgroundColor: Styles.colors.iconInactive
  },
  totalAmountWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 10
  },
  totalAmountText: {
    fontSize: 18,
    lineHeight: 24
  },
  actionBtnText: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 21
  },
  lowerBodyNotBoughtWrapper: {
    width: '100%',
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'pink',
  },
  productBuyButtonView: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
    // backgroundColor: 'lime',
  },
  productBuyButton: {
    marginVertical: 5,
    marginHorizontal: 10,
    width: 150,
    height: 50
  },
  productBuyButtonWrapper: {
    flexDirection: 'row'
    // backgroundColor: 'cyan',
  },
  koreanButtonsWrapper: {flexDirection: 'row', justifyContent: 'space-between'}
})
