import React, {useState, useRef, useEffect} from 'react'
import {BackHandler} from 'react-native'
import Config from 'src/config/Config'
import AllStoresList from './components/AllStoresList'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {toNumber} from 'src/utils/numberUtils'
import {version} from 'src/../build.json'
import {useStoresQuery, StoresDocument, StoresQuery} from 'src/apollo/generated'
import {Listener} from '../StoreOffers/StoreOffersScreen'

export type AllStoresListNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoTabNavParamList, 'AllStoresList'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: AllStoresListNavigation
}

const AllStoresListScreen = (props: Props) => {
  const [refreshToggle, setRefreshToggle] = useState<boolean | null>(null)
  const [showEmpty, setShowEmpty] = useState(false)
  const backHandler = useRef<Listener | null>(null)
  const refetched = useRef<boolean>(false)

  const {data, loading, refetch, variables, fetchMore} = useStoresQuery({
    variables: {
      parameters: {
        appVersion: {
          major: toNumber(version.major),
          minor: toNumber(version.minor),
          patch: toNumber(version.maintenance)
        },
        storeCategories: JSON.parse(Config.filters).storesEnabled,
        location: {
          // longitude: 0,
          // latitude: 0,
          longitude: Config.lon,
          latitude: Config.lat
        }
      },
      pagination: {
        first: 5,
        after: 0
      }
    },
    notifyOnNetworkStatusChange: true,
    onCompleted: ({nearbyStores}) => {
      console.log('nearbyStores', nearbyStores)
    }
    // fetchPolicy: 'network-only'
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
    Config.filterSearch = Config.filterSearch.trim()
    refetch({
      parameters: {
        ...variables!.parameters,
        search: Config.filterSearch
      }
    })
      .then(() => {
        refetched.current = true
        Config.notifyOffersUpdatedListeners() //regenerate pins in storesMap screen
      })
      .catch(() => {})
  }
  const onLoadMore = () => {
    if (!data || !data.nearbyStores.pageInfo.hasNextPage) {
      console.log('Inside return')
      return
    }
    const after = data.nearbyStores.pageInfo.endCursor
    console.log('after', after)
    fetchMore({
      query: StoresDocument,
      variables: {
        parameters: variables!.parameters,
        pagination: {
          after: after,
          first: 5
        }
      },
      updateQuery: (previousResult, {fetchMoreResult}) => {
        if (!fetchMoreResult) {
          return previousResult
        }

        const previousEntry = previousResult.nearbyStores
        const newStores = fetchMoreResult.nearbyStores.stores
        const pageInfo = fetchMoreResult.nearbyStores.pageInfo
        const res: StoresQuery = {
          nearbyStores: {
            __typename: previousEntry.__typename,
            pageInfo: pageInfo,
            stores: [...previousEntry.stores, ...newStores]
          }
        }
        return res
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
  const filteredStores = (data && data.nearbyStores.stores) || []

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
    />
  )
}
export default AllStoresListScreen
