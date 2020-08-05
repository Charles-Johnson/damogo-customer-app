import React from 'react'
import {View, Image, TouchableOpacity, StyleSheet} from 'react-native'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import Analytics from 'appcenter-analytics'
import Price from './Price'
import {UnitOptions} from 'src/config/Lang'
import {offersNavigation} from './StoreOffers'
import {StoreAllFieldsFragment, OfferFieldsFragment} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'
type Props = {
  store: StoreAllFieldsFragment
  offer: OfferFieldsFragment
  refreshList: () => void
  navigation: offersNavigation
  offer_state: 'U' | 'S' | 'R'
}
const StoreListItem = (props: Props) => {
  const {store, refreshList, offer, offer_state} = props
  const storeWithMethods = new StoreMethods(store)

  Config.log(5, 'StoreOffers: renderListItem: thisItem:', offer)

  const itemPic = offer.image
    ? {
        uri: Config.apiUrl + offer.image
      }
    : Config.images.logoGreyBlue

  let unitText = ''
  if (offer.unit) {
    const localizedUnit = Config.i18nUnitOptions()[offer.unit as UnitOptions]
    if (localizedUnit) {
      unitText = ' - ' + localizedUnit
    } else {
      unitText = ' - ' + offer.unit
    }
  }

  const itemBody = (
    <View style={styles.itemBodyWrapper}>
      <View style={styles.itemLeftWrapper}>
        <Image
          style={[Styles.common.itemPic, styles.itemPic]}
          source={itemPic}
        />
      </View>
      <View style={styles.itemRightWrapper}>
        <View style={styles.itemRightUpperWrapper}>
          <DGText style={styles.itemNameText}>
            {offer.name || ''}
            {unitText}
          </DGText>
        </View>
        <View style={styles.itemRightLowerWrapper}>
          <View>
            <DGText style={styles.itemPickupText}>
              {store.category === 'SHARER'
                ? Config.i18n('whatsappSharer')
                : Config.i18n('storePickup') +
                  ' ' +
                  storeWithMethods.displayOpeningTime()}
            </DGText>
            <DGText>
              {offer.count} {Config.i18n('itemsAvailable')}
            </DGText>
          </View>
          <Price offer={offer} store={store} />
        </View>
      </View>
    </View>
  )

  if (offer_state === 'U') {
    return (
      <TouchableOpacity
        style={[styles.itemWrapper, Styles.common.dropShadowShallow]}
        onPress={() => {
          Analytics.trackEvent('Item pressed', {
            Item: `${store.id} ${offer.name}`
          })
          //@ts-ignore
          props.navigation.navigate('OfferDetail', {
            type: 'BROWSE',
            store_id: offer.storeId,
            offers: [],
            product_id: offer.productId,
            sell_by_date: '',
            // pickupSchedule,
            refreshStoreOffers: () => refreshList(),
            navigateToCart: () => {}
          })
        }}>
        {itemBody}
      </TouchableOpacity>
    )
  } else {
    return (
      <View style={[styles.itemWrapper, Styles.common.dropShadowShallow]}>
        <View style={styles.itemDisabledWrapper}>
          <View style={[Styles.common.itemPic, styles.itemPicSoldoutWrapper]}>
            <DGText style={styles.itemPicSoldoutText}>
              {Config.i18n('overlaySoldOut')}
            </DGText>
          </View>
        </View>
        {itemBody}
      </View>
    )
  }
}
export default StoreListItem

const styles = StyleSheet.create({
  itemWrapper: {
    margin: 5,
    padding: 5,
    backgroundColor: Styles.colors.backgroundWhite
  },
  itemPicSoldoutWrapper: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'yellow',
  },
  itemPicSoldoutText: {
    // textAlign: 'center',
    // paddingLeft: 17,
    color: Styles.colors.textBlue
  },
  itemBodyWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start'
    // width: '100%',
    // padding: 5,
    // backgroundColor: 'pink',
  },
  itemLeftWrapper: {},
  itemPic: {},
  itemRightWrapper: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10
    // borderWidth: 1, borderColor: 'cyan',
  },
  itemRightUpperWrapper: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
    // borderWidth: 1, borderColor: 'blue',
  },
  itemNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  itemRightLowerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  itemPickupText: {
    fontSize: 12
  },
  itemDisabledWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 500,
    backgroundColor: Styles.colors.whiteOverlay,
    justifyContent: 'center',
    padding: 5
  }
})
