import React, {ReactElement} from 'react'
import Config from './Config'
import {View, TouchableOpacity, StyleSheet, Image} from 'react-native'
import DGText from './DGText'
import {Store} from '../models'
import Styles from './Styles'
import {Navigation} from '../StoreOffers'
import Analytics from 'appcenter-analytics'
//@ts-ignore
import DGFavorites from './DGFavorites'

type Props = {
  item: Store
  navigation: Navigation<{}>
}
const StoreItem = (props: Props) => {
  const {item} = props

  const renderPickUpText = (store: Store) =>
    store.offerInfo.offer_qty ? (
      <React.Fragment>
        <DGText style={styles.tileStoreHoursIcon}>{'\uf017'}</DGText>
        <DGText style={styles.tileStoreHoursText}>
          {store.displayOpeningTime(Config)}
        </DGText>
      </React.Fragment>
    ) : null

  const tilePic = item.image_path
    ? {uri: Config.apiUrl + item.image_path}
    : Config.images.noFoodPic

  let tileOverlay: ReactElement | null = null
  let picOverlay: ReactElement | null = null
  const offer = item.offerInfo.cheapestOffer
  if (!offer) {
    const totalText = Config.i18n('overlaySoldOut') // Assuming it is sold out.
    tileOverlay = <View style={styles.thisItemNoItemsOverlay} />

    picOverlay = (
      <View style={styles.thisPicNoItemsOverlay}>
        <DGText style={styles.itemPriceSale}>{totalText}</DGText>
      </View>
    )
  } else {
    picOverlay = (
      <View style={styles.tilePicPriceOverlay}>
        <View style={styles.itemDiscountRibbon}>
          <View style={styles.itemPriceRibbonMain}>
            <DGText style={styles.itemPriceDiscount}>
              {Math.round(offer.discount)}%
            </DGText>
          </View>
        </View>
        <View style={styles.itemPriceOriginalWrapper}>
          <DGText style={styles.itemPriceOriginal}>
            {Config.i18n('currencyFormat', [offer.original_price.toString()])}
          </DGText>
        </View>
        <View style={styles.itemPriceSaleWrapper}>
          <DGText style={styles.itemPriceSale}>
            {Config.i18n('currencyFormat', [offer.sale_price.toString()])}
          </DGText>
        </View>
      </View>
    )
  }

  return (
    <TouchableOpacity
      style={[Styles.common.dropShadowShallow, styles.tileOuterWrapper]}
      onPress={() => {
        props.navigation.navigate('StoreOffers', {
          store_id: item.store_id
        })
        Analytics.trackEvent('Store clicked', {
          'store name': item.store_name.toString(),
          orders: item.offerInfo.offer_qty.toString()
        })
      }}>
      <View style={styles.tileInnerWrapper}>
        <View style={styles.tileUpper}>
          <Image style={styles.tilePic} source={tilePic} />
          {picOverlay}
        </View>
        <View style={styles.tileLower}>
          <View style={styles.tileLowerTop}>
            <View>
              <DGText style={styles.tileStoreNameText}>
                {Config.i18nName(item.store_name)}
              </DGText>
            </View>
            <View style={styles.tileStoreHours}>{renderPickUpText(item)}</View>
          </View>
          <View style={styles.tileLowerBottom}>
            <View style={styles.tileLowerLeft}>
              <View style={styles.tileStoreLeftWrapper}>
                <View style={styles.tileFavoritesWrapper}>
                  <DGFavorites
                    style={styles.tileFavorites}
                    iconStyle={styles.tileFavoritesIcon}
                    store={item}
                  />
                </View>
              </View>
            </View>
            <View style={styles.tileLowerRight}>
              <View style={styles.tileNumbersWrapper}>
                <DGText style={styles.tileNumbersText}>
                  {item.offerInfo.offer_qty}
                </DGText>
                <DGText style={styles.tileCaptionText}>
                  {Config.i18n('storeOffers')}
                </DGText>
              </View>
              <View style={styles.tileNumbersWrapper}>
                <DGText style={styles.tileNumbersText}>
                  {item.distance > 99 ? '99+' : item.distance.toFixed(1)}
                </DGText>
                <DGText style={styles.tileCaptionText}>
                  {Config.i18n('storeDistance')}
                </DGText>
              </View>
            </View>
          </View>
        </View>
      </View>
      {tileOverlay}
    </TouchableOpacity>
  )
}
export default StoreItem

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'rgb(240, 255, 255)'
  },
  searchHeader: {
    flex: 1,
    fontSize: 12
  },
  searchText: {
    flex: 1,
    fontSize: 12
  },
  mainBody: {
    padding: 3,
    paddingBottom: 0
  },
  flatList: {
    width: '100%'
  },
  tileOuterWrapper: {
    flex: 1 / 2, // To fix the last row, if there are not enough components to fill the row.
    borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.
    elevation: 5,
    margin: 5
  },
  tileInnerWrapper: {
    flex: 1,
    padding: 5,
    backgroundColor: Styles.colors.backgroundWhite
  },
  tileUpper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  tilePic: {
    height: 100,
    width: '100%'
  },
  thisItemNoItemsOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: Styles.colors.whiteOverlay, // Overlay now is on the whole tile, not just the pic.
    justifyContent: 'center',
    alignItems: 'center'
  },
  thisPicNoItemsOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  thisPicNoItemsText: {
    marginTop: 50,
    color: Styles.colors.textWhite
  },
  tilePicPriceOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  },
  itemDiscountRibbon: {
    position: 'absolute',
    top: 0,
    left: 10,
    width: 26,
    height: 60,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  itemPriceRibbonMain: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 25,
    width: '100%',
    backgroundColor: Styles.colors.backgroundBlue
  },
  itemPriceRibbonBottom: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: 13,
    borderRightColor: Styles.colors.backgroundBlue,
    borderLeftWidth: 13,
    borderLeftColor: Styles.colors.backgroundBlue,
    borderBottomWidth: 13,
    borderBottomColor: 'transparent'
  },
  itemPriceDiscount: {
    textAlign: 'center',
    fontSize: 11,
    color: Styles.colors.textWhite
  },
  itemPriceSaleWrapper: {
    position: 'absolute',
    bottom: 5,
    right: 10,
    backgroundColor: Styles.colors.backgroundBlue,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 7,
    borderRadius: 20
  },
  noOffersOverlayWrapper: {
    position: 'absolute',
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 20
  },
  itemPriceSale: {
    fontSize: 20,
    color: Styles.colors.textWhite
  },
  itemPriceOriginalWrapper: {
    position: 'absolute',
    bottom: 27,
    right: 7,
    backgroundColor: Styles.colors.backgroundWhite,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    borderRadius: 20
  },
  itemPriceOriginal: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: Styles.colors.textBlue
  },
  tileStoreNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  tileLower: {
    paddingTop: 5
  },
  tileLowerTop: {},
  tileLowerBottom: {
    flexDirection: 'row'
  },
  tileLowerLeft: {
    width: 60,
    marginRight: 5
  },
  tileStoreLeftWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  tileStoreHoursIcon: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: 12,
    marginRight: 5
  },
  tileStoreRatingWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  tileStoreRatingIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.lightBlue2,
    fontSize: 14
  },
  tileStoreRatingText: {
    color: Styles.colors.lightBlue2,
    fontSize: 12
  },
  tileStoreHours: {
    flexDirection: 'row'
  },
  tileStoreHoursText: {
    fontSize: 12
  },
  tileFavoritesWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  tileFavorites: {},
  tileFavoritesIcon: {
    fontSize: 16
  },
  tileLowerRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  tileNumbersWrapper: {
    marginLeft: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  tileNumbersText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 18
  },
  tileCaptionText: {
    fontSize: 10
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  }
})
