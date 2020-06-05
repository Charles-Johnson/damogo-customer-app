import React, {useState, useEffect} from 'react'
import {View, TouchableOpacity, SafeAreaView} from 'react-native'
import Config, {Notification} from 'src/config/Config'
import DGText from 'src/components/DGText'

import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'
import StoreOffers from './components/StoreOffers'
import {useQuery} from '@apollo/react-hooks'
import {STORE_QUERY} from '../AllStoresList/apollo'
import {Store, StoresParameters} from 'src/apollo/generated'
import {toNumber} from 'src/utils/numberUtils'
import {version} from 'src/../build.json'

export type Listener = {remove: () => void}

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'StoreOffers'>
  route: RouteProp<MainStackParamList, 'StoreOffers'>
}

type Data = {stores: Store[]}
type Variables = {parameters: StoresParameters}

const StoreOffersScreen = (props: Props) => {
  const [refreshToggleFavs, setRefreshToggleFavs] = useState(false) // Using separate one, because refreshToggle is also tied to the Flatlist.
  const [refreshToggle, setRefreshToggle] = useState(false)
  
  
  const {data, loading, error} = useQuery<Data, Variables>(STORE_QUERY, {
    variables: {
      parameters: {
        appVersion: {
          major: toNumber(version.major),
          minor: toNumber(version.minor),
          patch: toNumber(version.maintenance)
        }
      }
    }
  })
  const store_id = props.route.params.store_id
  const store = data?.stores.find(_store => _store.id === store_id)
  console.log('store ',store)

  useEffect(() => {
    componentDidMount()
    return () => {
      componentWillUnmount()
    }
  }, [])

  function componentDidMount() {
    Config.log(3, 'StoreOffers: componentDidMount. store_id:', store_id)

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

  const notificationsUpdatedHandler = (data: Notification) => {
    Config.log(
      3,
      'StoreOffers: notificationsUpdatedHandler: handler: List updated.'
    )

    if (data.type && (data.type === 'CANCELLED' || data.type === 'NEWOFFER')) {
      // First, close other dialog/modals.
      refreshList()
    }
  }

  function refreshList() {
    Config.log(3, 'StoreOffers: refreshList.')
    setRefreshToggle(bool => !bool)
  }

  return (
    <SafeAreaView>
      <View>
        <DGText>I am offer details screen</DGText>
      </View>
      <StoreOffers
        navigation={props.navigation}
        route={props.route}
        refreshToggle={refreshToggle}
      />
      <TouchableOpacity onPress={props.navigation.goBack}>
        <DGText>{refreshToggleFavs ? 'Back' : ''}</DGText>
      </TouchableOpacity>
    </SafeAreaView>
  )
}
export default StoreOffersScreen
