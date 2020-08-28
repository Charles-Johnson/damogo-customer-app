import React, {useState, useEffect} from 'react'
import Config, {Notification} from 'src/config/Config'

import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import StoreOffers from './components/StoreOffers'
import {useSingleStoreQuery, StoreAllFieldsFragment} from 'src/apollo/generated'
import LoadingPopup from 'src/components/LoadingPopup'

export type Listener = {remove: () => void}

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'StoreOffers'>
  route: RouteProp<MainStackParamList, 'StoreOffers'>
}
export type RefreshCallback = (store: StoreAllFieldsFragment) => void

const StoreOffersScreen = (props: Props) => {
  const [, setRefreshToggleFavs] = useState(false) // Using separate one, because refreshToggle is also tied to the Flatlist.
  const store_id = props.route.params.store_id

  const {data, refetch, loading} = useSingleStoreQuery({
    variables: {
      id: store_id
    }
  })
  useEffect(() => {
    componentDidMount()
    return () => {
      componentWillUnmount()
    }
  }, [])

  function componentDidMount() {
    Config.addFavoritesListener(favoritesUpdatedHandler) // Listen for changes in the favorites list.

    Config.addNotificationsListener(notificationsUpdatedHandler) // Listen for notifications.

    // Get templates from API server from beginning.
    refreshList()
  }

  function componentWillUnmount() {
    Config.log(3, 'StoreOffers: componentWillUnmount.')

    Config.removeFavoritesListener(favoritesUpdatedHandler)

    Config.removeNotificationsListener(notificationsUpdatedHandler)
  }

  const favoritesUpdatedHandler = () => {
    Config.log(
      3,
      'StoreOffers: favoritesUpdatedHandler: handler: List updated.'
    )

    setRefreshToggleFavs(state => !state) // Simply refresh. The component will take care of the rest.
    // refreshList();  // So that the numbers update, as well.
  }

  const notificationsUpdatedHandler = (notificationData: Notification) => {
    Config.log(
      3,
      'StoreOffers: notificationsUpdatedHandler: handler: List updated.'
    )

    if (
      notificationData.type &&
      (notificationData.type === 'CANCELLED' ||
        notificationData.type === 'NEWOFFER')
    ) {
      // First, close other dialog/modals.
      refreshList()
    }
  }

  const refreshList = (callBack?: RefreshCallback) => {
    Config.log(3, 'StoreOffers: refreshList.')
    refetch().then(({data: resData}) => {
      if (typeof callBack === 'function' && resData) {
        callBack(resData.store)
      }
    })
  }
  if (data && data.store) {
    return (
      <StoreOffers
        navigation={props.navigation}
        route={props.route}
        refreshToggle={loading || false}
        store={data.store}
        refreshList={refreshList}
      />
    )
  }
  return <LoadingPopup /> // May need to render error message if no store data
}
export default StoreOffersScreen
