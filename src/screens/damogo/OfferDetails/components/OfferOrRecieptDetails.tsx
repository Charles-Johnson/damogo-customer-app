import React from 'react'
import {
  StyleSheet,
  View,
  ScrollView,
  Dimensions,
  Text,
  TextStyle
} from 'react-native'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import NotificationModal from 'src/components/NotificationModal'
import {OfferDetailNavigation} from '../OfferDetailsScreenGL'
import RatingModal from 'src/components/RatingModal'
import {OfferFieldsFragment} from 'src/apollo/generated'
import OfferDetail from './OfferDetail'
import QRModal from 'src/components/QRModal'
import {OfferDetailBrowseParams} from 'src/navigation'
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
  refetch: () => {}
  error: any
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailBrowseParams
  receipts: Receipt[]
  offer: OfferFieldsFragment
  setDisplayNotify: (b: boolean) => void
  setDisplayRating: (b: boolean) => void
  setDisplayQR: (b: boolean) => void
  setRefreshToggle: (s: boolean) => void
}
const OfferOrRecieptDetails = (props: Props) => {
  const {
    newRating,
    displayNotify,
    displayRating,
    displayQR,
    refreshing,
    receipts,
    setDisplayNotify,
    setDisplayRating,
    setDisplayQR,
    refreshToggle,
    setRefreshToggle,
    loading,
    offer,
    error,
    navigationParams,
    navigation
  } = props
  let headerName = ''
  let bodyView = null
  let ratingScore = 0
  let receipt_code = ''
  const isBrowse = navigationParams.type === 'BROWSE'

  if (error) {
    //temporary
    return (
      <View>
        <Text>Error has occured</Text>
      </View>
    )
  }

  if (
    refreshing ||
    loading ||
    (isBrowse && offer === null) ||
    (!isBrowse && receipts.length === 0)
  ) {
    return <LoadingPopup />
  } else {
    // if (navigationParams.type === 'RECEIPT') {
    //   receipt_code = receipts[0].receipt_code
    //   headerName = `${Config.i18n('receiptCode')}: ${receipt_code}`
    //   bodyView = (
    //     <ReceiptsDetail
    //       receipts={receipts}
    //       navigationParams={navigationParams}
    //       navigation={props.navigation}
    //       refreshToggle={refreshToggle}
    //       setRefreshToggle={setRefreshToggle}
    //     />
    //   )
    // } else {
    headerName = (offer && offer.name) || ''
    bodyView = (
      <OfferDetail
        offer={offer}
        navigationParams={navigationParams}
        navigation={props.navigation}
        refreshToggle={refreshToggle}
        setRefreshToggle={setRefreshToggle}
      />
    )
    // }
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
      {!isBrowse && displayRating && receipts[0] && receipts[0].order_id && (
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
                onPress: navigationParams.navigateToCart,
                showBadge: true,
                getCartCount: navigationParams.getCartCount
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
  headerText: {
    fontSize: 20
  }
})
