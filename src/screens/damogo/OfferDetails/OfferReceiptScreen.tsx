import React, {useRef, useState, useEffect} from 'react'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'
import Config, {Notification} from 'src/config/Config'
import ApiConn from 'src/services/ApiConn'
import {MainStackParamList, OfferDetailReceiptParams} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {RouteProp} from '@react-navigation/native'
import OfferOrRecieptDetails from './components/OfferOrRecieptDetails'

type Props = {
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailReceiptParams
}

export type OfferDetailRoute = RouteProp<MainStackParamList, 'OfferDetail'>

export type OfferDetailNavigation = StackNavigationProp<
  MainStackParamList,
  'OfferDetail'
>

// Display component for choosing a number.
const OfferDetailsScreen = (props: Props) => {
  const {navigationParams} = props
  const receipt_code = useRef(navigationParams.receipt_code)

  let receipts: Receipt[] = []

  const [displayNotify, setDisplayNotify] = useState(false)
  const [displayRating, setDisplayRating] = useState(false)
  const [displayQR, setDisplayQR] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshToggle, setRefreshToggle] = useState(false)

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
    getRecieptDetail()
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
      getRecieptDetail()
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
    getRecieptDetail()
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
