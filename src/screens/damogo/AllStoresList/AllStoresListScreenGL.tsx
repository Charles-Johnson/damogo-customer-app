import React, {useState, useRef, useEffect} from 'react'
import {BackHandler} from 'react-native'
import Config from 'src/config/Config'
import {useQuery} from '@apollo/react-hooks'
import {Listener} from 'src/screens/damogo/StoreOffersScreen'
import AllStoresList from './components/AllStoresListGL'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'
import {STORE_QUERY} from './apollo'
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
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const backHandler = useRef<Listener | null>(null)
  const exitAllow = useRef<boolean>(false)
  const timeOut = useRef<NodeJS.Timeout>()

  const {data, loading, refetch} = useQuery<Data, Variables>(STORE_QUERY, {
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
    Config.log(3, 'AllStoresList: componentDidMount.')
    // Listen for any changes in the templates list.
    // Config.addOffersUpdatedListener(offersUpdatedHandler) // Can't use an anonymous arrow function here, since we need the reference to remove, later.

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
    // Config.removeOffersUpdatedListener(offersUpdatedHandler) // Should be the same function and reference as when it was added, prior.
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
    } else if (exitAllow.current) {
      BackHandler.exitApp()
    }
    toast2Seconds()
    exitAllow.current = true
    setTimeout(() => {
      exitAllow.current = false
    }, 3000)
    return true
  }

  const refreshList = () => {
    Config.log(3, 'AllStoresList: refreshList.')

    setShowEmpty(false)

    Config.filterSearch = Config.filterSearch.trim()
    refetch().then(({data: refetchData}) => {
      setShowEmpty(refetchData.stores.length < 0)
    })
  }
  const toast2Seconds = (message = Config.i18n('backToQuit')) => {
    if (timeOut.current) {
      clearTimeout(timeOut.current)
      setToastMessage('')
      setToastVisible(false)
    }
    setToastMessage(message)
    setToastVisible(true)
    timeOut.current = setTimeout(() => {
      setToastVisible(false)
      setToastMessage('')
    }, 2500)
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
        showEmpty,
        toastVisible,
        toastMessage
      }}
      stores={data?.stores || []}
      onRefresh={refreshList}
      onTextChange={onTextChange}
    />
  )
}
export default AllStoresListScreen
