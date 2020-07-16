import React from 'react'
import {
  ListRenderItemInfo,
  View,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native'
import {Offer} from 'src/damogo-models'
import {WeeklySchedule, displayScheduledTime} from 'src/damogo-models/Store'
import {StoreSummary} from 'src/damogo-models/StoreSummary'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import Analytics from 'appcenter-analytics'
import Price from './Price'
import {UnitOptions} from 'src/config/Lang'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'

type Props = {
  inItem: ListRenderItemInfo<Offer>
  pickupSchedule: WeeklySchedule
  store: StoreSummary
  offers: Offer[]
  refreshList: () => void
  navigation: StackNavigationProp<MainStackParamList, 'OfferDetail'>
  store_id: number
}
const StoreListItem = (props: Props) => {
  const {inItem, pickupSchedule, store, refreshList, store_id, offers} = props
  const thisItem = inItem.item
  Config.log(5, 'StoreOffers: renderListItem: thisItem:', thisItem)

  const itemPic = thisItem.image_path
    ? {uri: Config.apiUrl + thisItem.image_path}
    : Config.images.logoGreyBlue

  let unitText = ''
  if (thisItem.unit) {
    const localizedUnit = Config.i18nUnitOptions()[thisItem.unit as UnitOptions]
    if (localizedUnit) {
      unitText = ' - ' + localizedUnit
    } else {
      unitText = ' - ' + thisItem.unit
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
            {thisItem.product_name}
            {unitText}
          </DGText>
        </View>
        <View style={styles.itemRightLowerWrapper}>
          <View>
            <DGText style={styles.itemPickupText}>
              {store.store_type === 'SHAR'
                ? Config.i18n('whatsappSharer')
                : Config.i18n('storePickup') +
                  ' ' +
                  displayScheduledTime(
                    pickupSchedule,
                    Config,
                    store.last_order_time
                  )}
            </DGText>
            <DGText>
              {thisItem.offer_qty} {Config.i18n('itemsAvailable')}
            </DGText>
          </View>
          <Price offer={thisItem} store={store} />
        </View>
      </View>
    </View>
  )

  if (thisItem.offer_state === 'U') {
    return (
      <TouchableOpacity
        style={[styles.itemWrapper, Styles.common.dropShadowShallow]}
        onPress={() => {
          Analytics.trackEvent('Item pressed', {
            Item: `${store_id} ${thisItem.product_name}`
          })
          props.navigation.navigate('OfferDetail', {
            type: 'BROWSE',
            store_id: store_id,
            offers: offers,
            navigateToCart: () => {},
            product_id: thisItem.product_id,
            sell_by_date: thisItem.sell_by_date,
            refreshStoreOffers: () => refreshList(),
            pickupSchedule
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
