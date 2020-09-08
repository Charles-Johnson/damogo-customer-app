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
import Config, {Notification} from 'src/config/Config'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import DGText from 'src/components/DGText'

import {Offer, StoreOffersType} from 'src/damogo-models'

import ApiConn from 'src/services/ApiConn'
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
  avialableoffers: Offer[] = []
  storeAndOffers?: StoreOffersType
  total_offers = 0
  offers: Offer[] = []
  timeOut?: number | undefined
  androidList: Array<string> = [
    Config.i18n('alertCancel'),
    Config.i18n('actionSheetKakaoMap'),
    Config.i18n('actionSheetNaverMap'),
    Config.i18n('actionSheetGoogleMap')
  ]
  iosMapsList: Array<string> = [
    Config.i18n('alertCancel'),
    Config.i18n('actionSheetKakaoMap'),
    Config.i18n('actionSheetNaverMap'),
    Config.i18n('actionSheetTMap'),
    Config.i18n('actionSheetGoogleMap')
  ]
  androidListCancel: string = this.androidList.shift()!

  componentDidMount() {
    Config.log(
      3,
      'StoreOffers: componentDidMount. this.store_id:',
      this.store_id
    )

    Config.addFavoritesListener(this.favoritesUpdatedHandler) // Listen for changes in the favorites list.

    Config.addNotificationsListener(this.notificationsUpdatedHandler) // Listen for notifications.

    // Get templates from API server from beginning.
    this.refreshList()
  }

  componentWillUnmount() {
    Config.log(3, 'StoreOffers: componentWillUnmount.')

    Config.removeFavoritesListener(this.favoritesUpdatedHandler)

    Config.removeNotificationsListener(this.notificationsUpdatedHandler)
  }

  favoritesUpdatedHandler = () => {
    Config.log(
      3,
      'StoreOffers: favoritesUpdatedHandler: handler: List updated.'
    )

    this.setState({refreshToggleFavs: !this.state.refreshToggleFavs}) // Simply refresh. The component will take care of the rest.
    // this.refreshList();  // So that the numbers update, as well.
  }

  notificationsUpdatedHandler = (data: Notification) => {
    Config.log(
      3,
      'StoreOffers: notificationsUpdatedHandler: handler: List updated.'
    )

    if (data.type && (data.type === 'CANCELLED' || data.type === 'NEWOFFER')) {
      // First, close other dialog/modals.
      this.refreshList()
    }
  }

  refreshList(callback?: (storeAndOffers: StoreOffersType) => void) {
    Config.log(3, 'StoreOffers: refreshList.')

    this.setState({refreshing: true})

    ApiConn.getStoreOffers(this.store_id)
      .then((results: StoreOffersType) => {
        Config.log(
          5,
          'StoreOffers: refreshList: getStoreOffers: results:',
          results
        )

        this.avialableoffers = [...results.offers]
        this.total_offers = 0
        for (let i = 0; i < results.offers.length; i++) {
          // Datetime string from the server is in UTC but the app assumes it's local time
          // You need to add time zone manually
          results.offers[i].sell_by_date = Config.convertUTCDateToLocalDate(
            results.offers[i].sell_by_date
          )
          this.total_offers += results.offers[i].offer_qty
        }
        console.log('results here', results)
        console.log('this.avialableoffers', this.avialableoffers)

        this.storeAndOffers = results
        this.offers = this.storeAndOffers.offers.concat(
          this.storeAndOffers.sold_out
        )

        this.setState({
          refreshing: false,
          refreshToggle: !this.state.refreshToggle
        })
        if (typeof callback === 'function') {
          callback(this.storeAndOffers)
        }
      })
      .catch((error: Error) => {
        Analytics.trackEvent('ERROR', {
          'StoreOffers: refreshList: getStoreOffers': JSON.stringify(error)
        })
        Config.log(
          1,
          'StoreOffers: refreshList: getStoreOffers: CATCH: error:',
          error
        )
      })
  }

  renderListItem(
    inItem: ListRenderItemInfo<Offer>,
    pickupSchedule: WeeklySchedule,
    store: StoreSummary
  ) {
    const thisItem = inItem.item
    Config.log(5, 'StoreOffers: renderListItem: thisItem:', thisItem)

    const itemPic = thisItem.image_path
      ? {uri: Config.apiUrl + thisItem.image_path}
      : Config.images.logoGreyBlue

    let unitText = ''
    if (thisItem.unit) {
      const localizedUnit = Config.i18nUnitOptions()[
        thisItem.unit as UnitOptions
      ]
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
              Item: `${this.store_id} ${thisItem.product_name}`
            })
            this.props.navigation.navigate('OfferDetail', {
              type: 'BROWSE',
              offers: this.avialableoffers || [],
              store_id: this.store_id,
              product_id: thisItem.product_id,
              sell_by_date: thisItem.sell_by_date,
              refreshStoreOffers: () => this.refreshList(),
              pickupSchedule,
              navigateToCart: this.navigateToCart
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
    this.timeOut = window.setTimeout(() => {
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
  renderStoreDetails(store: Store) {
    const isIndonesianStore = store.cca2 === 'ID'
    // Store pic or default pic.
    const storePic = store.image_path
      ? {uri: Config.apiUrl + store.image_path}
      : Config.images.logoGreyBlue

    // Ratings
    let rating = 5 // For alpha, all reviews are 5 stars!

    // Stars. Convert number to nearest number of stars or half stars.
    const percentStars = Math.round((rating / 5) * 10) * 10 + '%' // Rounded to the nearest 10's %

    let descriptionWrapper: JSX.Element | null = null
    if (store.description) {
      descriptionWrapper = (
        <DGText style={styles.descriptionText}>{store.description}</DGText>
      )
    }

    const flatListHeader = (
      <View style={styles.listHeader}>
        <View style={styles.upper}>
          <View style={styles.picWrapper}>
            <Image style={styles.pic} source={storePic} />
            <View style={styles.picOverlay}>
              <DGText style={styles.offerTotalNum}>{this.total_offers}</DGText>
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
              <Favourites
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
                  ? this.getDirectionAndroid(2, store)
                  : this.openGoogleMapIOS(store, 4)
              } else {
                Platform.OS === 'android'
                  ? this.setVisibleDirectionAndroid(true)
                  : this.getDirectionIOS(store)
              }
            }}>
            <DGText
              style={{fontFamily: Styles.fonts.awesomeSolid, fontSize: 20}}>
              {'\uf5eb'}
            </DGText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.midLeft}
            onPress={() => {
              Analytics.trackEvent('Address clicked from Offers', {
                Store: Config.i18nName(store.store_name)
              })

              Config.newLat = parseFloat(String(store.lat))
              Config.newLon = parseFloat(String(store.lon))
              Config.newStoreId = store.store_id
              this.props.navigation.navigate('DamogoNav', {screen: 'StoresMap'})
            }}>
            <View style={styles.distanceWrapper}>
              <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
              <DGText>
                {store.distance.toFixed(1)}
                {Config.i18n('storeDistance')}
              </DGText>
            </View>
            <DGText style={styles.postalAddressText}>
              {store.postal_address}
            </DGText>
          </TouchableOpacity>
          <View style={styles.midRight}>
            {/* <DGText style={styles.phoneNum}>{this.store.phone_num}</DGText> */}
            {(() => {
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
            })()}

            {/* <DGText style={styles.homepage}>{this.store.homepage}</DGText> */}

            <TouchableOpacity
              style={{flex: 1, justifyContent: 'center'}}
              onPress={() => this.linkingHandlerApps(store.homepage)}>
              {this.detectSNS(store.homepage)}
            </TouchableOpacity>
          </View>
        </View>
        {descriptionWrapper}
      </View>
    )

    let noOffersText: JSX.Element | null = null
    if (this.offers.length === 0) {
      noOffersText = (
        <View style={styles.noOffersWrapper}>
          <DGText style={styles.reminderText}>
            {Config.i18n('storeNoOffersList')}
          </DGText>
        </View>
      )
    }

    return (
      <View style={[Styles.common.mainBody, styles.mainBody]}>
        <FlatList
          style={styles.flatList}
          showsVerticalScrollIndicator={false}
          data={this.offers}
          renderItem={item =>
            this.storeAndOffers
              ? this.renderListItem(
                  item,
                  this.storeAndOffers.offers_pickup_schedule[item.index],
                  this.storeAndOffers.store
                )
              : null
          }
          keyExtractor={(_item, index) => index.toString()}
          extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
          onRefresh={() => this.refreshList()} // For pull-down refreshing.
          refreshing={this.state.refreshing}
          ListHeaderComponent={flatListHeader} // To have the store details scroll up, along with the list.
          ListFooterComponent={noOffersText}
        />
      </View>
    )
  }
  navigateToCart = () => {
    this.props.navigation.navigate('StoreCartScreen', {
      storeAndOffers: this.storeAndOffers as StoreOffersType,
      // () => this.refreshList() is important to get "this" binding
      refreshStoreOffers: (
        callback?: (storeAndOffers: StoreOffersType) => void
      ) => this.refreshList(callback)
    })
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
            right={{
              icon: '\uf07a',
              onPress: this.navigateToCart,
              showBadge: true,
              store: store,
              offers: this.avialableoffers
            }}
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

const Price = (props: {offer: Offer; store: StoreSummary}) =>
  props.store.store_type === 'SHAR' ? (
    <DGText>{Config.i18n('free')}</DGText>
  ) : (
    <View style={styles.itemPricesWrapper}>
      <View style={styles.itemPriceRightWrapper}>
        <DGText style={styles.itemPriceOriginal}>
          {props.store.displayPrice(Config, props.offer.original_price) || 0}
        </DGText>
      </View>
      <View style={styles.itemPriceLeftWrapper}>
        <DGText style={styles.itemPriceSale}>
          {props.store.displayPrice(Config, props.offer.sale_price) || 0}
        </DGText>
      </View>
    </View>
  )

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
    fontSize: 30,
    marginRight: 10
    // color: Styles.colors.textWhiteCreamy,
  },
  offerTotalText: {
    fontSize: 18,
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
    fontSize: 22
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
    backgroundColor: Styles.colors.bgCreamyWhite
  },
  itemDisabledWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 500,
    backgroundColor: Styles.colors.bgCreamyWhite,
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
    color: Styles.colors.pricesColor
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
