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
import Config from 'src/config/Config'
import {toArray} from 'src/utils'
import BuyButton from './BuyButton'
import {StoreCartNavigation} from '../StoreCartScreen'
import {StandardBuyFunc, KoreanBuyFunc} from './StoreCart'
import DGText from 'src/components/DGText'
import {
  StoreAllFieldsFragment,
  OfferFieldsFragment as Offer
} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'

type Props = {
  store: StoreAllFieldsFragment
  navigation: StoreCartNavigation
  onKoreanBuy: KoreanBuyFunc
  onIndonesianBuy: StandardBuyFunc
  reserveButtonPressed: StandardBuyFunc
  onFreeItemsBuy: StandardBuyFunc
}
const CartItems = ({
  store,
  navigation,
  onKoreanBuy,
  onIndonesianBuy,
  reserveButtonPressed,
  onFreeItemsBuy
}: Props) => {
  const {availableOffers, soldoutOffers} = store
  const cartObject = Config.getCartObject()
  const currentStoreCart = cartObject[store.id || 0] || {}
  const storeMethods = new StoreMethods(store)

  const [storeCart, setStoreCart] = useState(() => currentStoreCart)
  const isSharer = store.category === 'SHARER'
  const isFarm = store.category === 'FARM_PRODUCE'
  const ADMIN_FEE = 5000
  const storeCartProducts =
    (Array.isArray(availableOffers) &&
      availableOffers.filter(
        offer => storeCart && storeCart[offer.productId]
      )) ||
    []
  const storeCartProductsSoldOut =
    (Array.isArray(soldoutOffers) &&
      soldoutOffers
        .filter(offer => storeCart && storeCart[offer.productId])
        .filter(
          offer => !storeCartProducts.some(p => p.productId === offer.productId)
        )) ||
    []
  const supTotal = storeCartProducts.reduce(
    (sum, item) => sum + storeCart[item.productId] * item.price.sale,
    0
  )
  const isMoreThanAvailable = (item: Offer) => {
    return storeCart[item.productId] > item.count
  }

  useEffect(() => {
    const cartObjectSaved = Config.getCartObject() || {}
    if (store.id) {
      cartObjectSaved[store.id] = storeCart
    }
    Config.setCartObject(cartObjectSaved)
  }, [storeCart])

  const onDecrease = (offer: Offer) => {
    let newStore = {...storeCart}
    if (newStore[offer.productId] > offer.count) {
      newStore[offer.productId] = offer.count
      setStoreCart(newStore)
    } else if (newStore[offer.productId] > 1) {
      // newStore[offer.productId] = 2 // for testing
      newStore[offer.productId] = newStore[offer.productId] - 1
      setStoreCart(newStore)
    }
  }

  const onIcrease = (offer: Offer) => {
    const newStore = {...storeCart}
    if (newStore[offer.productId] > offer.count) {
      newStore[offer.productId] = offer.count
      setStoreCart(newStore)
    }
    if (newStore[offer.productId] < offer.count) {
      // newStore[offer.productId] = 1000 // for testing
      newStore[offer.productId] = newStore[offer.productId] + 1
      setStoreCart(newStore)
    }
  }

  const onRemoveItem = (offer: Offer) => {
    let newStore = {...storeCart}
    delete newStore[offer.productId]
    setStoreCart(newStore)
    if (Object.keys(newStore).length === 0) {
      delete cartObject[store.id]
    }
  }

  const renderItems = (offer: Offer, soldOut?: boolean) => {
    return (
      <View
        style={[
          styles.itemContainer,
          soldOut && {backgroundColor: Styles.colors.bgLightGrey}
        ]}
        key={offer.productId}>
        <Text>{offer.name}</Text>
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
                  {storeCart[offer.productId]}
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
              {isSharer || offer.price.sale === 0
                ? Config.i18n('free')
                : storeMethods.displayPrice(
                    offer.price.sale * storeCart[offer.productId]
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
              String(offer.count),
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
              onPress={() =>
                navigation.navigate('StoreOffers', {store_id: store.id})
              }>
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
