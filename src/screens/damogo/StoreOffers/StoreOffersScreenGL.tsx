import React, {useState, useRef, useEffect} from 'react'
import {View, TouchableOpacity, SafeAreaView} from 'react-native'
import Config, {Notification} from 'src/config/Config'
import DGText from 'src/components/DGText'

import {Offer, StoreOffersType} from 'src/damogo-models'

import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'

export type Listener = {remove: () => void}

type Props = {
  navigation: StackNavigationProp<MainStackParamList, 'StoreOffers'>
  route: RouteProp<MainStackParamList, 'StoreOffers'>
}

type State = {
  refreshing: boolean
  refreshToggle: boolean
  refreshToggleFavs: boolean
  toastVisible: boolean
  toastMessage: string
  directionAndroidModal: boolean
}

export default (props: Props) => <StoreOffers {...props} />

const StoreOffers = (props: Props) => {
  const [refreshing, setRefreshing] = useState(false)
  const [refreshToggle, setRefreshToggle] = useState(false)
  const [refreshToggleFavs, setRefreshToggleFavs] = useState(false) // Using separate one, because refreshToggle is also tied to the Flatlist.
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [directionAndroidModal, setDirectionAndroidModal] = useState(false)

  const store_id = props.route.params.store_id
  const storeAndOffers = useRef<StoreOffersType>()
  const timeOut = useRef<number | undefined>()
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
  }

  return (
    <SafeAreaView>
      <View>
        <DGText>I am offer details screen</DGText>
      </View>
      <TouchableOpacity onPress={props.navigation.goBack}>
        <DGText>Back</DGText>
      </TouchableOpacity>
    </SafeAreaView>
  )
}
