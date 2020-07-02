import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  BackHandler
} from 'react-native'
import Analytics from 'appcenter-analytics'

import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/components/DGText'
import FilterModal from 'src/components/FilterModal'
import DGToastMessage from 'src/components/DGToastMessage'
import {Store} from 'src/damogo-models'

import ApiConn from 'src/services/ApiConn'
import {Listener} from 'src/screens/damogo/StoreOffers/StoreOffersScreen'
import StoreItem from 'src/components/StoreItem'
import HomeNavHeader from 'src/components/HomeNavHeader'
import FilterIcon from 'assets/svgs/filter-icon.svg'
import SearchIcon from 'assets/svgs/search.svg'
import Covid19SafetyLink from 'src/damogo-ui/Covid19SafetyLink'

import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoTabNavParamList, MainStackParamList} from 'src/navigation'
import {CompositeNavigationProp} from '@react-navigation/native'
import {StackNavigationProp} from '@react-navigation/stack'

export default class AllStoresListOld extends React.Component<{
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<DamogoTabNavParamList, 'AllStoresList'>,
    StackNavigationProp<MainStackParamList>
  >
}> {
  state = {
    refreshing: false,
    refreshToggle: false,
    refreshToggleFavs: false, // Using separate one, because refreshToggle is also tied to the Flatlist.
    filterVisible: false,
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
  flatListRef: FlatList<Store> | null = null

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

  filterPressed = () => {
    Config.log(3, 'AllStoresList: filterPressed.')
    Analytics.trackEvent('Filter clicked')

    this.setState({filterVisible: true})
  }

  closeFilter = () => {
    Config.log(3, 'AllStoresList: closeFilter.')
    Config.log(
      5,
      'AllStoresList: closeFilter: filters:',
      JSON.parse(Config.filters)
    )
    Analytics.trackEvent('Filter closed', {Filters: Config.filters})

    // this.allFilters = inFilters;

    this.setState({filterVisible: false})

    this.refreshList()
  }

  scrollToTop = () => {
    Config.log(3, 'AllStoresList: scrollToTop.')
    this.flatListRef!.scrollToOffset({
      animated: true,
      offset: 0
    })
  }

  render() {
    Config.log(5, 'AllStoresList: render,')

    return (
      <View style={[Styles.common.mainContainer, styles.mainContainer]}>
        <HomeNavHeader
          leftIcon={<SearchIcon />}
          rightIcon={<FilterIcon onPress={this.filterPressed} />}
          onChangeText={(inStr: string) => {
            Config.filterSearch = inStr
            this.setState({refreshToggle: !this.state.refreshToggle})
            if (inStr === '') {
              this.refreshList()
            }
          }}
          onEndEditing={this.refreshList}
          inputValue={Config.filterSearch}
        />
        <Covid19SafetyLink
          currentLocale={Config.lang}
          label={Config.i18n('donateGoods')}
          textStyle={{lineHeight: 20, fontSize: 12}}
        />

        {this.state.toastVisible ? (
          <DGToastMessage message={this.state.toastMessage} />
        ) : null}
        <View style={[Styles.common.mainBody, styles.mainBody]}>
          {this.state.filterVisible ? (
            <FilterModal onClose={this.closeFilter} />
          ) : null}
          {this.state.showEmpty ? (
            <TouchableOpacity
              style={{marginTop: 20}}
              onPress={this.filterPressed}>
              <View>
                <DGText style={styles.reminderText}>
                  {Config.i18n('emptyOffersList')}
                </DGText>
              </View>
            </TouchableOpacity>
          ) : (
            <>
              <FlatList
                ref={ref => {
                  this.flatListRef = ref
                }}
                style={styles.flatList}
                data={Config.allOffers}
                renderItem={({item}) => (
                  <StoreItem {...{item, ...this.props}} />
                )}
                keyExtractor={(store: Store) => store.store_id.toString()}
                extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
                onRefresh={this.refreshList} // For pull-down refreshing.
                refreshing={this.state.refreshing}
              />
              <TouchableOpacity
                style={styles.floatButton}
                onPress={this.scrollToTop}>
                <DGText style={styles.floatButtonIcon}>{'\uf062'}</DGText>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: 'rgb(240, 255, 255)'
  },
  mainBody: {
    padding: 3,
    paddingBottom: 0
  },
  flatList: {
    width: '100%'
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  },
  floatButton: {
    position: 'absolute',
    backgroundColor: Styles.colors.backgroundWhite,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    bottom: 15,
    right: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },
  floatButtonIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 20,
    color: Styles.colors.medBlue2
  }
})
