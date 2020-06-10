import React, {useState, useEffect} from 'react'
import Config, {Notification} from 'src/config/Config'

import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import StoreOffers from './components/StoreOffers'
import {useQuery} from '@apollo/react-hooks'
import {Store} from 'src/apollo/generated'
import {STORE_QUERY} from './apollo/queries'

export type Listener = {remove: () => void}

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'StoreOffers'>
  route: RouteProp<MainStackParamList, 'StoreOffers'>
}

type Data = {store: Store}
type Variables = {id: number}

const StoreOffersScreen = (props: Props) => {
  const [, setRefreshToggleFavs] = useState(false) // Using separate one, because refreshToggle is also tied to the Flatlist.
  // const [refreshToggle] = useState(false)
  console.log('props ', props)
  const store_id = props.route.params.store_id
  console.log('store_id ', store_id)

  const {data, refetch, loading} = useQuery<Data, Variables>(STORE_QUERY, {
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

  const refreshList = () => {
    Config.log(3, 'StoreOffers: refreshList.')
    refetch()
  }
  return (
    <StoreOffers
      navigation={props.navigation}
      route={props.route}
      refreshToggle={loading || false}
      store={data && data.store}
      refreshList={refreshList}
    />
  )
}
export default StoreOffersScreen
