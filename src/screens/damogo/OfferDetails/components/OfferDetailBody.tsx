import React, {useState} from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Text,
  Alert
} from 'react-native'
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
import {OfferDetailNavigation} from '../OfferDetailsScreen'
import DistanceButton from './DistanceButton'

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

  const onBtnPress = (onBuyClick?: () => void) => {
    if (!cartObject[store.id]) {
      cartObject[store.id] = {}
    }
    if (!cartObject[store.id][productId]) {
      cartObject[store.id][productId] = offer_qty
    } else if (!onBuyClick) {
      if (cartObject[store.id][productId] >= offer.count) {
        return Alert.alert(
          Config.i18n('cartMaxQuantityTitle'),
          Config.i18n('cartMaxQuantityText')
        )
      }
      cartObject[store.id][productId] += offer_qty
    }

    Config.setCartObject(cartObject, () => {
      setRefreshToggle(b => !b)
      if (typeof onBuyClick === 'function') {
        onBuyClick()
      }
    })
  }
  // Store pic or default pic.
  Config.log(5, 'OfferDetailBody: renderOfferDetail: offer: ', offer)
  const offerPic = offer.image
    ? {uri: Config.apiUrl + offer.image}
    : Config.images.logoGreyBlue

  let allQtys = []
  if (offer.count) {
    for (let i = 1; i <= offer.count; i++) {
      if (cartObject[store.id] && cartObject[store.id][productId]) {
        let productCount = cartObject[store.id][productId] || 0
        if (offer.count < productCount + i) {
          break
        }
      }
      allQtys.push({
        label: '' + i,
        value: i,
        color: 'black'
      })
    }
    if (allQtys.length === 0) {
      // at least one item should be selectable since 1 is the default quantity
      allQtys.push({
        label: '1',
        value: 1,
        color: 'black'
      })
    }
  }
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
                <View>
                  <DGText style={styles.itemPriceSale}>
                    {storeMethod.displayPrice(offer.price.sale)}
                  </DGText>
                </View>
                <View>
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
        <DistanceButton
          onPress={() => {
            Analytics.trackEvent('Address clicked from Receipts/Offers', {
              Store: storeMethod.displayName()
            })
            Config.newLat = store.location.latitude
            Config.newLon = store.location.longitude
            Config.newStoreId = store.id
            navigation.navigate('DamogoNav', {screen: 'StoresMap'})
          }}
          name={storeMethod.displayName()}
          distance={
            storeMethod.getDistance(2) + ' ' + Config.i18n('storeDistance')
          }
          postalAddress={store.postalAddress || ''}
        />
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
        <View style={styles.midLeft}>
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
            Icon={() => (
              <DGText style={pickerSelectStyles.arrow}>{'\uf0dd'}</DGText>
            )}
          />
        </View>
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
        </View>
      </View>
      <View style={styles.lower}>
        <View style={styles.lowerBodyWrapper}>
          <View style={styles.lowerBodyContainer}>
            <TouchableOpacity
              style={[styles.actionBtn]}
              onPress={() => onBtnPress()}>
              <Text
                style={[
                  {textAlign: 'center', color: Styles.colors.textWhiteCreamy}
                ]}>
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
              <Text
                style={[
                  {textAlign: 'center', color: Styles.colors.pantone299c}
                ]}>
                {Config.i18n('cartBuyNow')}
              </Text>
            </TouchableOpacity>
          </View>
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
    backgroundColor: Styles.colors.greyLight1
  },
  itemPricesWrapper: {
    position: 'absolute',
    bottom: 0,
    right: 30,
    zIndex: 100,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 5,
    backgroundColor: Styles.colors.blueLight1,
    borderRadius: 10
  },
  itemPriceSale: {
    marginRight: 5,
    fontSize: 26,
    color: Styles.colors.textWhiteCreamy
  },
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
  mid: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.bgCreamyWhite
  },
  midLeft: {
    width: 85,
    justifyContent: 'center',
    alignItems: 'center', // Makes Picker disappear. Need to offset with width: '100%' or flex: 1 on Picker.
    paddingHorizontal: 5,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.greyLight1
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
    backgroundColor: Styles.colors.bgCreamyWhite,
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
