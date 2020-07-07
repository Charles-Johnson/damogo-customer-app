import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Dimensions,
  Image,
  Alert,
  TextStyle,
  Text
} from 'react-native'
import Analytics from 'appcenter-analytics'
import FBCollage from 'react-native-fb-collage'

// import RNPickerSelect from 'react-native-picker-select'

// import DGSlider from './common/DGSlider'

import {UnitOptions, SimpleKey} from 'src/config/Lang'
import {WeeklySchedule, displayScheduledTime} from 'src/damogo-models/Store'
import QRModal from 'src/components/QRModal'
import {
  MidtransPaymentBuilder,
  TransactionResult
} from 'src/services/MidtransPayment'
import {Receipt} from 'src/damogo-models'

import Styles from 'src/config/Styles'
import Config, {Notification} from 'src/config/Config'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import DGText from 'src/components/DGText'
import DGButton from 'src/components/DGButton'
import NotificationModal from 'src/components/NotificationModal'
// import RatingModal from 'src/components/RatingModal'

import Offer from 'src/damogo-models/OfferDetails'

import ApiConn from 'src/services/ApiConn'
// import DGSlider from 'src/common/DGSlider'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {RouteProp} from '@react-navigation/native'
import {StoreSummary} from 'src/damogo-models/StoreSummary'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import {displayDiscount} from 'src/utils/displayDiscount'

type Props = {
  navigation: OfferDetailNavigation
  route: OfferDetailRoute
}

type OfferDetailRoute = RouteProp<MainStackParamList, 'OfferDetail'>

type OfferDetailNavigation = StackNavigationProp<
  MainStackParamList,
  'OfferDetail'
>

type State = {
  gotOfferDetail: boolean
  offer_qty: number
  displayNotify: boolean
  displayRating: boolean
  displayQR: boolean
  refreshing: boolean
  refreshToggle: boolean
}

const isReceipt = (obj: Offer | Receipt): obj is Receipt => {
  return !!(obj as Receipt).receipt_code
}
export default (props: Props) => <OfferDetail {...props} />

// Display component for choosing a number.
class OfferDetail extends React.Component<Props, State> {
  navigationParams = this.props.route.params
  receipt_code =
    this.navigationParams.type === 'RECEIPT'
      ? this.navigationParams.receipt_code
      : undefined
  pickupSchedule =
    this.navigationParams.type === 'BROWSE'
      ? this.navigationParams.pickupSchedule
      : undefined

  offer: Offer | null | Receipt[] = null
  showReviewDialog = false
  state = {
    gotOfferDetail: false,
    offer_qty: 1,
    displayNotify: false,
    displayRating: false,
    displayQR: false,
    refreshing: true,
    refreshToggle: false
  }

  componentDidMount() {
    Config.log(3, 'OfferDetail: componentDidMount.')
    Config.log(
      5,
      'OfferDetail: componentDidMount. this.navigation',
      this.navigationParams
    )

    if (
      this.navigationParams.type === 'RECEIPT' &&
      this.navigationParams.action === 'REVIEW'
    ) {
      this.showReviewDialog = true
    }

    Config.addNotificationsListener(this.notificationsUpdatedHandler) // Listen for notifications.

    this.getOfferDetail()
  }

  componentWillUnmount() {
    Config.log(3, 'OfferDetail: componentWillUnmount.')

    Config.removeNotificationsListener(this.notificationsUpdatedHandler)
  }

  notificationsUpdatedHandler = (data: Notification) => {
    Config.log(
      3,
      'OfferDetail: notificationsUpdatedHandler: handler: List updated.'
    )

    if (
      (data.type === 'PICKEDUP' || data.type === 'CANCELLED') &&
      data.receipt_code
    ) {
      // First, close other dialog/modals.
      this.setState({
        displayNotify: false,
        displayQR: false,
        displayRating: false
      })

      this.receipt_code = data.receipt_code
      this.getOfferDetail()
    }

    // this.setState({ refreshToggleFavs: !this.state.refreshToggleFavs, });  // Simply refresh. The component will take care of the rest.
    // this.refreshList();  // So that the numbers update, as well.
  }

  getOfferDetail = () => {
    Config.log(3, 'OfferDetail: getOfferDetail.')

    this.setState({refreshing: true})

    if (this.navigationParams.type === 'BROWSE') {
      // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
      // Config.convertISO8601ToSQLDate does the work.
      const {store_id, product_id, sell_by_date} = this.navigationParams
      ApiConn.getOfferDetails(
        store_id,
        product_id,
        undefined,
        Config.convertISO8601ToSQLDate(sell_by_date)
      )
        .then(results => {
          Config.log(
            5,
            'OfferDetail: refreshList: getOfferDetail: results:',
            results
          )

          this.offer = results
          this.offer.sell_by_date = sell_by_date

          this.setState({
            gotOfferDetail: true,
            refreshing: false
            // offer_qty: newNum,
          })
        })
        .catch(error => {
          Analytics.trackEvent('ERROR', {
            getOfferDetails: JSON.stringify(error)
          })
          Config.log(
            1,
            'OfferDetail: refreshList: getOfferDetail: CATCH: error:',
            error
          )
          this.setState({gotOfferDetail: true, refreshing: false})
        })
    } else {
      ApiConn.getOrderDetailsByReceiptCode(this.navigationParams.receipt_code)
        .then(async results => {
          Config.log(
            5,
            'OfferDetail: refreshList: getOrderDetailsByReceiptCode: results:',
            results
          )
          const store = await ApiConn.getStoresById(results[0].store.store_id)
          this.pickupSchedule = store.pickupSchedule(results[0])
          this.offer = results

          this.setState({
            gotOfferDetail: true,
            refreshing: false
            // offer_qty: newNum,
            // displayRating: this.showReviewDialog
          })

          this.showReviewDialog = false // Reset the flag.
        })
        .catch((error: Error) => {
          Analytics.trackEvent('ERROR', {
            getOrderDetailsByReceiptCode: JSON.stringify(error)
          })
          Config.log(
            1,
            'OfferDetail: refreshList: getOrderDetailsByReceiptCode: CATCH: error:',
            error
          )
          this.setState({gotOfferDetail: true, refreshing: false})
        })
    }
  }

  closeModalNotify() {
    Config.log(3, 'OfferDetail: closeModalNotify.')

    this.setState({displayNotify: false})
  }

  newNotifyTime(inTime: string) {
    Analytics.trackEvent('OfferDetail: Notification: newNotifyTime')
    Config.log(3, 'OfferDetail: newNotifyTime: inTime:', inTime)
    Config.notifyTime = inTime
    this.closeModalNotify()
  }

  closeModalRating() {
    Config.log(3, 'OfferDetail: closeModalRating.')

    this.setState({displayRating: false})
  }

  newRating(inNew: number, offer: Receipt) {
    Config.log(3, 'OfferDetail: newRating: inNew:', inNew)

    this.closeModalRating()

    this.setState({refreshing: true})

    ApiConn.addRating(offer.store.store_id, offer.order_id, inNew)
      .then(() => {
        Config.log(5, 'OfferDetail: newRating: addRating.')

        this.setState({refreshing: false})
      })
      .catch((error: Error) => {
        Analytics.trackEvent('ERROR', {
          'newRating: addRating': JSON.stringify(error)
        })
        Config.log(1, 'OfferDetail: newRating: addRating: CATCH: error:', error)

        this.setState({refreshing: false})
      })
  }

  closeModalQR() {
    Config.log(3, 'OfferDetail: closeModalRating.')
    this.setState({displayQR: false})
  }
  checkFullPaymentAndReload() {
    return ApiConn.checkFullPayment(this.receipt_code).then(result => {
      Config.log(
        3,
        'OfferDetail: buySuccess: orderPaid: SUCCESS: result:',
        result
      )

      this.setState({refreshing: false})
      this.reload()
    })
  }
  reload() {
    this.getOfferDetail() // Get the info again, and refresh display!

    if (this.navigationParams.type === 'BROWSE') {
      this.navigationParams.refreshStoreOffers() // Refresh the parent's component, as well.
      this.props.navigation.replace('OfferDetail', {
        // for displaying receipt after purchase, later on receipt will be different screen anyway
        type: 'RECEIPT',
        receipt_code: this.receipt_code!
      })
    }
  }
  buySuccess = () => {
    Config.log(3, 'OfferDetail: buySuccess.')
    Analytics.trackEvent('Buy Success')
    this.checkFullPaymentAndReload().catch(error => {
      Analytics.trackEvent('ERROR', {
        'buySuccess: orderPaid': JSON.stringify(error)
      })
      Config.log(
        1,
        'OfferDetail: buySuccess: orderPaid: CATCH: error:',
        error,
        typeof error
      )

      this.buyFailure() // If not fully paid on the one payment transaction, cancel the whole order.
    })
  }

  buyCancel = () => {
    Config.log(3, 'OfferDetail: buyCancel.')
    Analytics.trackEvent('Buy Cancel')

    ApiConn.orderCancel(this.receipt_code)
      .then(() => {
        Config.log(5, 'OfferDetail: buyCancel: orderCancel.')

        this.setState({refreshing: false})
      })
      .catch(error => {
        Config.log(
          1,
          'OfferDetail: buyCancel: orderCancel: CATCH: error:',
          error
        )
        Analytics.trackEvent('ERROR', {
          'buyCancel: orderCancel': JSON.stringify(error)
        })

        this.setState({refreshing: false})
      })
  }

  buyFailure = () => {
    Config.log(3, 'OfferDetail: buyFailure.')
    Analytics.trackEvent('Buy Failure')

    ApiConn.orderCancel(this.receipt_code)
      .then(() => {
        Config.log(5, 'OfferDetail: buyFailure: orderCancel.')

        this.setState({refreshing: false})
      })
      .catch(error => {
        Config.log(
          1,
          'OfferDetail: buyFailure: orderCancel: CATCH: error:',
          error
        )
        Analytics.trackEvent('ERROR', {
          'buyFailure: orderCancel': JSON.stringify(error)
        })

        this.setState({refreshing: false})
      })

    Alert.alert(
      Config.i18n('alertBuyProblemTitle'),
      Config.i18n('alertBuyProblemText'),
      [
        {
          text: Config.i18n('alertOk'),
          onPress: () => {
            Config.log(5, 'OfferDetail: buyFailure: alert: OK!')
          }
        }
      ]
    )
  }
  /** This is called regardless of Dev or Prod. SKIP is for payment only, since we dont have payment,
   * this will be for orders with price 0 or pilot stores.
   * For determining between dev and prod we have different DB*/
  reserveButtonPressed(offer: Offer) {
    this.setState({refreshing: true})
    Alert.alert(
      Config.i18n('reserveConfirmationTitle'),
      Config.i18n('reserveConfirmation'),
      [
        {
          text: Config.i18n('alertCancel'),
          onPress: () => {
            this.setState({refreshing: false})
          }
        },
        {
          text: Config.i18n('alertOk'),
          onPress: async () => {
            Analytics.trackEvent('Reserve item', {
              store: offer.store.store_name
            })
            this.createOrder(
              offer,
              receipt_code => {
                this.setState({refreshing: false})
                this.getOfferDetail() // Get the info again, and refresh display!

                if (this.navigationParams.type === 'BROWSE') {
                  this.navigationParams.refreshStoreOffers() // Refresh the parent's component, as well.
                  this.props.navigation.replace('OfferDetail', {
                    // for displaying receipt after purchase, later on receipt will be different screen anyway
                    type: 'RECEIPT',
                    receipt_code
                  })
                }
              },
              error => {
                Config.log(
                  1,
                  'OfferDetail: reserveButtonPressed: createOrder: CATCH: error:',
                  error,
                  typeof error
                )
                Analytics.trackEvent('ERROR', {
                  'reserveButtonPressed: createOrder': JSON.stringify(error)
                })

                this.setState({refreshing: false})

                try {
                  const errObj = JSON.parse(error as string)

                  if (errObj.message === 'INSUFFICENT_ITEMS') {
                    Alert.alert(
                      Config.i18n('alertOrderErrorTitle'),
                      Config.i18n('alertInsufficientItemsText')
                    )
                  } else {
                    Config.log(
                      5,
                      'OfferDetail: reserveButtonPressed: createOrder: CATCH: Unknown error.'
                    )
                  }
                } catch (err) {
                  Config.log(
                    5,
                    'OfferDetail: reserveButtonPressed: createOrder: CATCH: error is NOT valid JSON.'
                  )
                }
              }
            )
          }
        }
      ]
    )
  }

  createOrder(
    offer: Offer,
    thenHandler: (receipt_code: string) => void,
    catchHandler: (e: Error | string) => void
  ) {
    if (Config.sessionToken) {
      const total_price = this.state.offer_qty * offer.sale_price
      // When you send sell_by_date to the server, it should be always in SQL format('YYYY-MM-DD hh:mm:ss')
      // Config.convertISO8601ToSQLDate does the work.
      ApiConn.createOrder(
        offer.store.store_id,
        offer.product_id,
        this.state.offer_qty,
        total_price,
        offer.store.distance.toFixed(1),
        Config.convertISO8601ToSQLDate(offer.sell_by_date)
      )
        .then(receipt_code => {
          this.receipt_code = receipt_code
          thenHandler(receipt_code)
        })
        .catch(catchHandler)
    } else {
      Config.promptForLogin(() => {
        this.props.navigation.navigate('Login')
      })
      this.setState({refreshing: false})
    }
  }

  buyButtonPressed(inType: 0 | 1, offer: Offer) {
    this.setState({refreshing: true})
    Analytics.trackEvent('Buy button', {
      type:
        inType === 0
          ? 'Korean FirstData'
          : inType === 1
          ? 'Foreign FirstData'
          : 'TBD'
    })
    Config.log(
      3,
      'OfferDetail: buyButtonPressed: this.offer.sell_by_date:',
      offer.sell_by_date
    )
    this.createOrder(
      offer,
      receipt_code => {
        Config.log(
          3,
          'OfferDetail: buyButtonPressed: createOrder: SUCCESS: result:',
          receipt_code
        )

        const total_price = this.state.offer_qty * offer.sale_price
        // For debug purposes, we're incuding the ability to enter a fake payment and continue.
        if (Config.PAYMENT_MODE === 'SKIP') {
          const payObj = {
            MOID: receipt_code,
            PayMethod: 'SKIP',
            Amt: total_price,
            TID: '12345abcde',
            AuthDate: Config.formatISODate(),
            AuthCode: '12345abcde',
            ResultCode: '200',
            ResultMsg: 'SUCCESS'
          }

          ApiConn.createPayment(
            payObj.MOID,
            payObj.PayMethod as 'SKIP',
            payObj.Amt,
            payObj.TID as '12345abcde',
            payObj.AuthDate,
            payObj.AuthCode as '12345abcde',
            payObj.ResultCode + ': ' + payObj.ResultMsg,
            JSON.stringify(payObj)
          )
            .then(result => {
              Config.log(
                5,
                'OfferDetail: buyButtonPressed: createPayment: SUCCESS: result:',
                result
              )
              this.buySuccess()
            })
            .catch(error => {
              Analytics.trackEvent('ERROR', {
                'buyButtonPressed: createPayment': JSON.stringify(error)
              })
              Config.log(
                1,
                'OfferDetail: buyButtonPressed: createPayment: CATCH: error:',
                error,
                typeof error
              )
            })
        } else {
          const newOrder = {
            offer_qty: this.state.offer_qty,
            product_name: offer.product_name,
            total_price,
            receipt_code,
            cust_name: Config.profile && Config.profile.name,
            cust_phone: Config.profile && Config.profile.phone,
            cust_email: Config.profile && Config.profile.email,
            store_name: offer.store.store_name,
            store_id: offer.store.store_id,
            product_id: offer.product_id
          }

          this.props.navigation.navigate('DGFirstData', {
            order: newOrder,
            type: inType,
            success: this.buySuccess,
            failure: this.buyFailure
          })
        }
      },
      error => {
        Config.log(
          1,
          'OfferDetail: buyButtonPressed: createOrder: CATCH: error:',
          error,
          typeof error
        )
        Analytics.trackEvent('ERROR', {
          'buyButtonPressed: createOrder': JSON.stringify(error)
        })

        this.setState({refreshing: false})

        try {
          const errObj = JSON.parse(error as string)

          if (errObj.message === 'INSUFFICENT_ITEMS') {
            Alert.alert(
              Config.i18n('alertOrderErrorTitle'),
              Config.i18n('alertInsufficientItemsText')
            )
          } else {
            Config.log(
              5,
              'OfferDetail: buyButtonPressed: createOrder: CATCH: Unknown error.'
            )
          }
        } catch (err) {
          Config.log(
            5,
            'OfferDetail: buyButtonPressed: createOrder: CATCH: error is NOT valid JSON.'
          )
        }
      }
    )
  }
  notifyShowModal = () => {
    Config.log(
      5,
      'OfferDetail: notifyShowModal: Config.notifyTime: ',
      Config.notifyTime
    )
    this.setState({displayNotify: true})
    const newDate = new Date()
    const hour = newDate.getHours()
    const minute = newDate.getMinutes()
    let newTimeForCheck =
      (hour < 10 ? '0' + hour : hour) +
      ':' +
      (minute < 10 ? '0' + minute : minute) // Format as two digit hour and minutes.
    if (this.compareTime(Config.notifyTime, newTimeForCheck)) {
      Config.notifyTime = newTimeForCheck
      Config.log(
        5,
        'OfferDetail: notifyShowModal: compareTime: true: new Config.notifyTime',
        Config.notifyTime
      )
    }
  }

  // markOrderPickedUp(inReceipt: string, inStoreId: number) {
  //   console.log(inReceipt, inStoreId)
  //   ApiConn.pickupOrderByReceiptCode(inReceipt, inStoreId)
  // }

  renderOfferDetail(offer: Offer | Receipt, pickupSchedule: WeeklySchedule) {
    // Store pic or default pic.
    Config.log(5, 'OfferDetail: renderOfferDetail: offer: ', offer)
    const offerPic = offer.image_path
      ? {uri: Config.apiUrl + offer.image_path}
      : Config.images.logoGreyBlue

    // Ratings
    // let rating = this.offer.rating;
    // if (!isNaN(rating)) {rating = parseFloat(rating).toFixed(1); }  // Try to make the rating only have 1 decimal place.

    // Stars. Convert number to nearest number of stars or half stars.
    // const percentStars = ((Math.round((this.offer.rating / 5) * 10)) * 10) + "%";  // Rounded to the nearest 10's %

    let offerQty = null
    if (!isReceipt(offer) && offer.offer_state === 'U') {
      let allQtys = []
      if (offer.offer_qty) {
        for (let i = 1; i <= offer.offer_qty; i++) {
          allQtys.push({
            label: '' + i,
            value: i,
            color: 'black'
          })
        }
      }
      // offerQty = (
      //   <RNPickerSelect
      //     placeholder={{
      //       label: Config.i18n('selectQty'),
      //       value: null
      //     }}
      //     value={this.state.offer_qty}
      //     items={allQtys}
      //     disabled
      //     style={pickerSelectStyles}
      //     onValueChange={itemValue => {
      //       this.setState({offer_qty: itemValue})
      //     }}
      //     Icon={() => {
      //       return <DGText style={pickerSelectStyles.arrow}>{'\uf0dd'}</DGText>
      //     }}
      //   />
      // )
    } else {
      offerQty = (
        <DGText style={styles.itemQtyText}>
          {Config.i18n('offerQty')} {offer.offer_qty}
        </DGText>
      )
    }

    let lowerBody: JSX.Element | null = null
    let orderQtyAndPrice = null
    let notifyBell = null

    if (isReceipt(offer)) {
      lowerBody = (() => {
        switch (offer.order_status_code) {
          case 'S':
            return this.displayQRButton('offerBoughtTitle')
          case 'R':
            return this.displayQRButton('offerReservedTitle')
          case 'P':
            return this.showPickedUp(offer)
          case 'C':
            return this.showCancelled()
          case 'W':
            return this.showWaitingForPaymentConfirmation()
        }
      })()
      if (offer.order_status_code !== 'C') {
        orderQtyAndPrice = (
          <DGText style={styles.lowerBodyQtyAndPrice}>
            {Config.i18n('offerQtyAndPrice', [
              offer.offer_qty.toString(),
              offer.store.displayPrice(Config, offer.sale_price),
              offer.store.displayPrice(
                Config,
                offer.sale_price * offer.offer_qty
              )
            ])}
          </DGText>
        )

        notifyBell = (
          <TouchableOpacity
            style={styles.pickupIconWrapper}
            onPress={() => this.notifyShowModal()}>
            <DGText style={styles.pickupIcon}>{'\uf0f3'}</DGText>
          </TouchableOpacity>
        )
      }
    } else {
      const cartObject = Config.getCartObject()
      const {
        store: {store_id},
        product_id
      } = offer
      const currentStore = cartObject[store_id] || {}
      const itemCount = currentStore && currentStore[product_id]

      lowerBody = (
        <TouchableOpacity
          onPress={() => {
            if (itemCount > 0) {
              delete cartObject[store_id][product_id]
            } else {
              if (!cartObject[store_id]) {
                cartObject[store_id] = {}
              }
              cartObject[store_id][product_id] = 1
            }

            Config.setCartObject(cartObject, () =>
              this.setState({refreshToggle: !this.state.refreshToggle})
            )
          }}>
          <Text>{itemCount > 0 ? 'Remove from Cart' : 'Add to cart'}</Text>
        </TouchableOpacity>
      )
    }

    let unitText = ''
    if (!isReceipt(offer)) {
      const localizedUnitOption = Config.i18nUnitOptions()[
        offer.unit as UnitOptions
      ]
      if (localizedUnitOption) {
        unitText = ' - ' + localizedUnitOption
      } else {
        unitText = ' - ' + offer.unit
      }
    }

    return (
      <View
        style={[Styles.common.mainBody, styles.mainBody]}
        key={offer.product_name}>
        <View style={styles.upper}>
          <View style={styles.picAndPriceWrapper}>
            <View style={styles.picWrapper}>
              <Image style={styles.pic} source={offerPic} />
            </View>
            <View style={styles.itemPricesWrapper}>
              {offer.store.store_type === 'SHAR' ? (
                <DGText style={styles.itemPriceSale}>
                  {Config.i18n('free')}
                </DGText>
              ) : (
                <>
                  <View style={styles.itemPriceLeftWrapper}>
                    <DGText style={styles.itemPriceSale}>
                      {offer.store.displayPrice(Config, offer.sale_price)}
                    </DGText>
                  </View>
                  <View style={styles.itemPriceRightWrapper}>
                    <DGText style={styles.itemPriceDiscount}>
                      -{offer.discount}%
                    </DGText>
                    <DGText style={styles.itemPriceOriginal}>
                      {offer.store.displayPrice(Config, offer.original_price)}
                    </DGText>
                  </View>
                </>
              )}
            </View>
          </View>
          <TouchableOpacity
            style={styles.distanceAndAddressWrapper}
            onPress={() => {
              Analytics.trackEvent('Address clicked from Receipts/Offers', {
                Store: Config.i18nName(offer.store.store_name)
              })
              Config.newLat = offer.store.lat
              Config.newLon = offer.store.lon
              Config.newStoreId = offer.store.store_id
              this.props.navigation.navigate('DamogoNav', {screen: 'StoresMap'})
            }}>
            <View style={{width: '50%'}}>
              <DGText style={styles.storeNameText}>
                {Config.i18nName(offer.store.store_name)}
              </DGText>
              <DGText style={styles.postalAddressText}>
                {offer.store.postal_address}
              </DGText>
            </View>
            <View style={styles.distanceWrapper}>
              <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
              <DGText>
                {offer.store.distance.toFixed(1)}
                {Config.i18n('storeDistance')}
              </DGText>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.productNameWrapper}>
          <DGText style={styles.productName}>
            {offer.product_name}
            {unitText}
          </DGText>
        </View>
        {!isReceipt(offer) && offer.description ? (
          <DGText style={styles.productDesc}>{offer.description}</DGText>
        ) : null}
        <View style={[styles.mid, Styles.common.dropShadowShallow]}>
          <View style={styles.midLeft}>{offerQty}</View>
          <View style={styles.midRight}>
            <View style={styles.pickupTextWrapper}>
              <DGText style={styles.pickupText}>
                {offer.store.store_type === 'SHAR'
                  ? Config.i18n('whatsappSharer')
                  : Config.i18n('offerPickupPrefix') +
                    ' ' +
                    displayScheduledTime(pickupSchedule, Config)}
              </DGText>
            </View>
            {notifyBell}
          </View>
        </View>
        <View style={styles.lower}>
          <View style={styles.lowerBodyWrapper}>
            {orderQtyAndPrice}
            {lowerBody}
          </View>
        </View>
      </View>
    )
  }
  renderMultiOffersDetail(offers: Receipt[], pickupSchedule: WeeklySchedule) {
    const store = offers[0].store
    let original_price = 0
    let sale_price = 0

    offers.forEach(offer => {
      original_price += offer.original_price
      sale_price += offer.sale_price
    })
    // Store pic or default pic.
    Config.log(5, 'OfferDetail: renderMultiOffersDetail: offers: ', offers)
    // const offerPic = offer.image_path
    //   ? {uri: Config.apiUrl + offer.image_path}
    //   : Config.images.logoGreyBlue

    // Ratings
    // let rating = this.offer.rating;
    // if (!isNaN(rating)) {rating = parseFloat(rating).toFixed(1); }  // Try to make the rating only have 1 decimal place.

    // Stars. Convert number to nearest number of stars or half stars.
    // const percentStars = ((Math.round((this.offer.rating / 5) * 10)) * 10) + "%";  // Rounded to the nearest 10's %

    let offerQty = null

    // offerQty = (
    //   <DGText style={styles.itemQtyText}>
    //     {Config.i18n('offerQty')} {offer.offer_qty}
    //   </DGText>
    // )

    let lowerBody: JSX.Element | null = null
    let orderQtyAndPrice = null
    let notifyBell = null

    lowerBody = (() => {
      switch (offers[0].order_status_code) {
        case 'S':
          return this.displayQRButton('offerBoughtTitle')
        case 'R':
          return this.displayQRButton('offerReservedTitle')
        case 'P':
          return this.showPickedUp(offers[0])
        case 'C':
          return this.showCancelled()
        case 'W':
          return this.showWaitingForPaymentConfirmation()
      }
    })()
    if (offers[0].order_status_code !== 'C') {
      // orderQtyAndPrice = (
      //   <DGText style={styles.lowerBodyQtyAndPrice}>
      //     {Config.i18n('offerQtyAndPrice', [
      //       offer.offer_qty.toString(),
      //       store.displayPrice(Config, offer.sale_price),
      //       store.displayPrice(Config, offer.sale_price * offer.offer_qty)
      //     ])}
      //   </DGText>
      // )

      notifyBell = (
        <TouchableOpacity
          style={styles.pickupIconWrapper}
          onPress={() => this.notifyShowModal()}>
          <DGText style={styles.pickupIcon}>{'\uf0f3'}</DGText>
        </TouchableOpacity>
      )
    }

    // let unitText = ''

    return (
      <View
        style={[Styles.common.mainBody, styles.mainBody]}
        // key={offer.product_name}
      >
        <View style={styles.upper}>
          {/* <View style={styles.picAndPriceWrapper}>
            <View style={styles.picWrapper}>
              <Image style={styles.pic} source={offerPic} />
            </View>
            <View style={styles.itemPricesWrapper}>
              {store.store_type === 'SHAR' ? (
                <DGText style={styles.itemPriceSale}>
                  {Config.i18n('free')}
                </DGText>
              ) : (
                <>
                  <View style={styles.itemPriceLeftWrapper}>
                    <DGText style={styles.itemPriceSale}>
                      {store.displayPrice(Config, offer.sale_price)}
                    </DGText>
                  </View>
                  <View style={styles.itemPriceRightWrapper}>
                    <DGText style={styles.itemPriceDiscount}>
                      -{offer.discount}%
                    </DGText>
                    <DGText style={styles.itemPriceOriginal}>
                      {store.displayPrice(Config, offer.original_price)}
                    </DGText>
                  </View>
                </>
              )}
            </View>
          </View> */}
          <View style={styles.itemImageWrapper}>
            <FBCollage
              height={scaledSize(150, {minSize: 140, maxSize: 160})}
              images={offers.map(({image_path}) =>
                image_path
                  ? Config.apiUrl + image_path
                  : Config.images.noFoodPic
              )}
            />
          </View>
          <TouchableOpacity
            style={styles.distanceAndAddressWrapper}
            onPress={() => {
              Analytics.trackEvent('Address clicked from Receipts/Offers', {
                Store: Config.i18nName(store.store_name)
              })
              Config.newLat = store.lat
              Config.newLon = store.lon
              Config.newStoreId = store.store_id
              this.props.navigation.navigate('DamogoNav', {screen: 'StoresMap'})
            }}>
            <View style={{width: '50%'}}>
              <DGText style={styles.storeNameText}>
                {Config.i18nName(store.store_name)}
              </DGText>
              <DGText style={styles.postalAddressText}>
                {store.postal_address}
              </DGText>
            </View>
            <View style={styles.distanceWrapper}>
              <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
              <DGText>
                {store.distance.toFixed(1)}
                {Config.i18n('storeDistance')}
              </DGText>
            </View>
          </TouchableOpacity>
        </View>
        {/* <View style={styles.productNameWrapper}>
          <DGText style={styles.productName}>
            {offer.product_name}
            {unitText}
          </DGText>
        </View> */}
        <View style={[styles.mid, Styles.common.dropShadowShallow]}>
          <View style={styles.midLeft}>{offerQty}</View>
          <View style={styles.midRight}>
            <View style={styles.pickupTextWrapper}>
              <DGText style={styles.pickupText}>
                {store.store_type === 'SHAR'
                  ? Config.i18n('whatsappSharer')
                  : Config.i18n('offerPickupPrefix') +
                    ' ' +
                    displayScheduledTime(pickupSchedule, Config)}
              </DGText>
            </View>
            {notifyBell}
          </View>
        </View>
        {!(store.store_type === 'SHAR') && (
          <>
            <Text style={styles.sectionTitle}>
              {Config.i18n('offerTotalTitle')}:
            </Text>
            <View style={styles.itemPriceWrapper}>
              <Text style={styles.itemsSmallText}>Original: </Text>
              <Text
                style={[
                  styles.itemStandardText,
                  styles.itemPriceOriginalStrike
                ]}>
                {store.displayPrice(Config, original_price)}
              </Text>
            </View>
            <View style={styles.itemPriceWrapper}>
              <Text style={styles.itemsSmallText}>Sale: </Text>
              <Text style={styles.itemStandardText}>
                {store.displayPrice(Config, sale_price)}
              </Text>
            </View>
            <View style={styles.itemPriceWrapper}>
              <Text style={styles.itemsSmallText}>Discount: </Text>
              <Text style={styles.itemStandardText}>
                {displayDiscount(sale_price, original_price)}
              </Text>
            </View>
          </>
        )}
        {this.renderItemsInfo(store, offers)}
        <View style={styles.lower}>
          <View style={styles.lowerBodyWrapper}>
            {orderQtyAndPrice}
            {lowerBody}
          </View>
        </View>
      </View>
    )
  }
  renderItemsInfo = (store: StoreSummary, items: Receipt[]) => {
    return (
      <View style={styles.infoSectionWrapper}>
        <View style={{flexDirection: 'row', marginBottom: 10}}>
          <View style={styles.infoSectionCol}>
            <Text style={[styles.infoSectionText, {fontWeight: 'bold'}]}>
              Name
            </Text>
          </View>
          <View style={styles.infoSectionCol}>
            <Text style={[styles.infoSectionText, {fontWeight: 'bold'}]}>
              Quantity
            </Text>
          </View>
          <View style={styles.infoSectionCol}>
            <Text style={[styles.infoSectionText, {fontWeight: 'bold'}]}>
              Total Price
            </Text>
          </View>
        </View>
        {items.map(item => (
          <View style={{flexDirection: 'row'}} key={item.order_id}>
            <View style={styles.infoSectionCol}>
              <Text style={styles.infoSectionText}>{item.product_name}</Text>
            </View>
            <View style={styles.infoSectionCol}>
              <Text style={styles.infoSectionText}>
                {item.unit
                  ? `${item.offer_qty} x ${item.unit}`
                  : item.offer_qty}
              </Text>
            </View>
            <View style={styles.infoSectionCol}>
              <Text style={styles.infoSectionText}>
                {store.displayPrice(Config, item.sale_price * item.offer_qty)}
              </Text>
            </View>
          </View>
        ))}
      </View>
    )
  }
  showWaitingForPaymentConfirmation() {
    return (
      <View style={styles.lowerBodyBoughtWrapper}>
        <View style={styles.lowerBodyBoughtTextWrapper}>
          <DGText
            style={styles.lowerBodyBoughtTextTitle}
            onPress={() => {
              this.setState({refreshing: true})
              this.checkFullPaymentAndReload().catch(_ => {
                Config.log(5, 'Payment not yet confirmed')
                this.setState({refreshing: false})
              })
            }}>
            {Config.i18n('waitingForPaymentConfirmation')}
          </DGText>
        </View>
      </View>
    )
  }
  showCancelled() {
    return (
      <View style={styles.lowerBodyBoughtWrapper}>
        <View style={styles.lowerBodyBoughtTextWrapper}>
          <DGText style={styles.lowerBodyBoughtTextTitle}>
            {Config.i18n('offerSoldOutTitle')}
          </DGText>
        </View>
      </View>
    )
  }
  showPickedUp(receipt: Receipt) {
    let newDate = ''
    let newTime = ''
    if (
      receipt.pickedup_datetime !== '' &&
      receipt.pickedup_datetime !== undefined
    ) {
      const dateTimeArr = receipt.pickedup_datetime.split(' ')
      newDate = dateTimeArr[0]
      newTime = Config.i18nTime(dateTimeArr[1])
    }

    return (
      <View style={styles.lowerBodyBoughtWrapper}>
        <View style={styles.lowerBodyPickedUpTextWrapper}>
          <DGText style={styles.lowerBodyPickedUpTitle}>
            {Config.i18n('offerPickedUpTitle')}
          </DGText>
          <DGText style={styles.lowerBodyPickedUpText}>
            {Config.i18n('offerPickedUpText', [newDate + ' ' + newTime])}
          </DGText>
        </View>
      </View>
    )
  }
  displayQRButton(i18nKey: SimpleKey) {
    return (
      <View style={styles.lowerBodyBoughtWrapper}>
        <View style={styles.lowerBodyBoughtTextWrapper}>
          <DGText style={styles.lowerBodyBoughtTextTitle}>
            {Config.i18n(i18nKey)}
          </DGText>
          <DGText style={styles.lowerBodyBoughtText}>
            {Config.i18n('offerBoughtText')}
          </DGText>
        </View>
        <DGButton
          style={styles.lowerBodyQRButton}
          text={'\uf029'}
          textStyle={styles.lowerBodyQRButtonText}
          onPress={() => this.setState({displayQR: true})}
        />
      </View>
    )
  }
  koreanBuyButtons(offer: Offer) {
    return (
      <>
        <View style={styles.productBuyButtonTitleWrapper}>
          <View style={styles.productBuyButtonTitleLines} />
          <DGText style={styles.productBuyButtonTitle}>
            {Config.i18n('buttonBuyTitle')}
          </DGText>
        </View>
        <View style={styles.productBuyButtonWrapper}>
          <DGButton
            style={styles.productBuyButton}
            text={Config.i18n('buttonBuyDomestic')}
            onPress={() => this.buyButtonPressed(0, offer)}
          />
          <DGButton
            style={styles.productBuyButton}
            text={Config.i18n('buttonBuyForeign')}
            onPress={() => this.buyButtonPressed(1, offer)}
          />
        </View>
      </>
    )
  }
  indonesianBuyButton(offer: Offer) {
    return (
      <DGButton
        style={styles.productBuyButton}
        textStyle={{textAlign: 'center'}}
        text={Config.i18n('buttonBuy')}
        onPress={() => {
          this.setState({refreshing: true})
          this.createOrder(
            offer,
            async receipt_code => {
              // Would be more efficient if we stored stores as an object mapping store_id to Store
              const store = Config.allOffers.find(
                s => s.store_id === offer.store.store_id
              )
              const damogo_commission = store ? store.damogo_commission : 0.2
              const result: TransactionResult = await new MidtransPaymentBuilder()
                .addItem({
                  id: String(offer.product_id),
                  name: offer.product_name,
                  price: offer.sale_price,
                  quantity: this.state.offer_qty
                })
                .checkout(receipt_code, damogo_commission)
                .catch(_ => 'failed' as const)
              switch (result) {
                case 'success':
                  this.buySuccess()
                  break
                case 'canceled':
                  this.buyCancel()
                  break
                case 'failed':
                case 'invalid':
                  this.buyFailure()
                  break
                case 'pending':
                  this.setState({refreshing: false})
                  this.reload()
                  break
              }
            },
            _ => this.buyFailure()
          )
        }}
      />
    )
  }
  getFreeOfferButton(offer: Offer) {
    return (
      <DGButton
        style={styles.productBuyButton}
        textStyle={{textAlign: 'center'}}
        text={Config.i18n('getForFree')}
        onPress={() => {
          this.setState({refreshing: true})
          this.createOrder(
            offer,
            _ => {
              this.buySuccess()
            },
            () => this.buyFailure()
          )
        }}
      />
    )
  }
  compareTime(timeOld: string, timeNew: string) {
    let arrayTimeOld = timeOld.split(':')
    let arrayTimeNew = timeNew.split(':')
    if (timeOld === '') {
      return true
    }
    for (let i = 0; i < arrayTimeOld.length; i++) {
      if (parseInt(arrayTimeOld[i], 10) < parseInt(arrayTimeNew[i], 10)) {
        // Old time is lower than new, already should have notified
        // Need to update to now
        return true
      }
      if (parseInt(arrayTimeOld[i], 10) > parseInt(arrayTimeNew[i], 10)) {
        // Old time is later than new,
        // No need to update
        return false
      }
    }
    return true
  }
  render() {
    Config.log(3, 'OfferDetail: render.')
    const offer = this.offer
    let headerName = ''
    let bodyView = null
    // let ratingScore = 0
    let receipt_code = ''
    if (
      this.state.refreshing ||
      offer === null ||
      this.pickupSchedule === undefined
    ) {
      return <LoadingPopup />
    } else {
      // else if (this.state.gotOfferDetail && this.offer !== null) {
      if (Array.isArray(offer) && offer[0]) {
        if (offer.length > 1) {
          receipt_code = (offer as Receipt[])[0].receipt_code
          headerName = `Receipt code : ${receipt_code}`
          bodyView = this.renderMultiOffersDetail(offer, this.pickupSchedule)
        } else {
          headerName = offer[0].product_name
          bodyView = this.renderOfferDetail(offer[0], this.pickupSchedule)
        }
      } else {
        headerName = (offer as Offer).product_name
        bodyView = this.renderOfferDetail(offer as Offer, this.pickupSchedule)
      }
      // ratingScore = this.offer.rating;
    }

    // let modalNotify = null;
    // if (this.state.displayNotify) {
    //     modalNotify = this.renderNotificationModal();
    // }

    let notificationModal = null
    if (this.state.displayNotify) {
      notificationModal = (
        <NotificationModal
          visible={this.state.displayNotify}
          onRequestClose={() => this.closeModalNotify()}
          notifyTime={Config.notifyTime}
          notifyData={{type: 'REMINDER', receipt_code: receipt_code}}
          onTimeSubmit={(inTime: string) => this.newNotifyTime(inTime)}
        />
      )
    }

    let ratingModal = null
    // if (this.state.displayRating && offer && (offer as Receipt).order_id) {
    //   ratingModal = (
    //     <RatingModal
    //       visible={this.state.displayRating}
    //       onRequestClose={() => this.closeModalRating()}
    //       ratingScore={ratingScore}
    //       onNewRating={(inRating: number) =>
    //         this.newRating(inRating, offer as Receipt)
    //       }
    //     />
    //   )
    // }

    let qrModal = null
    if (this.state.displayQR) {
      qrModal = (
        <QRModal
          visible={this.state.displayQR}
          onRequestClose={() => this.closeModalQR()}
          qrData={{receipt_code: receipt_code}}
          title={headerName}
          // title={this.offer!.offer_qty + 'x ' + headerName}
        />
      )
    }

    // Need to use Dimensions for the ScrollView crappiness.
    const fullWidth = Dimensions.get('window').width //full width

    return (
      <View style={Styles.common.mainContainer}>
        {notificationModal}
        {ratingModal}
        {qrModal}
        <Header
          titleStyle={styles.headerText as TextStyle}
          left="back"
          title={headerName}
          navigation={this.props.navigation}
        />
        <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
          {bodyView}
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0
  },
  headerText: {
    fontSize: 20
  },
  upper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%'
    // paddingTop: 20,
    // paddingBottom: 10,
    // paddingHorizontal: 30,
    // backgroundColor: 'pink'
  },
  favoritesWrapper: {
    position: 'absolute',
    top: 20,
    right: 30,
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'green',
  },
  tileFavoritesText: {
    color: Styles.colors.brightRed
  },
  picAndPriceWrapper: {
    width: '100%',
    // width: 225,
    // height: 165,
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
    // backgroundColor: 'green',
  },
  picWrapper: {
    width: '100%'
    // borderRadius: 10,
    // backgroundColor: Styles.colors.backgroundWhite,
    // backgroundColor: 'pink',
  },
  pic: {
    height: 200,
    width: '100%',
    // borderRadius: 10,
    backgroundColor: Styles.colors.lightGrey
  },
  itemPricesWrapper: {
    position: 'absolute',
    bottom: 0,
    right: 30,
    zIndex: 100,
    flexDirection: 'row',
    // height: 50,
    // width: 175,
    paddingHorizontal: 20,
    paddingVertical: 5,
    // justifyContent: 'flex-end',
    // borderWidth: 5,
    // borderColor: Styles.colors.backgroundWhite,
    // borderColor: 'red',
    backgroundColor: Styles.colors.lightBlue1,
    borderRadius: 10
  },
  itemPriceLeftWrapper: {
    // borderWidth: 1, borderColor: 'red',
    // justifyContent: 'flex-end',
    // alignItems: 'flex-end',
  },
  itemPriceSale: {
    // fontFamily: Styles.fonts.mainFontBold,
    marginRight: 5,
    fontSize: 26,
    // lineHeight: 30,
    // color: Styles.colors.textBlue,
    color: Styles.colors.textWhite
  },
  itemPriceRightWrapper: {
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceDiscount: {
    textAlign: 'right',
    paddingRight: 5,
    fontSize: 12
  },
  itemPriceOriginal: {
    // fontSize: 20,
    lineHeight: 18,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
    // textDecorationColor: 'red',
  },
  timesWrapper: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5
    // backgroundColor: 'blue',
  },
  ratingWrapper: {
    marginTop: 10,
    width: 114
    // backgroundColor: 'green',
  },
  ratingStars: {
    fontFamily: Styles.fonts.awesomeSolid,
    height: 20,
    width: '100%',
    color: Styles.colors.disabledGrey,
    fontSize: 20
  },
  filledStars: {
    position: 'absolute',
    top: 0,
    color: Styles.colors.textBlue
    // backgroundColor: 'red',
  },
  distanceAndAddressWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    // width: '100%',
    borderColor: Styles.colors.textInputBorder,
    borderWidth: 1,
    borderRadius: 10,
    // For Android.
    elevation: 5,
    borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.

    // For iOS.
    shadowOffset: {width: 1, height: 1},
    shadowColor: 'grey',
    shadowOpacity: 0.5,
    backgroundColor: 'white',
    shadowRadius: 3
  },
  distanceWrapper: {
    flexDirection: 'row',
    marginLeft: 20
  },
  distanceIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    marginRight: 5
  },
  storeNameText: {
    fontSize: 18
  },
  postalAddressText: {
    fontSize: 14,
    color: Styles.colors.disabledGrey,
    lineHeight: 18
  },
  mid: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.backgroundWhite
    // backgroundColor: 'blue',
  },
  midLeft: {
    // flex: 1,
    width: 85,
    justifyContent: 'center',
    alignItems: 'center', // Makes Picker disappear. Need to offset with width: '100%' or flex: 1 on Picker.
    paddingHorizontal: 5,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.lightGrey
  },
  // inputPicker: {
  //     // flex: 1,
  //     // width: '100%',
  //     // height: '100%',
  //     width: '100%',
  //     height: 30,  // Making it smaller than default makes it disappear on some phones?
  //     // borderWidth: 1, borderColor: 'red',
  //     // backgroundColor: 'yellow',
  // },
  itemQtyText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 20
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
    // flex: 1,
  },
  sellByDateText: {
    fontSize: 14
  },
  pickupIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'pink',
  },
  pickupIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    width: 50,
    // height: 30,
    // lineHeight: 40,
    // marginHorizontal: 10,
    textAlign: 'center'
  },
  lower: {
    flex: 1,
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 5,
    justifyContent: 'flex-start',
    alignItems: 'center'
    // backgroundColor: 'cyan',
    // borderWidth: 1, borderColor: 'red',
  },
  productNameWrapper: {
    marginTop: 10
    // backgroundColor: 'yellow',
  },
  productName: {
    textAlign: 'center',
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 18
  },
  productDesc: {
    marginTop: 5,
    paddingHorizontal: 30
    // backgroundColor: 'cyan',
  },

  lowerBodyNotBoughtWrapper: {
    width: '100%',
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'pink',
  },
  productBuyPriceWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    // alignItems: 'center',
    marginTop: 20
    // backgroundColor: 'cyan',
  },
  productBuyTitle: {
    fontSize: 16,
    marginRight: 10
  },
  productBuyPrice: {
    // fontFamily: Styles.fonts.mainFontBold,
    fontSize: 30,
    textAlign: 'center'
  },
  productBuyButtonView: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
    // backgroundColor: 'lime',
  },
  productBuyButtonTitleWrapper: {
    height: 30,
    width: 200,
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center'
    // backgroundColor: 'yellow',
    // position: 'relative',
  },
  productBuyButtonTitleLines: {
    height: '50%',
    width: '100%',
    borderTopWidth: 0.5,
    // borderTopColor: 'black',
    borderLeftWidth: 0.5,
    // borderLeftColor: 'black',
    borderRightWidth: 0.5
    // borderRightColor: 'black',
    // backgroundColor: 'grey',
  },
  productBuyButtonTitle: {
    alignSelf: 'center',
    position: 'absolute',
    top: 5,
    backgroundColor: Styles.colors.backgroundWhite,
    width: 80,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  productBuyButton: {
    marginVertical: 5,
    marginHorizontal: 10,
    width: 150,
    height: 50
  },
  productBuyButtonWrapper: {
    flexDirection: 'row'
    // backgroundColor: 'cyan',
  },
  lowerBodyWrapper: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
    // borderWidth: 1, borderColor: 'red',
  },
  lowerBodyQtyAndPrice: {
    fontSize: 20
  },
  lowerBodyBoughtWrapper: {
    width: '100%',
    flexDirection: 'row',
    marginTop: 5,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center'
    // borderWidth: 1, borderColor: 'red',
    // backgroundColor: 'cyan',
  },
  lowerBodyBoughtTextWrapper: {
    flexShrink: 1
    // borderWidth: 1, borderColor: 'blue',
  },
  lowerBodyBoughtTextTitle: {
    color: Styles.colors.brightRed,
    fontSize: 30,
    textAlign: 'center'
  },
  lowerBodyBoughtText: {
    marginTop: 5,
    fontSize: 14
  },
  lowerBodyPickedUpTextWrapper: {
    width: '100%',
    padding: 20,
    borderRadius: 10,
    backgroundColor: Styles.colors.darkBlue2,
    justifyContent: 'center',
    alignItems: 'center'
  },
  lowerBodyPickedUpTitle: {
    fontSize: 50,
    color: Styles.colors.textWhite
  },
  lowerBodyPickedUpText: {
    fontSize: 14,
    color: Styles.colors.textWhite,
    textAlign: 'center'
  },
  lowerBodyQRButton: {
    width: 100,
    height: 100,
    margin: 10
  },
  lowerBodyQRButtonText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 80
  },
  infoSectionWrapper: {
    width: '95%',
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginTop: 20
  },
  infoSectionText: {textAlign: 'center'},
  infoSectionCol: {flexBasis: '33%'},
  itemImageWrapper: {
    width: '100%'
    // marginVertical: 5,
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceWrapper: {
    flexDirection: 'row',
    width: '93%'
  },
  itemPriceOriginalStrike: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    textDecorationColor: 'red'
  },
  itemsSmallText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {minSize: 12}),
    flex: 1
  },
  itemStandardText: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: scaledSize(16, {minSize: 12})
  },
  sectionTitle: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(18),
    marginTop: 20
  }
})

// const pickerSelectStyles = StyleSheet.create({
//   // underline: {
//   //     borderTopWidth: 0,
//   //     // borderTopColor: '#888988',
//   //     // marginHorizontal: 4,
//   //     // backgroundColor: 'pink',
//   // },
//   inputAndroid: {
//     width: '100%',
//     height: 30,
//     margin: 0,
//     // color: Styles.colors.textBlack,
//     color: 'black',
//     // textAlign: 'center',  // Doesn't work on Android. Blegh.
//     paddingRight: 30
//     // backgroundColor: 'pink',
//   },
//   inputIOS: {
//     width: '100%',
//     height: 30,
//     margin: 0,
//     // color: Styles.colors.textBlack,
//     color: 'black',
//     textAlign: 'center',
//     paddingRight: 30
//     // backgroundColor: 'pink',
//   },
//   viewContainer: {
//     margin: 0
//     // backgroundColor: 'pink',
//   },
//   arrow: {
//     fontFamily: Styles.fonts.awesomeSolid,
//     fontSize: 25
//     // color: 'black',
//   }
// })
