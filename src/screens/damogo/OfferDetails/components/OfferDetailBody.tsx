import React, {useState} from 'react'
import {StyleSheet, TouchableOpacity, View, Image, Text} from 'react-native'
import Analytics from 'appcenter-analytics'
import RNPickerSelect from 'react-native-picker-select'
import {UnitOptions} from 'src/config/Lang'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'

import {scaledSize} from 'src/damogo-ui/sizeUtils'
import {OfferFieldsFragment} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'
import {OfferDetailBrowseParams} from 'src/navigation'
import {displayDiscount} from 'src/utils/displayDiscount'
import {OfferDetailNavigation} from '../OfferDetailsOrReceiptScreen'

type Props = {
  offer: OfferFieldsFragment
  navigationParams: OfferDetailBrowseParams
  navigation: OfferDetailNavigation
  refreshToggle: boolean
  setRefreshToggle(b: boolean | ((b: boolean) => boolean)): void
}
const OfferDetailBody = (props: Props) => {
  const {offer, navigationParams, setRefreshToggle, navigation} = props
  const {store} = navigationParams
  const storeMethod = new StoreMethods(store)
  const cartObject = Config.getCartObject()
  const [offer_qty, setOfferQty] = useState(() => 1)
  const {productId} = offer

  const onBtnPress = (callback?: () => void) => {
    console.log('BTN PRess', offer_qty)
    // console.log('store.id', store.id)
    console.log('productId', productId)

    if (!cartObject[store.id]) {
      cartObject[store.id] = {}
    }
    if (!cartObject[store.id][productId]) {
      cartObject[store.id][productId] = offer_qty
    } else {
      cartObject[store.id][productId] += offer_qty
    }
    console.log('cartObject', cartObject)

    Config.setCartObject(cartObject, () => {
      setRefreshToggle(b => !b)
      if (typeof callback === 'function') {
        callback()
      }
    })
  }
  // Store pic or default pic.
  Config.log(5, 'OfferDetailBody: renderOfferDetail: offer: ', offer)
  const offerPic = offer.image
    ? {uri: Config.apiUrl + offer.image}
    : Config.images.logoGreyBlue

  let offerQty = null
  let allQtys = []
  if (offer.count) {
    for (let i = 1; i <= offer.count; i++) {
      allQtys.push({
        label: '' + i,
        value: i,
        color: 'black'
      })
    }
  }
  offerQty = (
    <RNPickerSelect
      placeholder={{
        label: Config.i18n('selectQty'),
        value: null
      }}
      value={offer_qty}
      items={allQtys}
      style={pickerSelectStyles}
      onValueChange={itemValue => {
        if (itemValue) {
          setOfferQty(itemValue)
        }
      }}
      Icon={() => {
        return <DGText style={pickerSelectStyles.arrow}>{'\uf0dd'}</DGText>
      }}
    />
  )

  let lowerBody: JSX.Element | null = null
  let orderQtyAndPrice = null
  let notifyBell = null

  lowerBody = (
    <View style={styles.lowerBodyContainer}>
      <TouchableOpacity style={[styles.actionBtn]} onPress={() => onBtnPress()}>
        <Text style={[{textAlign: 'center', color: Styles.colors.textWhite}]}>
          {Config.i18n('addToCart')}
        </Text>
      </TouchableOpacity>
      <View style={{width: 20}} />
      <TouchableOpacity
        style={[styles.actionBtn, styles.actionBtnBuy]}
        onPress={() =>
          onBtnPress(() => {
            if (navigationParams.type === 'BROWSE') {
              navigationParams.navigateToCart()
            }
          })
        }>
        <Text style={[{textAlign: 'center', color: Styles.colors.pantone299c}]}>
          {Config.i18n('cartBuyNow')}
        </Text>
      </TouchableOpacity>
    </View>
  )

  let unitText = ''
  const localizedUnitOption = Config.i18nUnitOptions()[
    offer.unit as UnitOptions
  ]
  if (localizedUnitOption) {
    unitText = ' - ' + localizedUnitOption
  } else {
    unitText = ' - ' + offer.unit
  }

  return (
    <View style={[Styles.common.mainBody, styles.mainBody]}>
      <View style={styles.upper}>
        <View style={styles.picAndPriceWrapper}>
          <View style={styles.picWrapper}>
            <Image style={styles.pic} source={offerPic} />
          </View>
          <View style={styles.itemPricesWrapper}>
            {store.category === 'SHARER' ? (
              <DGText style={styles.itemPriceSale}>
                {Config.i18n('free')}
              </DGText>
            ) : (
              <>
                <View style={styles.itemPriceLeftWrapper}>
                  <DGText style={styles.itemPriceSale}>
                    {storeMethod.displayPrice(offer.price.sale)}
                  </DGText>
                </View>
                <View style={styles.itemPriceRightWrapper}>
                  <DGText style={styles.itemPriceDiscount}>
                    -
                    {displayDiscount(
                      offer.price.sale,
                      offer.price.original || 0
                    )}
                  </DGText>
                  <DGText style={styles.itemPriceOriginal}>
                    {storeMethod.displayPrice(offer.price.original)}
                  </DGText>
                </View>
              </>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={styles.distanceAndAddressWrapper}
          onPress={() => {
            Analytics.trackEvent('Address clicked from Receipts/Offers', {
              Store: storeMethod.displayName()
            })
            Config.newLat = store.location.latitude
            Config.newLon = store.location.longitude
            Config.newStoreId = store.id
            navigation.navigate('DamogoNav', {screen: 'StoresMap'})
          }}>
          <View style={{width: '50%'}}>
            <DGText style={styles.storeNameText}>
              {storeMethod.displayName()}
            </DGText>
            <DGText style={styles.postalAddressText}>
              {store.postalAddress || ''}
            </DGText>
          </View>
          <View style={styles.distanceWrapper}>
            <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
            <DGText>
              {storeMethod.getDistance(2)}
              {Config.i18n('storeDistance')}
            </DGText>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.productNameWrapper}>
        <DGText style={styles.productName}>
          {offer.name || ''}
          {unitText}
        </DGText>
      </View>
      {offer.description ? (
        <DGText style={styles.productDesc}>{offer.description}</DGText>
      ) : null}
      <View style={[styles.mid, Styles.common.dropShadowShallow]}>
        <View style={styles.midLeft}>{offerQty}</View>
        <View style={styles.midRight}>
          <View style={styles.pickupTextWrapper}>
            <DGText style={styles.pickupText}>
              {store.category === 'SHARER'
                ? Config.i18n('whatsappSharer')
                : Config.i18n('storePickup') +
                  ' ' +
                  storeMethod.displayOpeningTime()}
            </DGText>
          </View>
          {notifyBell}
        </View>
      </View>
      <View style={styles.lower}>
        <View style={styles.lowerBodyWrapper}>
          {orderQtyAndPrice}
          {lowerBody}
        </View>
      </View>
    </View>
  )
}
export default OfferDetailBody

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0
  },
  upper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%'
  },
  picAndPriceWrapper: {
    width: '100%',
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  picWrapper: {
    width: '100%'
  },
  pic: {
    height: 200,
    width: '100%',
    backgroundColor: Styles.colors.lightGrey
  },
  itemPricesWrapper: {
    position: 'absolute',
    bottom: 0,
    right: 30,
    zIndex: 100,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 5,
    backgroundColor: Styles.colors.lightBlue1,
    borderRadius: 10
  },
  itemPriceLeftWrapper: {},
  itemPriceSale: {
    marginRight: 5,
    fontSize: 26,
    color: Styles.colors.textWhite
  },
  itemPriceRightWrapper: {},
  itemPriceDiscount: {
    textAlign: 'right',
    paddingRight: 5,
    fontSize: 12
  },
  itemPriceOriginal: {
    lineHeight: 18,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
  },
  distanceAndAddressWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderColor: Styles.colors.textInputBorder,
    borderWidth: 1,
    borderRadius: 10,
    // For Android.
    elevation: 5,
    borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.
    // For iOS.
    shadowOffset: {width: 1, height: 1},
    shadowColor: 'grey',
    shadowOpacity: 0.5,
    shadowRadius: 3
  },
  distanceWrapper: {
    flexDirection: 'row',
    marginLeft: 20
  },
  distanceIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    marginRight: 5
  },
  storeNameText: {
    fontSize: 18
  },
  postalAddressText: {
    fontSize: 14,
    color: Styles.colors.disabledGrey,
    lineHeight: 18
  },
  mid: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.backgroundWhite
  },
  midLeft: {
    width: 85,
    justifyContent: 'center',
    alignItems: 'center', // Makes Picker disappear. Need to offset with width: '100%' or flex: 1 on Picker.
    paddingHorizontal: 5,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.lightGrey
  },
  midRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  pickupTextWrapper: {
    marginHorizontal: 10,
    flex: 1
  },
  pickupText: {
    fontSize: 14
  },
  lower: {
    flex: 1,
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 5,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  productNameWrapper: {
    marginTop: 10
  },
  productName: {
    textAlign: 'center',
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 18
  },
  productDesc: {
    marginTop: 5,
    paddingHorizontal: 30
  },
  lowerBodyWrapper: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  lowerBodyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  actionBtn: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    minWidth: 150,
    marginTop: scaledSize(20),
    backgroundColor: Styles.colors.pantone299c,
    borderRadius: 3,
    flexBasis: '40%'
  },
  actionBtnBuy: {
    backgroundColor: Styles.colors.backgroundWhite,
    borderWidth: 1,
    borderColor: Styles.colors.pantone299c
  }
})

const pickerSelectStyles = StyleSheet.create({
  inputAndroid: {
    width: '100%',
    height: 30,
    margin: 0,
    color: 'black',
    paddingRight: 30
  },
  inputIOS: {
    width: '100%',
    height: 30,
    margin: 0,
    color: 'black',
    textAlign: 'center',
    paddingRight: 30
  },
  viewContainer: {
    margin: 0
  },
  arrow: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25
  }
})
