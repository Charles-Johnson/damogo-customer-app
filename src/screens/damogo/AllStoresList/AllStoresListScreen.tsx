import React, {useState, useRef, useEffect} from 'react'
import {BackHandler} from 'react-native'
import Config from 'src/config/Config'
import AllStoresList from './components/AllStoresList'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {NearbyStoresQuery, useNearbyStoresQuery} from 'src/apollo/generated'
import {Listener} from '../StoreOffers/StoreOffersScreen'
import {getStoreParameters} from 'src/helpers'
import client from 'src/apollo/client'

export type AllStoresListNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoTabNavParamList, 'AllStoresList'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: AllStoresListNavigation
}

const FETCH_COUNT = 8
const AllStoresListScreen = (props: Props) => {
  const [refreshToggle, setRefreshToggle] = useState<boolean | null>(null)
  const [refreshing, setRefreshing] = useState<boolean>(false)
  const [showEmpty, setShowEmpty] = useState(false)
  const backHandler = useRef<Listener | null>(null)
  const refetched = useRef<boolean>(false)
  const hasNext = useRef(true)
  const after = useRef(FETCH_COUNT)

  const fetching = useRef(false)
  const {
    data,
    loading,
    refetch,
    fetchMore,
    error,
    variables
  } = useNearbyStoresQuery({
    variables: {
      parameters: getStoreParameters(),
      pagination: {
        first: FETCH_COUNT,
        after: 0
      }
    },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
    nextFetchPolicy: 'network-only'
  })

  useEffect(() => {
    const removeBlurListener = props.navigation.addListener('blur', () => {
      backHandler.current && backHandler.current.remove()
    })
    const removeFocusListener = props.navigation.addListener('focus', () => {
      backHandler.current = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackPress
      )
    })
    return () => {
      removeBlurListener()
      removeFocusListener()
    }
  }, [])

  const handleBackPress = () => {
    if (Config.filterSearch) {
      Config.filterSearch = ''
      setRefreshToggle(bool => !bool)
      return true
    } else {
      props.navigation.navigate('HomeScreen')
      return true
    }
  }

  const refreshList = () => {
    Config.log(3, 'AllStoresList: refreshList.')
    setShowEmpty(false)
    setRefreshing(true)
    Config.filterSearch = Config.filterSearch.trim()
    setRefreshToggle(b => !b)
    fetching.current = true
    client.clearStore().then(() => {
      const options = {
        parameters: {
          ...getStoreParameters(),
          search: Config.filterSearch
        },
        pagination: {
          first: FETCH_COUNT,
          after: 0
        }
      }
      Config.log(5, 'options', options)
      refetch(options)
        .then(({data: _data}) => {
          setRefreshing(false)
          fetching.current = false
          if (_data) {
            const {nearbyStores} = _data
            setShowEmpty(nearbyStores.stores.length === 0)
            Config.log(5, 'nearbyStores', nearbyStores)
            hasNext.current = nearbyStores.pageInfo.hasNextPage
            after.current = nearbyStores.pageInfo.endCursor
          }
          refetched.current = true
          // Config.notifyOffersUpdatedListeners() //regenerate pins in storesMap screen
        })
        .catch(() => {
          setRefreshing(false)
        })
    })
  }
  const onLoadMore = () => {
    Config.log(5, 'onLoadMore')
    if (!hasNext.current) {
      return
    }
    fetching.current = true
    Config.log(5, 'after current', after.current)
    fetchMore({
      variables: {
        parameters: variables!.parameters,
        pagination: {
          after: after.current,
          first: FETCH_COUNT
        }
      }
    }).then(res => {
      if (res.data) {
        const {nearbyStores} = res.data as NearbyStoresQuery
        after.current = nearbyStores.pageInfo.endCursor
        hasNext.current = nearbyStores.pageInfo.hasNextPage
        fetching.current = false
      }
    })
  }
  const onTextChange = (inStr: string) => {
    Config.filterSearch = inStr
    setRefreshToggle(bool => !bool)
    if (inStr === '') {
      refreshList()
    }
  }

  const {navigation} = props
  const filteredStores =
    (data && data.nearbyStores && data.nearbyStores.stores) || []

  return (
    <AllStoresList
      showEmpty={showEmpty}
      navigation={navigation}
      loading={loading || refreshing}
      refreshToggle={refreshToggle}
      stores={filteredStores}
      onRefresh={refreshList}
      onTextChange={onTextChange}
      onLoadMore={onLoadMore}
      error={error}
    />
  )
}
export default AllStoresListScreen
