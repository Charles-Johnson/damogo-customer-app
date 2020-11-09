import React, {useState, useRef, useEffect, useMemo} from 'react'
import {BackHandler} from 'react-native'
import Config from 'src/config/Config'
import AllStoresList from './components/AllStoresList'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {
  NearbyStoresQuery,
  NearbyStoresQueryVariables,
  useNearbyStoresQuery
} from 'src/apollo/generated'
import {Listener} from '../StoreOffers/StoreOffersScreen'
import {getStoreParameters} from 'src/helpers'
import client from 'src/apollo/client'
// import client from 'src/apollo/client'

export type AllStoresListNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoTabNavParamList, 'AllStoresList'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: AllStoresListNavigation
}
export type FilterParams = NearbyStoresQueryVariables['parameters']
const FETCH_COUNT = 8

const INITIAL_PAG = {
  first: FETCH_COUNT,
  after: 0
}

const AllStoresListScreen = (props: Props) => {
  const [refreshToggle, setRefreshToggle] = useState<boolean | null>(null)
  const backHandler = useRef<Listener | null>(null)
  const hasNext = useRef(true)
  const after = useRef(FETCH_COUNT)
  const [params, setParams] = useState(useMemo(() => getStoreParameters(), []))
  useEffect(() => {
    client.resetStore()
  }, [params])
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
      parameters: params,
      pagination: INITIAL_PAG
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
        console.log('loadmore pageInfo', nearbyStores.pageInfo)
        after.current = nearbyStores.pageInfo.endCursor
        hasNext.current = nearbyStores.pageInfo.hasNextPage
        fetching.current = false
      }
    })
  }
  const resetCache = (updatedParams: FilterParams) => {
    client.clearStore().then(() => {
      after.current = 0
      hasNext.current = true
      setParams(updatedParams)
      setRefreshToggle(b => !b)
    })
  }
  const onTextChange = (inStr: string) => {
    Config.filterSearch = inStr.trim()
    setRefreshToggle(bool => !bool)
    if (inStr === '') {
      resetCache({...params, search: ''})
    }
  }

  const {navigation} = props
  const filteredStores =
    (data && data.nearbyStores && data.nearbyStores.stores) || []

  return (
    <AllStoresList
      showEmpty={filteredStores.length === 0 && !loading && !error}
      navigation={navigation}
      loading={loading}
      refreshToggle={refreshToggle}
      stores={filteredStores}
      onRefresh={refetch}
      onTextChange={onTextChange}
      onLoadMore={onLoadMore}
      error={error}
      onFilterClose={(p: FilterParams) => resetCache({...params, ...p})}
      onEditEnd={() => resetCache({...params, search: Config.filterSearch})}
    />
  )
}
export default AllStoresListScreen
