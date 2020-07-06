import React from 'react'
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'
import {useSafeArea} from 'react-native-safe-area-context'
import Config, {StoreCartType} from 'src/config/Config'
import {Store} from 'src/damogo-models'

const BuyButton = ({
  // onBuy,
  storeCart,
  reserveButtonPressed,
  onKoreanBuy,
  onIndonesianBuy,
  onFreeItemsBuy,
  store,
  supTotal,
  hasItems
}: {
  hasItems: boolean
  supTotal: number
  storeCart: StoreCartType
  reserveButtonPressed: (ids: StoreCartType) => void
  onIndonesianBuy: (ids: StoreCartType) => void
  onFreeItemsBuy: (ids: StoreCartType) => void
  onKoreanBuy: (type: 0 | 1, ids: StoreCartType) => void
  store: Store | undefined
}) => {
  const totalPrice = (store && store.displayPrice(Config, supTotal)) || ''
  const {bottom} = useSafeArea()
  const buttonType = getButtonType(store, supTotal, hasItems)
  const isDisabled = Object.keys(storeCart).length === 0

  return (
    <View style={[styles.container, {paddingBottom: bottom}]}>
      <View style={styles.totalAmountWrapper}>
        <Text style={styles.totalAmountText}>Total harga</Text>
        <Text style={[styles.totalAmountText, {fontWeight: 'bold'}]}>
          {totalPrice}
        </Text>
      </View>
      {buttonType === 'P' && (
        <TouchableOpacity
          disabled={isDisabled}
          style={styles.actionBtn}
          onPress={() => {
            reserveButtonPressed(storeCart)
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
            style={styles.actionBtn}
            onPress={() => {
              onIndonesianBuy(storeCart)
            }}>
            <Text style={styles.actionBtnText}>{Config.i18n('buttonBuy')}</Text>
          </TouchableOpacity>
        </View>
      )}
      {buttonType === 'K' && (
        <View style={styles.koreanButtonsWrapper}>
          <TouchableOpacity
            disabled={isDisabled}
            style={styles.actionBtn}
            onPress={() => {
              onKoreanBuy(0, storeCart)
            }}>
            <Text style={styles.actionBtnText}>
              {Config.i18n('buttonBuyDomestic')}
            </Text>
          </TouchableOpacity>
          <View style={{width: 20}} />
          <TouchableOpacity
            disabled={isDisabled}
            style={styles.actionBtn}
            onPress={() => {
              onKoreanBuy(1, storeCart)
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
            style={styles.actionBtn}
            onPress={() => {
              onFreeItemsBuy(storeCart)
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

type ButtonType = 'P' | 'I' | 'K' | 'F' | undefined
const getButtonType = (
  store: Store | undefined,
  subTotal: number,
  hasItems: boolean
): ButtonType => {
  if (!store) {
    return undefined
  }
  if (store.pilot) {
    return 'P'
  }
  if (hasItems && !(subTotal > 0)) {
    return 'F'
  }
  if (store.cca2 === 'KR') {
    return 'K'
  }
  if (store.cca2 === 'ID') {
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
    flex: 1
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
