import React from 'react'
import {StyleSheet, TouchableOpacity, View, Text} from 'react-native'
import Analytics from 'appcenter-analytics'
import FBCollage from 'react-native-fb-collage'
import {SimpleKey} from 'src/config/Lang'
import {displayScheduledTime} from 'src/damogo-models/Store'
import {Receipt} from 'src/damogo-models'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import DGButton from 'src/components/DGButton'

import ApiConn from 'src/services/ApiConn'
import {StoreSummary} from 'src/damogo-models/StoreSummary'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import {displayDiscount} from 'src/utils/displayDiscount'
import {compareTime} from '../helpers'
import {OfferDetailReceiptParams} from 'src/navigation'
import {OfferDetailNavigation} from '../OfferDetailsScreenGL'
type Props = {
  receipts: Receipt[]
  navigationParams: OfferDetailReceiptParams
  navigation: OfferDetailNavigation
  refreshToggle: boolean
  setRefreshToggle(b: boolean | ((b: boolean) => boolean)): void
}
const ReceiptsDetail = (props: Props) => {
  const {receipts, setRefreshToggle, navigationParams} = props
  const {receipt_code} = navigationParams
  // const {} = useSingleStoreQuery({variables: {}})
  let original_price = 0
  let sale_price = 0
  const recieptStatusCode = receipts[0].order_status_code

  receipts.forEach(offer => {
    original_price += offer.original_price
    sale_price += offer.sale_price
  })
  // Store pic or default pic.
  Config.log(5, 'OfferDetail: renderReceiptsDetail: receipts: ', receipts)

  let notifyBell = null

  function displayQRButton(i18nKey: SimpleKey) {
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
  function showPickedUp(receipt: Receipt) {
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
  function showCancelled() {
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
  function checkFullPaymentAndReload() {
    return ApiConn.checkFullPayment(receipt_code).then(result => {
      Config.log(
        3,
        'OfferDetail: buySuccess: orderPaid: SUCCESS: result:',
        result
      )

      setRefreshToggle(false)
      // this.reload()
    })
  }
  function showWaitingForPaymentConfirmation() {
    return (
      <View style={styles.lowerBodyBoughtWrapper}>
        <View style={styles.lowerBodyBoughtTextWrapper}>
          <DGText
            style={styles.lowerBodyBoughtTextTitle}
            onPress={() => {
              this.setState({refreshing: true})
              checkFullPaymentAndReload().catch(_ => {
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
  function renderReceiptItem(store: StoreSummary, items: Receipt[]) {
    return (
      <View style={styles.infoSectionWrapper}>
        <View style={{flexDirection: 'row', marginBottom: 10}}>
          <View style={styles.infoSectionCol}>
            <Text style={[styles.infoSectionText, {fontWeight: 'bold'}]}>
              {Config.i18n('placeholderName')}
            </Text>
          </View>
          <View style={styles.infoSectionCol}>
            <Text style={[styles.infoSectionText, {fontWeight: 'bold'}]}>
              {Config.i18n('quantity')}
            </Text>
          </View>
          <View style={styles.infoSectionCol}>
            <Text style={[styles.infoSectionText, {fontWeight: 'bold'}]}>
              {Config.i18n('offerTotalTitle')}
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
  function renderLowerBody() {
    if (recieptStatusCode === 'S') {
      return displayQRButton('offerBoughtTitle')
    }
    if (recieptStatusCode === 'R') {
      return displayQRButton('offerReservedTitle')
    }
    if (recieptStatusCode === 'P') {
      return showPickedUp(receipts[0])
    }
    if (recieptStatusCode === 'C') {
      return showCancelled()
    }
    if (recieptStatusCode === 'W') {
      return showWaitingForPaymentConfirmation()
    }
    return null
  }
  const notifyShowModal = () => {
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
    if (compareTime(Config.notifyTime, newTimeForCheck)) {
      Config.notifyTime = newTimeForCheck
      Config.log(
        5,
        'OfferDetail: notifyShowModal: compareTime: true: new Config.notifyTime',
        Config.notifyTime
      )
    }
  }
  if (recieptStatusCode !== 'C') {
    notifyBell = (
      <TouchableOpacity
        style={styles.pickupIconWrapper}
        onPress={() => notifyShowModal()}>
        <DGText style={styles.pickupIcon}>{'\uf0f3'}</DGText>
      </TouchableOpacity>
    )
  }

  return (
    <View style={[Styles.common.mainBody, styles.mainBody]}>
      <View style={styles.upper}>
        <View style={styles.itemImageWrapper}>
          <FBCollage
            height={scaledSize(150, {minSize: 140, maxSize: 160})}
            images={receipts.map(({image_path}) =>
              image_path ? Config.apiUrl + image_path : Config.images.noFoodPic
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
      <View style={[styles.mid, Styles.common.dropShadowShallow]}>
        <View style={styles.midRight}>
          <View style={styles.pickupTextWrapper}>
            <DGText style={styles.pickupText}>
              {store.store_type === 'SHAR'
                ? Config.i18n('whatsappSharer')
                : Config.i18n('storePickup') +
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
            <Text style={styles.itemsSmallText}>
              {Config.i18n('original')}:{' '}
            </Text>
            <Text
              style={[styles.itemStandardText, styles.itemPriceOriginalStrike]}>
              {store.displayPrice(Config, original_price)}
            </Text>
          </View>
          <View style={styles.itemPriceWrapper}>
            <Text style={styles.itemsSmallText}>
              {Config.i18n('salePrice')}:{' '}
            </Text>
            <Text style={styles.itemStandardText}>
              {store.displayPrice(Config, sale_price)}
            </Text>
          </View>
          {store.store_type === 'FARM' && (
            <View style={styles.itemPriceWrapper}>
              <Text style={styles.itemsSmallText}>
                {Config.i18n('adminFee')}:{' '}
              </Text>
              <Text style={styles.itemStandardText}>
                {store.displayPrice(Config, 5000)}
              </Text>
            </View>
          )}
          <View style={styles.itemPriceWrapper}>
            <Text style={styles.itemsSmallText}>
              {Config.i18n('offerDetailDiscount')}:{' '}
            </Text>
            <Text style={styles.itemStandardText}>
              {displayDiscount(sale_price, original_price)}
            </Text>
          </View>
        </>
      )}
      {renderReceiptItem(store, receipts)}
      <View style={styles.lower}>
        <View style={styles.lowerBodyWrapper}>{renderLowerBody()}</View>
      </View>
    </View>
  )
}

export default ReceiptsDetail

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
  },
  favoritesWrapper: {
    position: 'absolute',
    top: 20,
    right: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },
  tileFavoritesText: {
    color: Styles.colors.brightRed
  },
  picAndPriceWrapper: {
    width: '100%',
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  picWrapper: {
    width: '100%'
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
    paddingHorizontal: 20,
    paddingVertical: 5,
    backgroundColor: Styles.colors.lightBlue1,
    borderRadius: 10
  },
  itemPriceLeftWrapper: {},
  itemPriceSale: {
    marginRight: 5,
    fontSize: 26,
    color: Styles.colors.textWhite
  },
  itemPriceRightWrapper: {},
  itemPriceDiscount: {
    textAlign: 'right',
    paddingRight: 5,
    fontSize: 12
  },
  itemPriceOriginal: {
    // fontSize: 20,
    // textDecorationColor: 'red',
    lineHeight: 18,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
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
    textAlign: 'center'
  },
  lower: {
    flex: 1,
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 5,
    justifyContent: 'flex-start',
    alignItems: 'center'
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
    fontSize: 30,
    textAlign: 'center'
  },
  productBuyButtonView: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  },
  productBuyButtonTitleWrapper: {
    height: 30,
    width: 200,
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  productBuyButtonTitleLines: {
    height: '50%',
    width: '100%',
    borderTopWidth: 0.5,
    borderLeftWidth: 0.5,
    borderRightWidth: 0.5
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
  },
  actionBtn: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    minWidth: 150,
    marginTop: scaledSize(20),
    backgroundColor: Styles.colors.pantone299c,
    borderRadius: 3,
    flexBasis: '40%'
  },
  actionBtnBuy: {
    backgroundColor: Styles.colors.backgroundWhite,
    borderWidth: 1,
    borderColor: Styles.colors.pantone299c
  }
})

const pickerSelectStyles = StyleSheet.create({
  inputAndroid: {
    width: '100%',
    height: 30,
    margin: 0,
    color: 'black',
    // textAlign: 'center',  // Doesn't work on Android. Blegh.
    paddingRight: 30
  },
  inputIOS: {
    width: '100%',
    height: 30,
    margin: 0,
    color: 'black',
    textAlign: 'center',
    paddingRight: 30
  },
  viewContainer: {
    margin: 0
  },
  arrow: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25
  }
})
