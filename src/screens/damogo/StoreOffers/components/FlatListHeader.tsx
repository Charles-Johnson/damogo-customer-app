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
import FavouritesGL from 'src/components/FavouritesGL'
import Styles from 'src/config/Styles'
import {StoreAllFieldsFragment} from 'src/apollo/generated'
import {offersNavigation} from './StoreOffers'
import StoreMethods from 'src/helpers/StoreMethods'
import {phoneLinkHandlerGL} from 'src/services/PhoneLink'

type Props = {
  store: StoreAllFieldsFragment
  navigation: offersNavigation
  getDirectionAndroid: (index: number) => void
  openGoogleMapIOS: (index: number) => void
  setVisibleDirectionAndroid: (bool: boolean) => void
  getDirectionIOS: () => void
}
const FlatListHeader = (props: Props) => {
  const {
    store,
    navigation,
    getDirectionAndroid,
    openGoogleMapIOS,
    setVisibleDirectionAndroid,
    getDirectionIOS
  } = props
  console.log('prop ', props)
  // Ratings
  let rating = 5 // For alpha, all reviews are 5 stars!
  // Stars. Convert number to nearest number of stars or half stars.
  const percentStars = Math.round((rating / 5) * 10) * 10 + '%' // Rounded to the nearest 10's %
  let descriptionWrapper: JSX.Element | null = null
  const store_id = (store && store.id) || ''
  if (store && store.description) {
    descriptionWrapper = (
      <DGText style={styles.descriptionText}>{store.description}</DGText>
    )
  }
  const isIndonesianStore = store && store.country.cca2 === 'ID'
  // Store pic or default pic.
  const storePic =
    store && store.images.background
      ? {uri: Config.apiUrl + store.images.background}
      : Config.images.logoGreyBlue

  const total_offers = (store && store.availableOffers.length) || 0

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
            <FavouritesGL
              style={styles.favorites}
              store={store}
              simpleWord={true}
            />
          </View>
        </View>
      </View>
      <View style={[styles.mid, Styles.common.dropShadowShallow]}>
        <TouchableOpacity
          style={styles.directionBtn}
          onPress={() => {
            if (isIndonesianStore) {
              Platform.OS === 'android'
                ? getDirectionAndroid(2)
                : openGoogleMapIOS(4)
            } else {
              Platform.OS === 'android'
                ? setVisibleDirectionAndroid(true)
                : getDirectionIOS()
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
          <View style={styles.distanceWrapper}>
            <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
            <DGText>
              {new StoreMethods(store).getDistance(1)}
              {Config.i18n('storeDistance')}
            </DGText>
          </View>
          <DGText style={styles.postalAddressText}>
            {store.postalAddress || ''}
          </DGText>
        </TouchableOpacity>
        <View style={styles.midRight}>
          {(() => {
            const {phoneNumber} = store
            return (
              phoneNumber && (
                <TouchableOpacity
                  style={{flex: 1, justifyContent: 'center'}}
                  onPress={() => phoneLinkHandlerGL(phoneNumber, store)}>
                  <DGText style={styles.homepageSolid}>{'\uf095'}</DGText>
                </TouchableOpacity>
              )
            )
          })()}
          <TouchableOpacity
            style={{flex: 1, justifyContent: 'center'}}
            onPress={() => linkingHandlerApps(store.websiteOrSnsUrl || '')}>
            {detectSNS(store.websiteOrSnsUrl || '')}
          </TouchableOpacity>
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
  upper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingBottom: 10
  },
  listHeader: {
    width: '100%'
  },
  picWrapper: {
    width: '100%',
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  pic: {
    height: 200,
    width: '100%',
    backgroundColor: Styles.colors.greyLight1
  },
  picOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    backgroundColor: Styles.colors.blueLight1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 10
  },
  offerTotalNum: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 30,
    marginRight: 10
  },
  offerTotalText: {
    fontSize: 18,
    color: Styles.colors.textWhiteCreamy
  },

  timesWrapper: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5
  },

  ratingAndFavsWrapper: {
    flexDirection: 'row'
  },
  ratingWrapper: {
    minWidth: 114
  },
  ratingStars,
  filledStars,
  favoritesWrapper: {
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
    backgroundColor: Styles.colors.bgCreamyWhite,
    marginBottom: 10
  },
  directionBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.greyLight1
  },
  midLeft: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.greyLight1,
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
    paddingHorizontal: 20
  }
})
