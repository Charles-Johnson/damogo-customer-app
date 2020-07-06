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
import Config, {StoreCartType} from 'src/config/Config'
import BuyButton from './BuyButton'
import {StoreCartNavigation} from '../StoreCartScreen'
import Back from 'src/components/Back'

type Props = {
  storeAndOffers: StoreOffersType | undefined
  navigation: StoreCartNavigation
  onKoreanBuy: (type: 0 | 1, product_ids: StoreCartType) => void
  onIndonesianBuy: (product_ids: StoreCartType) => void
  reserveButtonPressed: (product_ids: StoreCartType) => void
  onFreeItemsBuy: (product_ids: StoreCartType) => void
}
const CartItems = ({
  storeAndOffers,
  navigation,
  onKoreanBuy,
  onIndonesianBuy,
  reserveButtonPressed,
  onFreeItemsBuy
}: Props) => {
  const {store, offers} = (storeAndOffers && storeAndOffers) || {}
  const cartObject = Config.getCartObject()
  const currentStoreCart = cartObject[(store && store.store_id) || 0] || {}

  const [storeCart, setStoreCart] = useState(() => currentStoreCart)

  const storeCartProducts =
    (Array.isArray(offers) &&
      offers.filter(offer => storeCart && storeCart[offer.product_id])) ||
    []

  const supTotal = storeCartProducts.reduce(
    (sum, item) => sum + storeCart[item.product_id] * item.sale_price,
    0
  )

  useEffect(() => {
    const cartObjectSaved = Config.getCartObject() || {}
    if (store && store.store_id) {
      cartObjectSaved[store.store_id] = storeCart
    }
    Config.setCartObject(cartObjectSaved)
  }, [storeCart])

  const renderItems = (offer: Offer) => {
    return (
      <View style={styles.itemContainer} key={offer.product_id}>
        <Text>{offer.product_name}</Text>
        <View style={styles.itemContent}>
          <View style={styles.countContainer}>
            <TouchableOpacity
              onPress={() => {
                let newStore = {...storeCart}
                newStore[offer.product_id] = newStore[offer.product_id] - 1
                if (newStore[offer.product_id] > 0) {
                  setStoreCart(newStore)
                }
              }}>
              <Minus />
            </TouchableOpacity>
            <Text style={{marginHorizontal: 20}}>
              {storeCart[offer.product_id]}
            </Text>
            <TouchableOpacity
              onPress={() => {
                const newStore = {...storeCart}
                newStore[offer.product_id] = newStore[offer.product_id] + 1
                setStoreCart(newStore)
              }}>
              <Plus />
            </TouchableOpacity>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text>
              {store &&
                store.displayPrice(
                  Config,
                  offer.sale_price * storeCart[offer.product_id]
                )}
            </Text>
            <TouchableOpacity
              onPress={() => {
                let newStore = {...storeCart}
                delete newStore[offer.product_id]
                setStoreCart(newStore)
              }}>
              <Text style={styles.deleteIcon}>{'\uf2ed'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }
  const filteredCart = {...storeCart}
  Object.keys(storeCart).forEach((key: string) => {
    const exists =
      storeAndOffers &&
      storeAndOffers.offers.some(
        offer => String(offer.product_id) === String(key)
      )
    if (!exists) {
      delete filteredCart[Number(key)]
    }
  })

  return (
    <ScrollView>
      <View />
      <View style={styles.flexContainer}>
        <View style={styles.container}>
          <View style={styles.textContainer}>
            <Text style={styles.boldText}>Rangkuman pesanan</Text>
            <TouchableOpacity onPress={navigation.goBack}>
              <Text style={[styles.boldText, styles.addBtnText]}>
                Tambah persanan
              </Text>
            </TouchableOpacity>
          </View>
          {Array.isArray(storeCartProducts) &&
            storeCartProducts.map(renderItems)}
          <View style={styles.subTotal}>
            <Text>Subtotal</Text>
            <Text>{store && store.displayPrice(Config, supTotal)}</Text>
          </View>
        </View>
        <BuyButton
          supTotal={supTotal}
          storeCart={filteredCart}
          store={store}
          hasItems={
            Array.isArray(storeCartProducts) && storeCartProducts.length > 0
          }
          onKoreanBuy={onKoreanBuy}
          onIndonesianBuy={onIndonesianBuy}
          reserveButtonPressed={reserveButtonPressed}
          onFreeItemsBuy={onFreeItemsBuy}
        />
      </View>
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
    justifyContent: 'space-between'
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24
  },
  addBtnText: {
    color: Styles.colors.medBlue1,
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
  }
})
