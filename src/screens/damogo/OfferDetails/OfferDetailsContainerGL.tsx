import React, {useState, useEffect, useRef} from 'react'
import Config, {Notification} from 'src/config/Config'
import {OfferDetailBrowseParams} from 'src/navigation'
import {useOfferQuery} from 'src/apollo/generated'
import OfferDetails from './components/OfferDetails'
import LoadingPopup from 'src/components/LoadingPopup'
import {OfferDetailNavigation} from './OfferDetailsOrReceiptScreen'
import {View, Text, SafeAreaView} from 'react-native'

type Props = {
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailBrowseParams
}

const OfferDetailsContainer = (props: Props) => {
  const {navigationParams} = props

  const [refreshToggle, setRefreshToggle] = useState(false)
  const receipt_code = useRef('')
  const {data, error, loading, refetch} = useOfferQuery({
    variables: {
      parameters: {
        storeId: navigationParams.store.id,
        productId: navigationParams.product_id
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

      receipt_code.current = data.receipt_code
      refetch()
    }
  }

  const offer = data && data.offer
  if (error) {
    return (
      <SafeAreaView>
        <Text style={{textAlign: 'center', marginTop: 50}}>
          Error has occured
        </Text>
      </SafeAreaView>
    )
  }
  if (!offer) {
    return <LoadingPopup />
  }
  return (
    <OfferDetails
      refreshToggle={refreshToggle}
      setRefreshToggle={setRefreshToggle}
      loading={loading}
      offer={offer}
      refetch={refetch}
      error={error}
      navigation={props.navigation}
      navigationParams={props.navigationParams}
    />
  )
}
export default OfferDetailsContainer
