import React from 'react'
import {StyleSheet, View, ScrollView, Dimensions, TextStyle} from 'react-native'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import NotificationModal from 'src/components/NotificationModal'
// import RatingModal from 'src/components/RatingModal'
import QRModal from 'src/components/QRModal'
import {OfferDetailReceiptParams} from 'src/navigation'
import ReceiptsDetailBody from './ReceiptsDetailBody'
import {OfferDetailNavigation} from '../OfferDetailsScreen'
import {WeeklySchedule} from 'src/damogo-models/Store'
const fullWidth = Dimensions.get('window').width //full width

type Props = {
  displayNotify: boolean
  displayRating: boolean
  displayQR: boolean
  refreshing: boolean
  refreshToggle: boolean
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailReceiptParams
  receipts: Receipt[]
  reload: () => void
  newRating: (inNew: number, reciept: Receipt) => void
  setDisplayNotify: (b: boolean) => void
  setDisplayRating: (b: boolean) => void
  setDisplayQR: (b: boolean) => void
  setRefreshToggle: (s: boolean) => void
  setRefreshing: (s: boolean) => void
  pickupSchedule: WeeklySchedule | null
}
const OfferOrRecieptDetails = (props: Props) => {
  const {
    displayNotify,
    // displayRating,
    displayQR,
    refreshing,
    receipts,
    refreshToggle,
    navigationParams,
    navigation,
    // newRating,
    setDisplayNotify,
    setDisplayRating,
    setDisplayQR,
    setRefreshToggle,
    setRefreshing,
    reload,
    pickupSchedule
  } = props
  if (refreshing || receipts.length === 0 || pickupSchedule === null) {
    return <LoadingPopup />
  }

  // let ratingScore = 0
  const receipt_code = receipts[0].receipt_code
  const headerName = `${Config.i18n('receiptCode')}: ${receipt_code}`

  // ratingScore =offer.rating;
  function closeModalQR() {
    Config.log(3, 'RecieptDetails: closeModalRating.')
    setDisplayQR(false)
  }
  function closeModalNotify() {
    Config.log(3, 'RecieptDetails: closeModalNotify.')

    setDisplayNotify(false)
  }
  function newNotifyTime(inTime: string) {
    Analytics.trackEvent('RecieptDetails: Notification: newNotifyTime')
    Config.log(3, 'RecieptDetails: newNotifyTime: inTime:', inTime)
    Config.notifyTime = inTime
    closeModalNotify()
  }
  // function closeModalRating() {
  //   Config.log(3, 'RecieptDetails: closeModalRating.')

  //   setDisplayRating(false)
  // }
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
      {/* {displayRating && receipts[0] && receipts[0].order_id && (
        <RatingModal
          visible={displayRating}
          onRequestClose={() => closeModalRating()}
          ratingScore={ratingScore}
          onNewRating={(inRating: number) => newRating(inRating, receipts[0])}
        />
      )} */}
      {displayQR && (
        <QRModal
          visible={displayQR}
          onRequestClose={() => closeModalQR()}
          qrData={{receipt_code: receipt_code}}
          title={headerName}
        />
      )}
      <Header
        titleStyle={styles.headerText as TextStyle}
        title={headerName}
        // left="back"
        // navigation={navigation}
        left={{
          icon: '\uf053',
          onPress: () => {
            Config.log(
              5,
              'previos_route is',
              props.navigationParams.previos_route
            )
            // navigate to StoreOffers if previous route was StoreCartScreen.
            // instead of navigating back to RecieptDetails, it should navigate Store offers after purchasing items because RecieptDetails might not have any offers available after the purchase
            if (props.navigationParams.previos_route === 'StoreCartScreen') {
              navigation.navigate('StoreOffers', {
                store_id: receipts[0].store.store_id
              })
            } else {
              navigation.goBack()
            }
          }
        }}
        navigation={undefined}
      />
      <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
        <ReceiptsDetailBody
          receipts={receipts}
          navigationParams={navigationParams}
          navigation={props.navigation}
          refreshToggle={refreshToggle}
          pickupSchedule={pickupSchedule}
          reload={reload}
          setRefreshToggle={setRefreshToggle}
          setRefreshing={setRefreshing}
          setDisplayNotify={setDisplayNotify}
          setDisplayRating={setDisplayRating}
          setDisplayQR={setDisplayQR}
        />
      </ScrollView>
    </View>
  )
}

export default OfferOrRecieptDetails

const styles = StyleSheet.create({
  headerText: {
    fontSize: 20
  }
})
