import React, {useState} from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Linking,
  Modal,
  TouchableWithoutFeedback,
  TextStyle,
  ActionSheetIOS
} from 'react-native'
import Analytics from 'appcenter-analytics'
import DGToastMessage from 'src/components/DGToastMessage'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import Header from 'src/components/Header'
import DGText from 'src/components/DGText'

import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import StoreDetails from './StoreDetails'
import StoreMethods from 'src/helpers/StoreMethods'
import {StoreAllFieldsFragment} from 'src/apollo/generated'
import {RefreshCallback} from '../StoreOffersScreen'
import {scaledSize} from 'src/damogo-ui/sizeUtils'

export type offersNavigation = StackNavigationProp<
  MainStackParamList,
  'StoreOffers'
>
type Props = {
  navigation: offersNavigation
  route: RouteProp<MainStackParamList, 'StoreOffers'>
  refreshToggle: boolean
  store: StoreAllFieldsFragment
  refreshList: (callback?: RefreshCallback) => void
}

const StoreOffers = (props: Props) => {
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [directionAndroidModal, setDirectionAndroidModal] = useState(false)
  const {store, refreshList} = props

  let timeOut: number | undefined

  const androidList: Array<string> = [
    Config.i18n('alertCancel'),
    Config.i18n('actionSheetKakaoMap'),
    Config.i18n('actionSheetNaverMap'),
    Config.i18n('actionSheetGoogleMap')
  ]
  const iosMapsList: Array<string> = [
    Config.i18n('alertCancel'),
    Config.i18n('actionSheetKakaoMap'),
    Config.i18n('actionSheetNaverMap'),
    Config.i18n('actionSheetTMap'),
    Config.i18n('actionSheetGoogleMap')
  ]
  const androidListCancel: string = androidList.shift()!
  const storeWithMethods = new StoreMethods(store)

  const toast2Seconds = (message = Config.i18n('alertErrorEmail')) => {
    if (timeOut) {
      clearTimeout(timeOut)
      setToastMessage('')
      setToastVisible(false)
    }
    setToastMessage(message)
    setToastVisible(true)
    timeOut = window.setTimeout(() => {
      setToastVisible(false)
      setToastMessage('')
    }, 2500)
  }
  const getEncodeName = () => {
    return encodeURIComponent(storeWithMethods.displayName())
  }

  const getDirectionAndroid = (index: number) => {
    const {
      location: {latitude: lat, longitude: lon}
    } = store
    let encodedName = getEncodeName()
    setVisibleDirectionAndroid(false)
    Analytics.trackEvent('Get direction Android', {
      type: androidList[index]
    })
    if (index === 0) {
      Linking.openURL(`kakaomap://look?p=${lat},${lon}`).catch(_e =>
        toast2Seconds(Config.i18n('toastMessageInstall', [androidList[index]]))
      )
    } else if (index === 1) {
      Linking.openURL(
        `nmap://place?lat=${lat}&lng=${lon}&name=${encodedName}`
      ).catch(_e =>
        toast2Seconds(Config.i18n('toastMessageInstall', [androidList[index]]))
      )
    } else if (index === 2) {
      Linking.openURL(
        `https://maps.google.com/?q=loc:${lat},+${lon}+(${encodedName}))`
      ).catch(_e =>
        toast2Seconds(Config.i18n('toastMessageInstall', [androidList[index]]))
      )
    }
  }

  const getDirectionIOS = () => {
    const {
      location: {latitude: lat, longitude: lon}
    } = store

    const encodedName = getEncodeName()
    ActionSheetIOS.showActionSheetWithOptions(
      {
        options: iosMapsList,
        // destructiveButtonIndex: 1,
        cancelButtonIndex: 0
      },
      buttonIndex => {
        Analytics.trackEvent('Get direction iOS', {
          type: iosMapsList[buttonIndex]
        })
        if (buttonIndex === 1) {
          Linking.openURL(`kakaomap://look?p=${lat},${lon}`).catch(_e =>
            toast2Seconds(
              Config.i18n('toastMessageInstall', [iosMapsList[buttonIndex]])
            )
          )
        } else if (buttonIndex === 2) {
          Linking.openURL(
            `nmap://place?lat=${lat}&lng=${lon}&name=${encodedName}`
          ).catch(_e =>
            toast2Seconds(
              Config.i18n('toastMessageInstall', [iosMapsList[buttonIndex]])
            )
          )
        } else if (buttonIndex === 3) {
          Linking.openURL(
            `tmap://?rGoName=${encodedName}&rGoX=${lon}&rGoY=${lat}`
          ).catch(_e =>
            toast2Seconds(
              Config.i18n('toastMessageInstall', [iosMapsList[buttonIndex]])
            )
          )
        } else if (buttonIndex === 4) {
          openGoogleMapIOS(4)
        }
      }
    )
  }

  const openGoogleMapIOS = (btnIndex: number) => {
    const {
      location: {latitude: lat, longitude: lon}
    } = store

    Linking.openURL(
      `https://maps.google.com/?q=loc:${lat},+${lon}+(${getEncodeName()}))&api=1`
    ).catch(_e =>
      toast2Seconds(Config.i18n('toastMessageInstall', [iosMapsList[btnIndex]]))
    )
  }

  const setVisibleDirectionAndroid = (val: boolean) => {
    setDirectionAndroidModal(val)
  }

  const navigateToCart = () => {
    props.navigation.navigate('StoreCartScreen', {
      store: props.store,
      refreshStoreOffers: (callback?: RefreshCallback) => refreshList(callback)
    })
  }
  function getCartCount() {
    const cartObject = Config.getCartObject()
    const storeCart = cartObject[store.id || 0] || {}

    const storeCartProducts =
      (Array.isArray(store.availableOffers) &&
        store.availableOffers.filter(
          offer => storeCart && storeCart[offer.productId] > 0
        )) ||
      []

    const count = storeCartProducts.reduce(
      (acc, item) => acc + storeCart[item.productId],
      0
    )
    return count
  }
  Config.log(3, 'StoreOffers: render.')
  return (
    <View style={Styles.common.mainContainer}>
      {toastVisible ? <DGToastMessage message={toastMessage} /> : null}
      <Header
        left="back"
        right={{
          icon: '\uf07a',
          onPress: navigateToCart,
          showBadge: true,
          getCartCount: getCartCount
        }}
        title={storeWithMethods.displayName()}
        navigation={props.navigation}
      />
      {store.country.cca2 !== 'ID' && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={directionAndroidModal}>
          <TouchableOpacity
            activeOpacity={1}
            onPressOut={() => {
              setVisibleDirectionAndroid(false)
            }}
            style={styles.modalContent}>
            <TouchableWithoutFeedback>
              <View style={styles.optionsContainer}>
                {androidList.map((item, index) => {
                  return (
                    <TouchableOpacity
                      style={styles.optionBtn}
                      onPress={() => {
                        getDirectionAndroid(index)
                      }}
                      key={index}>
                      <DGText style={{color: Styles.colors.textBlue}}>
                        {item}
                      </DGText>
                    </TouchableOpacity>
                  )
                })}
                {
                  <TouchableOpacity
                    style={styles.cancelBtn}
                    onPress={() => {
                      setVisibleDirectionAndroid(false)
                    }}>
                    <DGText style={{color: 'red'}}>{androidListCancel}</DGText>
                  </TouchableOpacity>
                }
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </Modal>
      )}
      <StoreDetails
        getCartCount={getCartCount}
        navigateToCart={navigateToCart}
        store={store}
        refreshList={refreshList}
        refreshToggle={props.refreshToggle}
        navigation={props.navigation}
        refreshing={false}
        getDirectionAndroid={getDirectionAndroid}
        getDirectionIOS={getDirectionIOS}
        openGoogleMapIOS={openGoogleMapIOS}
        setVisibleDirectionAndroid={setVisibleDirectionAndroid}
      />
    </View>
  )
}
export default StoreOffers

const ratingStars: TextStyle = {
  fontFamily: Styles.fonts.awesomeSolid,
  minHeight: 20,
  width: '100%',
  color: Styles.colors.disabledGrey,
  fontSize: scaledSize(20)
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
    backgroundColor: Styles.colors.bgCreamyWhite,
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
    // backgroundColor: Styles.colors.bgCreamyWhite,
  },
  pic: {
    height: 200,
    width: '100%',
    // borderRadius: 10,
    backgroundColor: Styles.colors.greyLight1
  },
  picOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    backgroundColor: Styles.colors.blueLight1,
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
    fontSize: scaledSize(30),
    marginRight: 10
    // color: Styles.colors.textWhiteCreamy,
  },
  offerTotalText: {
    fontSize: scaledSize(18),
    color: Styles.colors.textWhiteCreamy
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
    fontSize: scaledSize(22)
  },
  mid: {
    flexDirection: 'row',
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.bgCreamyWhite,
    // backgroundColor: 'blue',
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
    fontSize: scaledSize(12),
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
    backgroundColor: Styles.colors.bgCreamyWhite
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
    fontSize: scaledSize(16)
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
    fontSize: scaledSize(20),
    // color: Styles.colors.textBlue,
    color: Styles.colors.pricesColor
  },
  itemPriceRightWrapper: {
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceDiscount: {
    fontSize: scaledSize(10)
  },
  itemPriceOriginal: {
    textAlign: 'right',
    fontSize: scaledSize(14),
    lineHeight: 14,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
    // textDecorationColor: 'red',
  },
  itemPickupText: {
    fontSize: scaledSize(12)
  },
  itemSellByDateText: {
    fontSize: scaledSize(12)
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
