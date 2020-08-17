import React, {useRef, useState, useEffect} from 'react'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'
import Config, {Notification} from 'src/config/Config'
import ApiConn from 'src/services/ApiConn'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {RouteProp} from '@react-navigation/native'
import {useOfferQuery} from 'src/apollo/generated'
import OfferOrRecieptDetails from './components/OfferOrRecieptDetails'
import LoadingPopup from 'src/components/LoadingPopup'

type Props = {
  navigation: OfferDetailNavigation
  route: OfferDetailRoute
}

export type OfferDetailRoute = RouteProp<MainStackParamList, 'OfferDetail'>

export type OfferDetailNavigation = StackNavigationProp<
  MainStackParamList,
  'OfferDetail'
>

// Display component for choosing a number.
const OfferDetailsScreen = (props: Props) => {
  const navigationParams = props.route.params
  const isReceipt = navigationParams.type === 'RECEIPT'
  const receipt_code = useRef(
    navigationParams.type === 'RECEIPT'
      ? navigationParams.receipt_code
      : undefined
  )
  // const pickupSchedule = useRef(
  //   navigationParams.type === 'BROWSE'
  //     ? navigationParams.pickupSchedule
  //     : undefined
  // )

  let receipts: Receipt[] = []

  const [displayNotify, setDisplayNotify] = useState(false)
  const [displayRating, setDisplayRating] = useState(false)
  const [displayQR, setDisplayQR] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshToggle, setRefreshToggle] = useState(false)
  const {data, error, loading, refetch} = useOfferQuery({
    variables: {
      parameters: {
        storeId: 80,
        productId: 581
      }
    }
  })
  useEffect(() => {
    componentDidMount()
    return () => {
      componentWillUnmount()
    }
  }, [])

  function refreshListener() {
    setRefreshToggle(s => !s)
  }
  function componentDidMount() {
    console.log(receipts)
    Config.log(3, 'OfferDetail: componentDidMount.')
    Config.log(
      5,
      'OfferDetail: componentDidMount. navigation',
      navigationParams
    )

    if (
      navigationParams.type === 'RECEIPT' &&
      navigationParams.action === 'REVIEW'
    ) {
      // showReviewDialog = true
    }

    Config.addNotificationsListener(notificationsUpdatedHandler) // Listen for notifications.
    Config.addCartListener(refreshListener)
    if (isReceipt) {
      getRecieptDetail()
    }
  }

  function componentWillUnmount() {
    Config.log(3, 'OfferDetail: componentWillUnmount.')

    Config.removeNotificationsListener(notificationsUpdatedHandler)
    Config.removeCartListener(refreshListener)
  }

  function notificationsUpdatedHandler(data: Notification) {
    Config.log(
      3,
      'OfferDetail: notificationsUpdatedHandler: handler: List updated.'
    )

    if (
      (data.type === 'PICKEDUP' || data.type === 'CANCELLED') &&
      data.receipt_code
    ) {
      // First, close other dialog/modals.
      setDisplayNotify(false)
      setDisplayQR(false)
      setDisplayRating(false)

      receipt_code.current = data.receipt_code
      if (isReceipt) {
        getRecieptDetail()
      } else {
        refetch()
      }
    }
  }

  function getRecieptDetail() {
    if (navigationParams.type === 'RECEIPT') {
      Config.log(3, 'OfferDetail: getOfferDetail.')
      setRefreshing(true)
      ApiConn.getOrderDetailsByReceiptCode(navigationParams.receipt_code)
        .then(async results => {
          Config.log(
            5,
            'OfferDetail: refreshList: getOrderDetailsByReceiptCode: results:',
            results
          )
          // const store = await ApiConn.getStoresById(results[0].store.store_id)
          // pickupSchedule.current = store.pickupSchedule(results[0])
          receipts = results

          setRefreshing(false)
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
          setRefreshing(false)
        })
    }
  }

  function closeModalRating() {
    Config.log(3, 'OfferDetail: closeModalRating.')

    setDisplayRating(false)
  }

  function newRating(inNew: number, reciept: Receipt) {
    Config.log(3, 'OfferDetail: newRating: inNew:', inNew)

    closeModalRating()
    setRefreshing(true)

    ApiConn.addRating(reciept.store.store_id, reciept.order_id, inNew)
      .then(() => {
        Config.log(5, 'OfferDetail: newRating: addRating.')
        setRefreshing(false)
      })
      .catch((error: Error) => {
        Analytics.trackEvent('ERROR', {
          'newRating: addRating': JSON.stringify(error)
        })
        Config.log(1, 'OfferDetail: newRating: addRating: CATCH: error:', error)
        setRefreshing(false)
      })
  }

  function reload() {
    if (isReceipt) {
      getRecieptDetail()
    } else {
      refetch()
    }

    if (navigationParams.type === 'BROWSE') {
      navigationParams.refreshStoreOffers() // Refresh the parent's component, as well.
      props.navigation.replace('OfferDetail', {
        // for displaying receipt after purchase, later on receipt will be different screen anyway
        type: 'RECEIPT',
        receipt_code: receipt_code.current || ''
      })
    }
  }
  const offer = data && data.offer
  console.log('error ', error)
  console.log('offer ', offer)
  if (!offer) {
    return <LoadingPopup />
  }
  return (
    <OfferOrRecieptDetails
      newRating={newRating}
      displayNotify={displayNotify}
      displayRating={displayRating}
      displayQR={displayQR}
      refreshing={refreshing}
      refreshToggle={refreshToggle}
      setRefreshToggle={setRefreshToggle}
      loading={loading}
      offer={offer}
      refetch={refetch}
      error={error}
      reload={reload}
      receipts={receipts}
      setDisplayNotify={setDisplayNotify}
      setDisplayRating={setDisplayRating}
      setDisplayQR={setDisplayQR}
      navigation={props.navigation}
      route={props.route}
    />
  )
}
export default OfferDetailsScreen
