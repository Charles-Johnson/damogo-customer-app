import React from 'react'
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
  TextStyle
} from 'react-native'
import DGText from 'src/components/DGText'
import Config from 'src/config/Config'
import Analytics from 'appcenter-analytics'
import Favourites from 'src/components/Favourites'
import Styles from 'src/config/Styles'
import {Store} from 'src/apollo/generated'
import {offersNavigation} from './StoreOffers'

type Props = {
  store: Store | undefined
  navigation: offersNavigation
  getDirectionAndroid: any
  openGoogleMapIOS: any
  setVisibleDirectionAndroid: any
  getDirectionIOS: any
  phoneLinkHandler: any
}
const FlatListHeader = (props: Props) => {
  const {
    store,
    navigation,
    getDirectionAndroid,
    openGoogleMapIOS,
    setVisibleDirectionAndroid,
    getDirectionIOS,
    phoneLinkHandler
  } = props
  console.log('prop ', props)
  // Ratings
  let rating = 5 // For alpha, all reviews are 5 stars!
  // Stars. Convert number to nearest number of stars or half stars.
  const percentStars = Math.round((rating / 5) * 10) * 10 + '%' // Rounded to the nearest 10's %
  let descriptionWrapper: JSX.Element | null = null
  const store_id = (store && store.id) || ''
  // if (store && store.description) {
  //   descriptionWrapper = (
  //     <DGText style={styles.descriptionText}>{store.description}</DGText>
  //   )
  // }
  const isIndonesianStore = store && store.country.cca2 === 'ID'
  // Store pic or default pic.
  const storePic =
    store && store.images.background
      ? {uri: Config.apiUrl + store.images.background}
      : Config.images.logoGreyBlue

  const total_offers = (store && store.unsoldOffers.length) || 0

  const detectSNS = (link?: string) => {
    if (link) {
      if (link.includes('instagram')) {
        return <DGText style={styles.homepageBrand}>{'\uf16d'}</DGText>
      } else if (link.includes('facebook')) {
        return <DGText style={styles.homepageBrand}>{'\uf09a'}</DGText>
      }
    } else {
      return <DGText style={styles.homepageSolid}>{'\uf0c1'}</DGText>
    }
  }
  const linkingHandlerApps = (url?: string) => {
    Analytics.trackEvent('SNS clicked', {
      URL: url ? url : `No address. Store id: ${store_id}`
    })
    if (!url) {
      return
    }
    let appLink = url
    if (url.includes('instagram') || url.includes('facebook')) {
      if (url.includes('https://')) {
      } else {
        appLink = `https://${url}`
      }
    } else {
      if (url.includes('http://') || url.includes('https://')) {
      } else {
        appLink = `https://${appLink}`
      }
    }
    Linking.canOpenURL(appLink)
      .then(supported => {
        if (!supported) {
          Config.log(3, 'Not supported url: ', appLink)
        } else {
          Linking.openURL(appLink).catch(err => {
            Config.log(3, 'Catched openURL url: ', err)
          })
        }
      })
      .catch(error => {
        Analytics.trackEvent('ERROR', {'SNS clicked': JSON.stringify(error)})
        Config.log(3, 'Catched canopen error: ', error)
      })
  }

  return (
    <View style={styles.listHeader}>
      <View style={styles.upper}>
        <View style={styles.picWrapper}>
          <Image style={styles.pic} source={storePic} />
          <View style={styles.picOverlay}>
            <DGText style={styles.offerTotalNum}>{total_offers}</DGText>
            <DGText style={styles.offerTotalText}>
              {Config.i18n('storeOffers')}
            </DGText>
          </View>
        </View>
        <View style={styles.timesWrapper}>
          {/* <DGText style={styles.timesIcon}>{'\uf017'}</DGText>
                          <DGText style={styles.timesText}>{this.store.open_hours} | {this.store.open_days}</DGText> */}
        </View>
        <View style={styles.ratingAndFavsWrapper}>
          <View style={styles.ratingWrapper}>
            <DGText style={styles.ratingStars}>
              {'\uf005\uf005\uf005\uf005\uf005'}
            </DGText>
            <DGText
              numberOfLines={1}
              ellipsizeMode="clip"
              style={[
                styles.ratingStars,
                styles.filledStars,
                {width: percentStars}
              ]}>
              {'\uf005\uf005\uf005\uf005\uf005'}
            </DGText>
          </View>
          <View style={styles.favoritesWrapper}>
            {/* <Favourites
              style={styles.favorites}
              store={store}
              simpleWord={true}
            /> */}
          </View>
        </View>
      </View>
      <View style={[styles.mid, Styles.common.dropShadowShallow]}>
        <TouchableOpacity
          style={styles.directionBtn}
          onPress={() => {
            if (isIndonesianStore) {
              Platform.OS === 'android'
                ? getDirectionAndroid(2, store)
                : openGoogleMapIOS(store, 4)
            } else {
              Platform.OS === 'android'
                ? setVisibleDirectionAndroid(true)
                : getDirectionIOS(store)
            }
          }}>
          <DGText style={{fontFamily: Styles.fonts.awesomeSolid, fontSize: 20}}>
            {'\uf5eb'}
          </DGText>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.midLeft}
          onPress={() => {
            Analytics.trackEvent('Address clicked from Offers', {
              Store: (store && store.name.latin) || ''
            })

            Config.newLat = parseFloat(String(store && store.location.latitude))
            Config.newLon = parseFloat(
              String(store && store.location.longitude)
            )
            Config.newStoreId = (store && store.id) || -1
            navigation.navigate('DamogoNav', {screen: 'StoresMap'})
          }}>
          {/* <View style={styles.distanceWrapper}>
            <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
            <DGText>
              {store.distance.toFixed(1)}
              {Config.i18n('storeDistance')}
            </DGText>
          </View> */}
          {/* <DGText style={styles.postalAddressText}>
            {store.postal_address}
          </DGText> */}
        </TouchableOpacity>
        <View style={styles.midRight}>
          {/* <DGText style={styles.phoneNum}>{this.store.phone_num}</DGText> */}
          {/* {(() => {
            const {phone_num} = store
            return (
              phone_num && (
                <TouchableOpacity
                  style={{flex: 1, justifyContent: 'center'}}
                  onPress={() => phoneLinkHandler(phone_num, store)}>
                  <DGText style={styles.homepageSolid}>{'\uf095'}</DGText>
                </TouchableOpacity>
              )
            )
          })()} */}

          {/* <DGText style={styles.homepage}>{this.store.homepage}</DGText> */}

          {/* <TouchableOpacity
            style={{flex: 1, justifyContent: 'center'}}
            onPress={() => linkingHandlerApps(store.homepage)}>
            {detectSNS(store.homepage)}
          </TouchableOpacity> */}
        </View>
      </View>
      {descriptionWrapper}
    </View>
  )
}
export default FlatListHeader

const ratingStars: TextStyle = {
  fontFamily: Styles.fonts.awesomeSolid,
  minHeight: 20,
  width: '100%',
  color: Styles.colors.disabledGrey,
  fontSize: 20
}

const filledStars: TextStyle = {
  position: 'absolute',
  top: 0,
  color: Styles.colors.textBlue
}

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0
  },
  modalContent: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: '#00000070'
  },
  optionsContainer: {
    width: '80%',
    backgroundColor: Styles.colors.backgroundWhite,
    alignItems: 'center',
    borderRadius: 10
  },
  optionBtn: {
    height: 50,
    width: '100%',
    padding: 10,
    borderBottomColor: Styles.colors.separatorGrey,
    borderBottomWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  cancelBtn: {
    height: 50,
    width: '100%',
    padding: 10,
    alignItems: 'center',
    borderRadius: 10,
    justifyContent: 'center'
  },
  upper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    // paddingTop: 20,
    paddingBottom: 10
    // paddingHorizontal: 30,
    // backgroundColor: 'pink',
  },
  listHeader: {
    width: '100%'
  },
  picWrapper: {
    width: '100%',
    // borderRadius: 10,
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
    // backgroundColor: Styles.colors.backgroundWhite,
  },
  pic: {
    height: 200,
    width: '100%',
    // borderRadius: 10,
    backgroundColor: Styles.colors.lightGrey
  },
  picOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    backgroundColor: Styles.colors.lightBlue1,
    // backgroundColor: 'pink',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 10
    // borderWidth: 1, borderColor: 'red',
  },
  offerTotalNum: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 30,
    marginRight: 10
    // color: Styles.colors.textWhite,
  },
  offerTotalText: {
    fontSize: 18,
    color: Styles.colors.textWhite
  },

  timesWrapper: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5
    // backgroundColor: 'blue',
  },
  timesIcon: {
    fontFamily: Styles.fonts.awesomeRegular,
    marginRight: 5,
    paddingTop: 3
  },
  ratingAndFavsWrapper: {
    flexDirection: 'row'
  },
  ratingWrapper: {
    minWidth: 114
    // backgroundColor: 'green',
  },
  ratingStars,
  filledStars,
  favoritesWrapper: {
    // position: 'absolute',
    // top: 20,
    // right: 30,
    marginLeft: 30,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  },
  favorites: {
    flexDirection: 'row'
  },
  favoritesIcon: {
    fontSize: 22
  },
  mid: {
    flexDirection: 'row',
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.backgroundWhite,
    // backgroundColor: 'blue',
    marginBottom: 10
  },
  directionBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.lightGrey
  },
  midLeft: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.lightGrey,
    paddingHorizontal: 10
  },
  distanceWrapper: {
    flexDirection: 'row'
  },
  distanceIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    marginRight: 5
  },
  postalAddressText: {
    color: Styles.colors.disabledGrey,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center'
  },
  midRight: {
    flex: 2,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row'
  },
  homepageRegular: {
    lineHeight: 16,
    textAlign: 'center',
    fontFamily: Styles.fonts.awesomeRegular
  },
  homepageSolid: {
    lineHeight: 16,
    textAlign: 'center',
    fontFamily: Styles.fonts.awesomeSolid
  },
  homepageBrand: {
    lineHeight: 16,
    textAlign: 'center',
    fontFamily: Styles.fonts.awesomeBrands
  },
  descriptionText: {
    textAlign: 'center',
    marginVertical: 5,
    // fontSize: 14,
    paddingHorizontal: 20
  },
  lower: {
    flex: 1,
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 5
    // backgroundColor: 'cyan',
  },
  lowerHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  flatList: {
    // marginTop: 10,
    // paddingHorizontal: 5,
    width: '100%'
    // backgroundColor: 'yellow',
  },
  itemWrapper: {
    margin: 5,
    padding: 5,
    backgroundColor: Styles.colors.backgroundWhite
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
  itemPricesWrapper: {
    // flexDirection: 'row',
    // borderWidth: 1, borderColor: 'red',
  },
  itemPriceLeftWrapper: {
    // borderWidth: 1, borderColor: 'red',
  },
  itemPriceSale: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 20,
    // color: Styles.colors.textBlue,
    color: Styles.colors.pricesColor2
  },
  itemPriceRightWrapper: {
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceDiscount: {
    fontSize: 10
  },
  itemPriceOriginal: {
    textAlign: 'right',
    fontSize: 14,
    lineHeight: 14,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
    // textDecorationColor: 'red',
  },
  itemPickupText: {
    fontSize: 12
  },
  itemSellByDateText: {
    fontSize: 12
  },
  noOffersWrapper: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  }
})
