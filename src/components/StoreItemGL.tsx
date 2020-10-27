import React, {ReactNode} from 'react'
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions
} from 'react-native'
import DGText from './DGText'
import Analytics from 'appcenter-analytics'
import Restaurant from '../../assets/svgs/restaurant.svg'
import Clock from '../../assets/svgs/clock.svg'
import MapIcon from '../../assets/svgs/map-icon.svg'
import Favourites from './FavouritesGL'
import LinearGradient from 'react-native-linear-gradient'
import {scaledSize} from '../damogo-ui/sizeUtils'
import ShareIcon from '../../assets/svgs/share-icon.svg'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import Styles from 'src/config/Styles'
import StoreMethods from 'src/helpers/StoreMethods'
import Config from 'src/config/Config'
import {StoreMainFieldsFragment} from 'src/apollo/generated'

export type TabNavRoute =
  | 'AllStoresList'
  | 'StoresMap'
  | 'AllFavorites'
  | 'AllReceipts'

type Props<T extends TabNavRoute> = {
  item: StoreMainFieldsFragment
  leftIcon?: ReactNode
  onLongPress?: () => void
  rightIcon?: ReactNode
  favorites?: boolean
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<DamogoTabNavParamList, T>,
    StackNavigationProp<MainStackParamList>
  >
}
const StoreItem = <T extends TabNavRoute>(props: Props<T>) => {
  const {item, leftIcon, rightIcon, onLongPress, favorites} = props
  const storeWithMethods = new StoreMethods(item)

  const tilePic = item.images.background
    ? {uri: Config.apiUrl + item.images.background}
    : Config.images.noFoodPic
  const logoPic = item.images.logo
    ? {uri: Config.apiUrl + item.images.logo}
    : Config.images.logoGreyBlue

  const offer =
    item.availableOfferStats && item.availableOfferStats.cheapestPrice

  const renderPickUpText = (store: StoreMainFieldsFragment) =>
    store.availableOfferStats && store.availableOfferStats.count ? (
      <>
        <Clock
          style={styles.tileStoreHoursIcon}
          height={scaledSize(14, {maxDiff: 1})}
        />
        <DGText style={styles.tileStoreHoursText}>
          {storeWithMethods.displayOpeningTime()}
        </DGText>
      </>
    ) : null

  const renderOverlay = () => {
    if (!offer) {
      const totalText = Config.i18n('overlaySoldOut') // Assuming it is sold out.
      return (
        <View style={styles.thisPicNoItemsOverlay}>
          <DGText style={styles.itemPriceSale}>{totalText}</DGText>
        </View>
      )
    } else {
      return (
        <View style={styles.tilePicPriceOverlay}>
          {!props.hasOwnProperty('leftIcon') ? (
            <View style={styles.itemDiscountRibbon}>
              <View style={styles.itemPriceRibbonMain}>
                {/* <DGText style={styles.itemPriceDiscount}>
                  {Math.round(offer.discount)}%
                </DGText> */}
              </View>
            </View>
          ) : null}
          <LinearGradient
            colors={['#FFFFFF00', '#000']}
            style={styles.gradiend}
          />
          <View style={styles.distanceWrapper}>
            {item.neighborhoodIds ? (
              <>
                <MapIcon width={12} height={12} style={styles.mapIcon} />
                <View style={{flexDirection: 'column'}}>
                  {item.neighborhoodIds.map((idNum: Number) => {
                    return (
                      <DGText
                        key={String(idNum) + item.id}
                        style={styles.locationName}
                        numberOfLines={1}>
                        {(Config.neighborhoodById &&
                          Config.neighborhoodById[parseInt(String(idNum))][
                            Config.lang === 'ko' ? 'name_ko' : 'name_en'
                          ]) ||
                          (Config.neighborhoodById &&
                            Config.neighborhoodById[parseInt(String(idNum))]
                              .name_en)}
                      </DGText>
                    )
                  })}
                </View>
              </>
            ) : null}
            <DGText style={styles.tileNumbersText}>
              {storeWithMethods.getDistance() > 99
                ? '99+'
                : storeWithMethods.getDistance(1)}
              {' ' + Config.i18n('storeDistance')}
            </DGText>
          </View>
          {item.category === 'SHARER' ? (
            <View style={[styles.itemPriceWrapper, {flexDirection: 'column'}]}>
              <ShareIcon style={styles.shareIcon} />
              <DGText style={{color: Styles.colors.textWhiteCreamy}}>
                {Config.i18n('free')}
              </DGText>
            </View>
          ) : (
            <View style={styles.itemPriceWrapper}>
              <DGText style={styles.itemPriceSale}>
                {storeWithMethods.displayPrice(offer.sale)}
              </DGText>
              <DGText style={styles.itemPriceOriginal}>
                {storeWithMethods.displayPrice(offer.original)}
              </DGText>
            </View>
          )}
        </View>
      )
    }
  }

  const onPress = () => {
    props.navigation.navigate('StoreOffers', {
      store_id: item.id
    })
    Analytics.trackEvent('Store clicked', {
      'store name': item.name.latin || '',
      orders: String(
        (item.availableOfferStats && item.availableOfferStats.count) || 0
      )
    })
  }

  return (
    <TouchableOpacity
      style={[Styles.common.dropShadowShallow, styles.tileOuterWrapper]}
      onPress={onPress}
      onLongPress={onLongPress}>
      <View style={styles.tileInnerWrapper}>
        <View style={styles.imageSection}>
          <Image style={styles.tilePic} source={tilePic} />
          {favorites ? null : renderOverlay()}
          <Image style={styles.magnifyingIcon} source={logoPic} />
        </View>
        <View style={styles.detailsFooter}>
          <View style={styles.upperRow}>
            <DGText style={styles.tileStoreNameText}>
              {Config.lang === 'ko'
                ? item.name.korean || ''
                : item.name.latin || ''}
            </DGText>
          </View>
          <View style={styles.lowerRow}>
            {favorites ? null : (
              <>
                <Restaurant
                  style={styles.offerQuantityIcon}
                  height={scaledSize(13, {maxDiff: 1})}
                />
                <DGText style={styles.tileCaptionText}>
                  {String(
                    (item.availableOfferStats &&
                      item.availableOfferStats.count) ||
                      0
                  )}{' '}
                  {Config.i18n('storeOffers')}
                </DGText>
                <View style={styles.tileStoreHours}>
                  {renderPickUpText(item)}
                </View>
              </>
            )}
          </View>
        </View>
      </View>
      {leftIcon ? leftIcon : null}
      {props.hasOwnProperty('rightIcon') ? (
        <View style={styles.tileFavoritesWrapper}>{rightIcon}</View>
      ) : (
        <Favourites style={styles.tileFavoritesWrapper} store={item} />
      )}
    </TouchableOpacity>
  )
}
export default StoreItem

const {width} = Dimensions.get('window')

const styles = StyleSheet.create({
  tileOuterWrapper: {
    flex: 1 / 2, // To fix the last row, if there are not enough components to fill the row.
    borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.
    elevation: 5,
    margin: 10
  },
  tileInnerWrapper: {
    flex: 1,
    backgroundColor: Styles.colors.bgCreamyWhite
  },
  imageSection: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  tilePic: {
    height: 175,
    width: '100%'
  },
  magnifyingIcon: {
    height: 50,
    width: 50,
    borderRadius: 25,
    position: 'absolute',
    bottom: '-10%',
    borderWidth: 2,
    borderColor: '#FFF'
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
    alignItems: 'center',
    backgroundColor: '#FFFFFF90'
  },
  thisPicNoItemsText: {
    marginTop: 50,
    color: Styles.colors.textWhiteCreamy
  },
  tilePicPriceOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  },
  gradiend: {
    // backgroundColor: '#000',
    opacity: 0.7,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    position: 'absolute'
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
    width: '100%'
  },
  itemPriceRibbonBottom: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: 13,
    borderRightColor: Styles.colors.blueMedMain,
    borderLeftWidth: 13,
    borderLeftColor: Styles.colors.blueMedMain,
    borderBottomWidth: 13,
    borderBottomColor: 'transparent'
  },
  itemPriceWrapper: {
    position: 'absolute',
    bottom: '10%',
    right: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  noOffersOverlayWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 20
  },
  itemPriceSale: {
    fontSize: scaledSize(20, {minSize: 13}),
    color: Styles.colors.textWhiteCreamy,
    paddingHorizontal: 5
  },

  itemPriceOriginal: {
    fontSize: scaledSize(20, {maxDiff: 2}),
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: Styles.colors.greyMed2
  },
  tileStoreNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(14, {minSize: 12, maxSize: 15}),
    marginTop: 5,
    textAlign: 'center'
  },
  detailsFooter: {
    paddingTop: 10
  },
  upperRow: {},
  lowerRow: {
    flexDirection: 'row',
    marginTop: 5,
    alignItems: 'center',
    marginBottom: 8,
    justifyContent: 'center'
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
    marginRight: 2,
    marginLeft: 10
  },
  tileStoreRatingWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  tileStoreRatingIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.blueLight2,
    fontSize: scaledSize(14, {maxDiff: 2})
  },
  tileStoreRatingText: {
    color: Styles.colors.blueLight2,
    fontSize: scaledSize(12, {maxDiff: 2})
  },
  tileStoreHours: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  tileStoreHoursText: {
    fontSize: scaledSize(12, {maxDiff: 1})
  },
  tileFavoritesWrapper: {
    position: 'absolute',
    top: 10,
    right: 20
  },
  tileFavorites: {},
  tileFavoritesIcon: {
    fontSize: scaledSize(16, {maxDiff: 2})
  },
  tileLowerRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  tileNumbersWrapper: {
    marginLeft: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  offerQuantityIcon: {
    marginRight: 2
  },
  distanceWrapper: {
    position: 'absolute',
    bottom: '10%',
    alignItems: 'center',
    left: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    width: '30%'
  },
  mapIcon: {
    transform: [{translateX: -3}, {translateY: -1}]
  },
  locationName: {
    fontSize: scaledSize(12, {maxDiff: 2}),
    fontWeight: 'bold',
    color: '#FFF',
    marginRight: 3
    // backgroundColor: 'red'
  },
  tileNumbersText: {
    fontSize: scaledSize(12, {maxDiff: 2}),
    fontWeight: 'bold',
    color: Styles.colors.greyMed2
  },
  tileCaptionText: {
    fontSize: scaledSize(13, {maxDiff: 2}),
    fontWeight: 'bold',
    color: Styles.colors.textGrey
  },
  storeDistance: {
    fontSize: scaledSize(11, {minSize: 10, maxSize: 13}),
    fontWeight: 'bold',
    color: Styles.colors.greyMed2
  },
  shareIcon: {
    width: width / 4,
    height: width / 7
  }
})
