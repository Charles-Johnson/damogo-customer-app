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
  const [showEmpty, setShowEmpty] = useState(false)
  const backHandler = useRef<Listener | null>(null)
  const refetched = useRef<boolean>(false)
  const hasNext = useRef(true)
  const after = useRef(FETCH_COUNT)
  const st = {
    parameters: {
      appVersion: {
        major: 2,
        minor: 3,
        patch: 0
      },
      storeCategories: [
        'RESTAURANT',
        'COFFEE_SHOP',
        'BAKERY',
        'GROCERY',
        'FARM_PRODUCE'
      ],
      location: {
        longitude: 126.840258,
        latitude: 37.444753419453136
      },
      onlyWithOffers: true
    },
    pagination: {
      first: 8,
      after: 0
    }
  }
  const vars = {
    parameters: getStoreParameters(),
    pagination: {
      first: FETCH_COUNT,
      after: 0
    }
  }
  console.log('vars', JSON.stringify(vars))
  const fetching = useRef(false)
  const {
    data,
    loading,
    refetch,
    variables,
    fetchMore,
    error
  } = useNearbyStoresQuery({
    //@ts-ignore
    variables: st,
    notifyOnNetworkStatusChange: true,
    fetchPolicy: 'network-only',
    nextFetchPolicy: 'network-only'
  })
  console.log('fetched data', data)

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

  const refreshList = (clearCache?: boolean) => {
    Config.log(3, 'AllStoresList: refreshList.')

    setShowEmpty(false)
    Config.filterSearch = Config.filterSearch.trim()
    if (clearCache) {
      console.log('clear cache')
      client.cache.reset()
    }
    refetch({
      parameters: {
        ...getStoreParameters(),
        search: Config.filterSearch
      },
      pagination: {
        first: FETCH_COUNT,
        after: 0
      }
    })
      .then(({data: _data}) => {
        if (_data) {
          const {nearbyStores} = _data
          hasNext.current = nearbyStores.pageInfo.hasNextPage
          after.current = nearbyStores.pageInfo.endCursor
        }
        refetched.current = true
        // Config.notifyOffersUpdatedListeners() //regenerate pins in storesMap screen
      })
      .catch(() => {})
  }
  const onLoadMore = () => {
    if (!hasNext.current || fetching.current) {
      return
    }
    fetching.current = true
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
      showEmpty={
        showEmpty ||
        (!loading && refetched.current && filteredStores.length === 0)
      }
      navigation={navigation}
      loading={loading}
      refreshToggle={refreshToggle}
      stores={filteredStores}
      onRefresh={refreshList}
      onTextChange={onTextChange}
      setRefreshToggle={setRefreshToggle}
      onLoadMore={onLoadMore}
      error={error}
    />
  )
}
export default AllStoresListScreen
