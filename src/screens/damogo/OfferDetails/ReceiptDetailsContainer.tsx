import React, {useState, useEffect, useRef} from 'react'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'
import Config, {Notification} from 'src/config/Config'
import ApiConn from 'src/services/ApiConn'
import {OfferDetailReceiptParams} from 'src/navigation'
import RecieptDetails from './components/RecieptDetails'
import {OfferDetailNavigation} from './OfferDetailsScreen'
import {WeeklySchedule} from 'src/damogo-models/Store'

type Props = {
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailReceiptParams
}

const OfferReceiptContainer = (props: Props) => {
  const {navigationParams} = props

  const [displayNotify, setDisplayNotify] = useState(false)
  const [displayRating, setDisplayRating] = useState(
    () => navigationParams.action === 'REVIEW'
  )
  const [displayQR, setDisplayQR] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshToggle, setRefreshToggle] = useState(false)
  const pickupSchedule = useRef<WeeklySchedule | null>(null)
  const receipts = useRef<Receipt[]>([])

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
      // TODO discuss if we need to show rating modal if reciept screen changes to picked up status
      // setDisplayRating(data.type === 'PICKEDUP')
      getRecieptDetail()
    }
  }

  function getRecieptDetail() {
    Config.log(3, 'OfferDetail: getOfferDetail.')
    setRefreshing(true)
    ApiConn.getOrderDetailsByReceiptCode(navigationParams.receipt_code)
      .then(async results => {
        Config.log(
          5,
          'OfferDetail: refreshList: getOrderDetailsByReceiptCode: results:',
          results
        )
        receipts.current = results
        console.log('results', results)
        const store = await ApiConn.getStoresById(results[0].store.store_id)
        pickupSchedule.current = store.pickupSchedule(results[0])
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

  return (
    <RecieptDetails
      displayNotify={displayNotify}
      displayRating={displayRating}
      displayQR={displayQR}
      refreshing={refreshing}
      refreshToggle={refreshToggle}
      navigation={props.navigation}
      navigationParams={props.navigationParams}
      receipts={receipts.current}
      newRating={newRating}
      setRefreshToggle={setRefreshToggle}
      setRefreshing={setRefreshing}
      setDisplayNotify={setDisplayNotify}
      setDisplayRating={setDisplayRating}
      setDisplayQR={setDisplayQR}
      reload={getRecieptDetail}
      pickupSchedule={pickupSchedule.current}
    />
  )
}
export default OfferReceiptContainer
