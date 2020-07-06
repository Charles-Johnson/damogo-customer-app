import React, {useState, useRef, useEffect} from 'react'
import {BackHandler} from 'react-native'
import Config from 'src/config/Config'
import {useQuery} from '@apollo/react-hooks'
import {Listener} from 'src/screens/damogo/StoreOffers/StoreOffersScreen'
import AllStoresList from './components/AllStoresListGL'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {STORES_QUERY} from './apollo'
import {Store, StoresParameters} from 'src/apollo/generated'
import {toNumber} from 'src/utils/numberUtils'
import {version} from 'src/../build.json'

export type AllStoresListNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoTabNavParamList, 'AllStoresList'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: AllStoresListNavigation
}
type Data = {stores: Store[]}
type Variables = {parameters: StoresParameters}

const AllStoresListScreen = (props: Props) => {
  const [refreshToggle, setRefreshToggle] = useState<boolean | null>(null)
  const [showEmpty, setShowEmpty] = useState(false)
  const backHandler = useRef<Listener | null>(null)

  const {data, loading, refetch} = useQuery<Data, Variables>(STORES_QUERY, {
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
    console.log('I am mounted')
    Config.log(3, 'AllStoresList: componentDidMount.')

    // TODO
    if (typeof Config.notificationNavigation === 'function') {
      Config.notificationNavigation() // If there was a notification that opened the app, do whatever it needs.
      Config.notificationNavigation = null
    }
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
    refetch().then(({data: refetchData}) => {
      setShowEmpty(refetchData.stores.length < 0)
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
  Config.log(5, 'AllStoresList: render,')

  return (
    <AllStoresList
      {...{
        navigation,
        loading,
        refreshToggle,
        showEmpty
      }}
      stores={(data && data.stores) || []}
      onRefresh={refreshList}
      onTextChange={onTextChange}
    />
  )
}
export default AllStoresListScreen
