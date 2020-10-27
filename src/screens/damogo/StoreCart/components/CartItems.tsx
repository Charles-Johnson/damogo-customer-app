import React, {useState, useEffect} from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native'
import Styles from 'src/config/Styles'
import Plus from 'assets/svgs/plus-solid.svg'
import Minus from 'assets/svgs/minus-solid.svg'
import {StoreOffersType, Offer} from 'src/damogo-models'
import Config from 'src/config/Config'
import {toArray} from 'src/utils'
import BuyButton from './BuyButton'
import {StoreCartNavigation} from '../StoreCartScreen'
import {StandardBuyFunc, KoreanBuyFunc} from './StoreCart'
import DGText from 'src/components/DGText'

type Props = {
  storeAndOffers: StoreOffersType
  navigation: StoreCartNavigation
  onKoreanBuy: KoreanBuyFunc
  onIndonesianBuy: StandardBuyFunc
  reserveButtonPressed: StandardBuyFunc
  onFreeItemsBuy: StandardBuyFunc
}
const CartItems = ({
  storeAndOffers,
  navigation,
  onKoreanBuy,
  onIndonesianBuy,
  reserveButtonPressed,
  onFreeItemsBuy
}: Props) => {
  const {store, offers, sold_out} = storeAndOffers
  const cartObject = Config.getCartObject()
  const currentStoreCart = cartObject[store.store_id || 0] || {}

  const [storeCart, setStoreCart] = useState(() => currentStoreCart)
  const isSharer = store.store_type === 'SHAR'
  const isFarm = store.store_type === 'FARM'
  const ADMIN_FEE = 5000
  const storeCartProducts =
    (Array.isArray(offers) &&
      offers.filter(offer => storeCart && storeCart[offer.product_id])) ||
    []
  const storeCartProductsSoldOut =
    (Array.isArray(sold_out) &&
      sold_out
        .filter(offer => storeCart && storeCart[offer.product_id])
        .filter(
          offer =>
            !storeCartProducts.some(p => p.product_id === offer.product_id)
        )) ||
    []
  const supTotal = storeCartProducts.reduce(
    (sum, item) => sum + storeCart[item.product_id] * item.sale_price,
    0
  )
  const isMoreThanAvailable = (item: Offer) => {
    return storeCart[item.product_id] > item.offer_qty
  }

  useEffect(() => {
    const cartObjectSaved = Config.getCartObject() || {}
    if (store.store_id) {
      cartObjectSaved[store.store_id] = storeCart
    }
    Config.setCartObject(cartObjectSaved)
  }, [storeCart])

  const onDecrease = (offer: Offer) => {
    let newStore = {...storeCart}
    if (newStore[offer.product_id] > offer.offer_qty) {
      newStore[offer.product_id] = offer.offer_qty
      setStoreCart(newStore)
    } else if (newStore[offer.product_id] > 1) {
      // newStore[offer.product_id] = 2 // for testing
      newStore[offer.product_id] = newStore[offer.product_id] - 1
      setStoreCart(newStore)
    }
  }

  const onIcrease = (offer: Offer) => {
    const newStore = {...storeCart}
    if (newStore[offer.product_id] > offer.offer_qty) {
      newStore[offer.product_id] = offer.offer_qty
      setStoreCart(newStore)
    }
    if (newStore[offer.product_id] < offer.offer_qty) {
      // newStore[offer.product_id] = 1000 // for testing
      newStore[offer.product_id] = newStore[offer.product_id] + 1
      setStoreCart(newStore)
    }
  }

  const onRemoveItem = (offer: Offer) => {
    let newStore = {...storeCart}
    delete newStore[offer.product_id]
    setStoreCart(newStore)
    if (Object.keys(newStore).length === 0) {
      delete cartObject[store.store_id]
    }
  }

  const renderItems = (offer: Offer, soldOut?: boolean) => {
    return (
      <View
        style={[
          styles.itemContainer,
          soldOut && {backgroundColor: Styles.colors.bgLightGrey}
        ]}
        key={offer.product_id}>
        <Text>{offer.product_name}</Text>
        <View style={styles.itemContent}>
          <View style={styles.countContainer}>
            <TouchableOpacity
              disabled={soldOut}
              onPress={() => onDecrease(offer)}>
              <Minus />
            </TouchableOpacity>
            {!soldOut && (
              <>
                <Text
                  style={[
                    {marginHorizontal: 20},
                    isMoreThanAvailable(offer) && {color: 'red'}
                  ]}>
                  {storeCart[offer.product_id]}
                </Text>
              </>
            )}
            {soldOut && <Text style={{marginHorizontal: 20}}>{0}</Text>}
            <TouchableOpacity
              disabled={soldOut}
              onPress={() => onIcrease(offer)}>
              <Plus />
            </TouchableOpacity>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text>
              {isSharer || offer.sale_price === 0
                ? Config.i18n('free')
                : store.displayPrice(
                    Config,
                    offer.sale_price * storeCart[offer.product_id]
                  )}
            </Text>
            <TouchableOpacity onPress={() => onRemoveItem(offer)}>
              <Text style={styles.deleteIcon}>{'\uf2ed'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        {isMoreThanAvailable(offer) && (
          <Text style={styles.offerQtyWarningText}>
            {Config.i18n('productLimitWarning', [
              String(offer.offer_qty),
              offer.unit ? `${offer.unit} ` : ''
            ])}
          </Text>
        )}
      </View>
    )
  }
  return (
    <ScrollView>
      <View />
      {storeCartProducts.length <= 0 ? (
        <>
          <View style={styles.textContainer}>
            <DGText style={[styles.boldText, {maxWidth: '60%'}]}>
              {Config.i18n('emptyCart')}
            </DGText>
            <TouchableOpacity
              onPress={() => navigation.navigate('StoreOffers')}>
              <Text style={[styles.boldText, styles.addBtnText]}>
                {Config.i18n('addMoreItems')}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.flexContainer}>
          <View style={styles.container}>
            <View style={styles.textContainer}>
              <Text style={styles.boldText}>{Config.i18n('orderSummary')}</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('StoreOffers')}>
                <Text style={[styles.boldText, styles.addBtnText]}>
                  {Config.i18n('addMoreItems')}
                </Text>
              </TouchableOpacity>
            </View>

            {Array.isArray(storeCartProducts) &&
              storeCartProducts.map(offer => renderItems(offer))}
            {toArray(storeCartProductsSoldOut).length > 0 && (
              <>
                <View style={{marginTop: 20, marginLeft: 10, marginBottom: 5}}>
                  <Text>{Config.i18n('itemsBelowAreSoldOut')}</Text>
                </View>
                {storeCartProductsSoldOut.map(offer =>
                  renderItems(offer, true)
                )}
              </>
            )}
            {isFarm && (
              <>
                <View style={styles.subTotal}>
                  <Text>{Config.i18n('adminFee')}</Text>
                  <Text>{store.displayPrice(Config, ADMIN_FEE)}</Text>
                </View>
                <View style={styles.subTotal}>
                  <Text>{Config.i18n('subtotal')}</Text>
                  <Text>
                    {store.displayPrice(Config, supTotal + ADMIN_FEE)}
                  </Text>
                </View>
              </>
            )}
            {!isSharer && !isFarm && (
              <View style={styles.subTotal}>
                <Text>{Config.i18n('subtotal')}</Text>
                <Text>{store.displayPrice(Config, supTotal)}</Text>
              </View>
            )}
          </View>
          {isFarm && supTotal < Config.minimumOrder && (
            <View>
              <DGText style={styles.minimumOrderTxt}>
                {Config.i18n('minimumOrder', [
                  store.displayPrice(Config, Config.minimumOrder)
                ])}
              </DGText>
            </View>
          )}
          <BuyButton
            supTotal={isFarm ? supTotal + ADMIN_FEE : supTotal}
            storeCart={storeCart}
            store={store}
            offers={offers || []}
            farmDisabled={isFarm && supTotal < Config.minimumOrder}
            hasItems={
              Array.isArray(storeCartProducts) && storeCartProducts.length > 0
            }
            onKoreanBuy={onKoreanBuy}
            onIndonesianBuy={onIndonesianBuy}
            reserveButtonPressed={reserveButtonPressed}
            onFreeItemsBuy={onFreeItemsBuy}
          />
        </View>
      )}
    </ScrollView>
  )
}
export default CartItems

const styles = StyleSheet.create({
  flexContainer: {
    justifyContent: 'space-between',
    flex: 1
  },
  container: {
    backgroundColor: '#fff'
  },
  textContainer: {
    backgroundColor: '#f4f4f4',
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24
  },
  addBtnText: {
    color: Styles.colors.blueMedMain,
    fontSize: 15
  },
  itemContainer: {
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomColor: '#F4F4F4',
    borderBottomWidth: 2
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  countContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },
  subTotal: {
    marginHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  deleteIcon: {
    fontFamily: Styles.fonts.awesomeRegular,
    marginLeft: 15,
    color: 'red'
    // paddingTop: 3
  },
  offerQtyWarningText: {marginTop: 10, fontSize: 12, color: 'red'},
  minimumOrderTxt: {
    color: Styles.colors.textRed,
    fontSize: 14,
    alignSelf: 'flex-end',
    top: 8,
    right: 10
  }
})
