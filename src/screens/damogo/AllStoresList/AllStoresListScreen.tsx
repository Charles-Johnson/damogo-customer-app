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
import {useStoresQuery, StoresParameters} from 'src/apollo/generated'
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
  const params: StoresParameters = {
    appVersion: {
      major: toNumber(version.major),
      minor: toNumber(version.minor),
      patch: toNumber(version.maintenance)
    },
    storeCategories: JSON.parse(Config.filters).storesEnabled
  }
  if (Config.filterSearch) {
    params.search = Config.filterSearch
  }
  const {data, loading, refetch} = useStoresQuery({
    variables: {
      parameters: params
    },
    notifyOnNetworkStatusChange: true
  })
  useEffect(() => {
    componentDidMount()
    return () => {
      componentWillUnmount()
    }
  }, [])

  useEffect(() => {
    if (refreshToggle !== null) {
      refreshList()
    }
  }, [refreshToggle])

  const componentDidMount = () => {
    Config.log(3, 'AllStoresList: componentDidMount.')
  }

  const componentWillUnmount = () => {
    Config.log(3, 'AllStoresList: componentWillUnmount.')
    backHandler.current && backHandler.current.remove()
    removeBlurListener()
    removeFocusListener()
  }

  const removeBlurListener: () => void = props.navigation.addListener(
    'blur',
    () => {
      backHandler.current && backHandler.current.remove()
    }
  )
  const removeFocusListener: () => void = props.navigation.addListener(
    'focus',
    () => {
      backHandler.current = BackHandler.addEventListener(
        'hardwareBackPress',
        handleBackPress
      )
      refreshList()
    }
  )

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
    refetch().then(() => {
      refetched.current = true
      Config.notifyOffersUpdatedListeners() //regenerate pins in storesMap screen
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
  const filteredStores = Config.applyFiltersGL((data && data.stores) || [])

  return (
    <AllStoresList
      {...{
        navigation,
        loading,
        refreshToggle
      }}
      showEmpty={
        showEmpty ||
        (!loading && refetched.current && filteredStores.length === 0)
      }
      stores={filteredStores}
      onRefresh={refreshList}
      onTextChange={onTextChange}
    />
  )
}
export default AllStoresListScreen
