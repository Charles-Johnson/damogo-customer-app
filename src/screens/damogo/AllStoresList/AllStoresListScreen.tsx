import React from 'react'
import {BackHandler} from 'react-native'
import Config from 'src/config/Config'

import ApiConn from 'src/services/ApiConn'
import {Listener} from 'src/screens/damogo/StoreOffers/StoreOffersScreen'
import AllStoresList from './components/AllStoresList'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

export type AllStoresListNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoTabNavParamList, 'AllStoresList'>,
  StackNavigationProp<MainStackParamList>
>
export default class AllStoresListScreen extends React.Component<{
  navigation: AllStoresListNavigation
}> {
  state = {
    refreshing: false,
    refreshToggle: false,
    showEmpty: false,
    toastVisible: false,
    toastMessage: ''
  }
  removeBlurListener: () => void = this.props.navigation.addListener(
    'blur',
    () => {
      this.backHandler && this.backHandler.remove()
    }
  )
  removeFocusListener: () => void = this.props.navigation.addListener(
    'focus',
    () => {
      this.backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        this.handleBackPress
      )
      this.refreshList()
    }
  )
  exitAllow = false
  allFilters = null
  backHandler: Listener | null = null
  timeOut?: number | undefined

  handleBackPress = () => {
    if (Config.filterSearch) {
      Config.filterSearch = ''
      this.setState({refreshToggle: !this.state.refreshToggle}, () => {
        this.refreshList()
      })
      return true
    } else if (this.exitAllow) {
      BackHandler.exitApp()
      // TODO go to homescreen
    }
    this.toast2Seconds()
    this.exitAllow = true
    setTimeout(() => {
      this.exitAllow = false
    }, 3000)
    return true
  }
  componentDidMount() {
    Config.log(3, 'AllStoresList: componentDidMount.')
    // Listen for any changes in the templates list.
    Config.addOffersUpdatedListener(this.offersUpdatedHandler) // Can't use an anonymous arrow function here, since we need the reference to remove, later.

    // TODO
    if (typeof Config.notificationNavigation === 'function') {
      Config.notificationNavigation() // If there was a notification that opened the app, do whatever it needs.
      Config.notificationNavigation = null
    }
  }

  componentWillUnmount() {
    Config.log(3, 'AllStoresList: componentWillUnmount.')
    this.backHandler && this.backHandler.remove()
    this.removeBlurListener && this.removeBlurListener()
    this.removeFocusListener && this.removeFocusListener()
    Config.removeOffersUpdatedListener(this.offersUpdatedHandler) // Should be the same function and reference as when it was added, prior.
  }

  offersUpdatedHandler = () => {
    // Have to bind here, since the function reference has to be the same when adding and removing.
    Config.log(3, 'AllStoresList: offersUpdatedHandler: handler: List updated.')

    this.setState({
      refreshToggle: !this.state.refreshToggle,
      refreshing: false,
      showEmpty: Config.allOffers.length === 0
    }) // Stop the spinner! Refresh page with results!
  }

  refreshList = () => {
    Config.log(3, 'AllStoresList: refreshList.')

    this.setState({refreshing: true, showEmpty: false}) // Start the spinner!
    // ApiConn.getListOfTemplates(Config.pageSize, this.currentOffset);  // Get new list of uploads from the API server!

    Config.filterSearch = Config.filterSearch.trim()
    ApiConn.getStores() // Get new list of uploads from the API server!
  }
  toast2Seconds = (message = Config.i18n('backToQuit')) => {
    if (this.timeOut) {
      clearTimeout(this.timeOut)
      this.setState({toastMessage: '', toastVisible: false})
    }
    this.setState({toastMessage: message, toastVisible: true})
    this.timeOut = setTimeout(() => {
      this.setState({toastVisible: false, toastMessage: ''})
    }, 2500)
  }

  onTextChange = (inStr: string) => {
    Config.filterSearch = inStr
    this.setState({refreshToggle: !this.state.refreshToggle})
    if (inStr === '') {
      this.refreshList()
    }
  }
  render() {
    const {navigation} = this.props
    Config.log(5, 'AllStoresList: render,')

    return (
      <AllStoresList
        {...this.state}
        {...{
          navigation
        }}
        onRefresh={this.refreshList}
        onTextChange={this.onTextChange}
      />
    )
  }
}
