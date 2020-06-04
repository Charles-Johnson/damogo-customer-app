import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  Image,
  Linking,
  Platform,
  Modal,
  TouchableWithoutFeedback,
  ListRenderItemInfo,
  ActionSheetIOS,
  TextStyle
} from 'react-native'
import Analytics from 'appcenter-analytics'
import DGToastMessage from 'src/components/DGToastMessage'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import DGText from 'src/components/DGText'

import {Offer, StoreOffersType} from 'src/damogo-models'

import Favourites from 'src/components/Favourites'
import {UnitOptions} from 'src/config/Lang'
import Store, {
  displayScheduledTime,
  WeeklySchedule
} from 'src/damogo-models/Store'
import {StoreSummary} from 'src/damogo-models/StoreSummary'
import {phoneLinkHandler} from 'src/services/PhoneLink'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import Price from './Price'
import StoreListItem from './StoreListItem'

export type Listener = {remove: () => void}

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'StoreOffers'>
  route: RouteProp<MainStackParamList, 'StoreOffers'>
}

type State = {
  refreshing: boolean
  refreshToggle: boolean
  refreshToggleFavs: boolean
  toastVisible: boolean
  toastMessage: string
  directionAndroidModal: boolean
}

export default (props: Props) => <StoreOffers {...props} />

class StoreOffers extends React.Component<Props, State> {
  state = {
    refreshing: false,
    refreshToggle: false,
    refreshToggleFavs: false, // Using separate one, because refreshToggle is also tied to the Flatlist.
    toastVisible: false,
    toastMessage: '',
    directionAndroidModal: false
  }

  store_id = this.props.route.params.store_id

  storeAndOffers?: StoreOffersType
  total_offers = 0
  offers: Offer[] = []
  timeOut?: number | undefined
  androidList: Array<string> = [
    Config.i18n('actionSheetCancel'),
    Config.i18n('actionSheetKakaoMap'),
    Config.i18n('actionSheetNaverMap'),
    Config.i18n('actionSheetGoogleMap')
  ]
  iosMapsList: Array<string> = [
    Config.i18n('actionSheetCancel'),
    Config.i18n('actionSheetKakaoMap'),
    Config.i18n('actionSheetNaverMap'),
    Config.i18n('actionSheetTMap'),
    Config.i18n('actionSheetGoogleMap')
  ]
  androidListCancel: string = this.androidList.shift()!

  detectSNS(link?: string) {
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
  linkingHandlerApps(url?: string) {
    Analytics.trackEvent('SNS clicked', {
      URL: url ? url : `No address. Store id: ${this.store_id}`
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

  toast2Seconds = (message = Config.i18n('alertErrorEmail')) => {
    if (this.timeOut) {
      clearTimeout(this.timeOut)
      this.setState({toastMessage: '', toastVisible: false})
    }
    this.setState({toastMessage: message, toastVisible: true})
    this.timeOut = setTimeout(() => {
      this.setState({toastVisible: false, toastMessage: ''})
    }, 2500)
  }
  getDirectionAndroid = (index: number, store: Store) => {
    const {store_name, lat, lon} = store
    let encodedName = encodeURIComponent(Config.i18nName(store_name))
    this.setVisibleDirectionAndroid(false)
    Analytics.trackEvent('Get direction Android', {
      type: this.androidList[index]
    })
    if (index === 0) {
      Linking.openURL(`kakaomap://look?p=${lat},${lon}`).catch(_e =>
        this.toast2Seconds(
          Config.i18n('toastMessageInstall', [this.androidList[index]])
        )
      )
    } else if (index === 1) {
      Linking.openURL(
        `nmap://place?lat=${lat}&lng=${lon}&name=${encodedName}`
      ).catch(_e =>
        this.toast2Seconds(
          Config.i18n('toastMessageInstall', [this.androidList[index]])
        )
      )
    } else if (index === 2) {
      Linking.openURL(
        `https://maps.google.com/?q=loc:${lat},+${lon}+(${encodedName}))`
      ).catch(_e =>
        this.toast2Seconds(
          Config.i18n('toastMessageInstall', [this.androidList[index]])
        )
      )
    }
  }
  openGoogleMapIOS = (store: Store, btnIndex: number) => {
    Linking.openURL(
      `https://maps.google.com/?q=loc:${store.lat},+${
        store.lon
      }+(${this.getEncodeName(store)}))&api=1`
    ).catch(_e =>
      this.toast2Seconds(
        Config.i18n('toastMessageInstall', [this.iosMapsList[btnIndex]])
      )
    )
  }
  getEncodeName = (store: Store) =>
    encodeURIComponent(Config.i18nName(store.store_name))

  getDirectionIOS = (store: Store) => {
    const encodedName = this.getEncodeName(store)
    ActionSheetIOS.showActionSheetWithOptions(
      {
        options: this.iosMapsList,
        // destructiveButtonIndex: 1,
        cancelButtonIndex: 0
      },
      buttonIndex => {
        Analytics.trackEvent('Get direction iOS', {
          type: this.iosMapsList[buttonIndex]
        })
        if (buttonIndex === 1) {
          Linking.openURL(`kakaomap://look?p=${store.lat},${store.lon}`).catch(
            _e =>
              this.toast2Seconds(
                Config.i18n('toastMessageInstall', [
                  this.iosMapsList[buttonIndex]
                ])
              )
          )
        } else if (buttonIndex === 2) {
          Linking.openURL(
            `nmap://place?lat=${store.lat}&lng=${store.lon}&name=${encodedName}`
          ).catch(_e =>
            this.toast2Seconds(
              Config.i18n('toastMessageInstall', [
                this.iosMapsList[buttonIndex]
              ])
            )
          )
        } else if (buttonIndex === 3) {
          Linking.openURL(
            `tmap://?rGoName=${encodedName}&rGoX=${store.lon}&rGoY=${store.lat}`
          ).catch(_e =>
            this.toast2Seconds(
              Config.i18n('toastMessageInstall', [
                this.iosMapsList[buttonIndex]
              ])
            )
          )
        } else if (buttonIndex === 4) {
          this.openGoogleMapIOS(store, 4)
        }
      }
    )
  }
  setVisibleDirectionAndroid(val: boolean) {
    this.setState({directionAndroidModal: val})
  }

  render() {
    Config.log(3, 'StoreOffers: render.')
    if (this.storeAndOffers) {
      const {store} = this.storeAndOffers
      return (
        <View style={Styles.common.mainContainer}>
          {this.state.toastVisible ? (
            <DGToastMessage message={this.state.toastMessage} />
          ) : null}
          <Header
            left="back"
            title={Config.i18nName(store.store_name)}
            navigation={this.props.navigation}
          />
          {store.cca2 !== 'ID' && (
            <Modal
              animationType="fade"
              transparent={true}
              visible={this.state.directionAndroidModal}>
              <TouchableOpacity
                activeOpacity={1}
                onPressOut={() => {
                  this.setVisibleDirectionAndroid(false)
                }}
                style={styles.modalContent}>
                <TouchableWithoutFeedback>
                  <View style={styles.optionsContainer}>
                    {this.androidList.map((item, index) => {
                      return (
                        <TouchableOpacity
                          style={styles.optionBtn}
                          onPress={() => {
                            this.getDirectionAndroid(index, store)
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
                          this.setVisibleDirectionAndroid(false)
                        }}>
                        <DGText style={{color: 'red'}}>
                          {this.androidListCancel}
                        </DGText>
                      </TouchableOpacity>
                    }
                  </View>
                </TouchableWithoutFeedback>
              </TouchableOpacity>
            </Modal>
          )}
          {this.renderStoreDetails(store)}
        </View>
      )
    } else {
      return <LoadingPopup />
    }
  }
}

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
