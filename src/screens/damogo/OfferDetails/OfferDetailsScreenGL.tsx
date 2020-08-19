import React, {useState, useEffect} from 'react'
import Analytics from 'appcenter-analytics'
import {Receipt} from 'src/damogo-models'
import Config, {Notification} from 'src/config/Config'
import ApiConn from 'src/services/ApiConn'
import {MainStackParamList, OfferDetailBrowseParams} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {RouteProp} from '@react-navigation/native'
import {useOfferQuery} from 'src/apollo/generated'
import OfferOrRecieptDetails from './components/OfferOrRecieptDetails'
import LoadingPopup from 'src/components/LoadingPopup'

type Props = {
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailBrowseParams
}

export type OfferDetailRoute = RouteProp<MainStackParamList, 'OfferDetail'>

export type OfferDetailNavigation = StackNavigationProp<
  MainStackParamList,
  'OfferDetail'
>

// Display component for choosing a number.
const OfferDetailsScreen = (props: Props) => {
  const {navigationParams} = props

  let receipts: Receipt[] = []

  const [displayNotify, setDisplayNotify] = useState(false)
  const [displayRating, setDisplayRating] = useState(false)
  const [displayQR, setDisplayQR] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshToggle, setRefreshToggle] = useState(false)
  const {data, error, loading, refetch} = useOfferQuery({
    variables: {
      parameters: {
        storeId: navigationParams.store.id,
        productId: navigationParams.product_id
      }
    }
  })
  console.log('navigationParams', navigationParams)
  console.log('data', data, 'error', error, 'loading', loading)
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

      refetch()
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
    refetch()

    if (navigationParams.type === 'BROWSE') {
      navigationParams.refreshStoreOffers() // Refresh the parent's component, as well.
      props.navigation.replace('OfferDetail', {
        // for displaying receipt after purchase, later on receipt will be different screen anyway
        type: 'RECEIPT',
        receipt_code: ''
        // receipt_code: receipt_code.current || ''
      })
    }
  }
  const offer = data && data.offer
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
      navigationParams={props.navigationParams}
    />
  )
}
export default OfferDetailsScreen
