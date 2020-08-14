import React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  TextStyle,
  Dimensions,
  Text
} from 'react-native'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import NotificationModal from 'src/components/NotificationModal'
import {OfferDetailNavigation, OfferDetailRoute} from '../OfferDetailsScreenGL'
import Offer from 'src/damogo-models/OfferDetails'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import RatingModal from 'src/components/RatingModal'
import ReceiptsDetail from './ReceiptsDetail'
import {OfferQuery} from 'src/apollo/generated'
import OfferDetail from './OfferDetail'
import QRModal from 'src/components/QRModal'
import {WeeklySchedule} from 'src/damogo-models/Store'
const fullWidth = Dimensions.get('window').width //full width

type Props = {
  reload: () => void
  newRating: (inNew: number, reciept: Receipt) => void
  displayNotify: boolean
  displayRating: boolean
  displayQR: boolean
  refreshing: boolean
  refreshToggle: boolean
  loading: boolean
  data: OfferQuery | undefined
  refetch: () => {}
  error: any
  pickupSchedule: WeeklySchedule | undefined
  navigation: OfferDetailNavigation
  route: OfferDetailRoute
  receipts: Receipt[]
  setDisplayNotify: (b: boolean) => void
  setDisplayRating: (b: boolean) => void
  setDisplayQR: (b: boolean) => void
}
const OfferOrRecieptDetails = (props: Props) => {
  const {
    newRating,
    displayNotify,
    displayRating,
    displayQR,
    refreshing,
    receipts,
    pickupSchedule,
    navigation,
    route,
    setDisplayNotify,
    setDisplayRating,
    setDisplayQR,
    data
    // refreshToggle,
    // loading,
    // refetch,
    // error,
    // reload,
  } = props
  let headerName = ''
  let bodyView = null
  let ratingScore = 0
  let receipt_code = ''
  const navigationParams = route.params
  const isBrowse = navigationParams.type === 'RECEIPT'
  const offer = (data && data.offer) || null

  if (!offer) {
    return (
      <View>
        <Text>Offer not available</Text>
      </View>
    )
  }
  if (
    refreshing ||
    (isBrowse && offer === null) ||
    (!isBrowse && receipts.length === 0) ||
    pickupSchedule === undefined
  ) {
    return <LoadingPopup />
  } else {
    if (!isBrowse) {
      receipt_code = receipts[0].receipt_code
      headerName = `${Config.i18n('receiptCode')}: ${receipt_code}`
      bodyView = (
        <ReceiptsDetail receipts={receipts} pickupSchedule={pickupSchedule} />
      )
    } else {
      headerName = (offer && offer.name) || ''
      bodyView = <OfferDetail offer={offer} pickupSchedule={pickupSchedule} />
    }
    // ratingScore =offer.rating;
  }
  function closeModalQR() {
    Config.log(3, 'OfferDetail: closeModalRating.')
    setDisplayQR(false)
  }
  function closeModalNotify() {
    Config.log(3, 'OfferDetail: closeModalNotify.')

    setDisplayNotify(false)
  }
  function newNotifyTime(inTime: string) {
    Analytics.trackEvent('OfferDetail: Notification: newNotifyTime')
    Config.log(3, 'OfferDetail: newNotifyTime: inTime:', inTime)
    Config.notifyTime = inTime
    closeModalNotify()
  }
  function closeModalRating() {
    Config.log(3, 'OfferDetail: closeModalRating.')

    setDisplayRating(false)
  }
  return (
    <View style={Styles.common.mainContainer}>
      {displayNotify ? (
        <NotificationModal
          visible={displayNotify}
          onRequestClose={() => closeModalNotify()}
          notifyTime={Config.notifyTime}
          notifyData={{type: 'REMINDER', receipt_code: receipt_code}}
          onTimeSubmit={(inTime: string) => newNotifyTime(inTime)}
        />
      ) : null}
      {displayRating && receipts[0].order_id && (
        <RatingModal
          visible={displayRating}
          onRequestClose={() => closeModalRating()}
          ratingScore={ratingScore}
          onNewRating={(inRating: number) => newRating(inRating, receipts[0])}
        />
      )}
      {displayQR && (
        <QRModal
          visible={displayQR}
          onRequestClose={() => closeModalQR()}
          qrData={{receipt_code: receipt_code}}
          title={headerName}
          // title={offer!.offer_qty + 'x ' + headerName}
        />
      )}
      <Header
        titleStyle={styles.headerText as TextStyle}
        left="back"
        //@ts-ignore
        right={
          navigationParams.type === 'BROWSE'
            ? {
                icon: '\uf07a',
                onPress: isBrowse ? navigationParams.navigateToCart : () => {},
                showBadge: true,
                store: (offer as Offer).store,
                offers: navigationParams.offers
              }
            : undefined
        }
        title={headerName}
        navigation={navigation}
      />
      <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
        {bodyView}
      </ScrollView>
    </View>
  )
}

export default OfferOrRecieptDetails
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
