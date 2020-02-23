import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  BackHandler
} from 'react-native'
import Analytics from 'appcenter-analytics'

import Styles from './common/Styles'
import Config from './common/Config'
import Header from './common/Header'
import DGText from './common/DGText'
import DGTextInput from './common/DGTextInput'
import FilterModal from './common/FilterModal'
import DGToastMessage from './common/DGToastMessage'

import {Store} from './models'

import ApiConn from './services/ApiConn'
import {Navigation, Listener} from './StoreOffers'
import StoreItem from './common/StoreItem'

type Props = {
  navigation: Navigation<{}>
}

export default class AllStoresList extends React.Component<Props> {
  state = {
    refreshing: false,
    refreshToggle: false,
    refreshToggleFavs: false, // Using separate one, because refreshToggle is also tied to the Flatlist.
    filterVisible: false,
    showEmpty: false,
    toastVisible: false,
    toastMessage: ''
  }
  blurListener: Listener = this.props.navigation.addListener('willBlur', () => {
    this.backHandler && this.backHandler.remove()
  })
  focusListener: Listener = this.props.navigation.addListener(
    'didFocus',
    () => {
      this.backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        this.handleBackPress
      )
    }
  )
  exitAllow = false
  allFilters = null
  backHandler: Listener | null = null
  timeOut?: NodeJS.Timeout

  handleBackPress = () => {
    if (Config.filterSearch) {
      Config.filterSearch = ''
      this.setState({refreshToggle: !this.state.refreshToggle}, () => {
        this.refreshList()
      })
      return true
    } else if (this.exitAllow) {
      BackHandler.exitApp()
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
    this.blurListener && this.blurListener.remove()
    this.focusListener && this.focusListener.remove()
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

  renderHeaderTitle() {
    Config.log(3, 'AllStoresList: renderHeaderTitle.')
    return (
      <DGTextInput
        styleWrapper={styles.searchHeader}
        style={styles.searchText}
        placeholder={Config.i18n('headerSearchPlaceholder')}
        onChangeText={(inStr: string) => {
          Config.filterSearch = inStr
          this.setState({refreshToggle: !this.state.refreshToggle})
        }}
        onEndEditing={this.refreshList}
        value={Config.filterSearch}
        icon={'\uf002'}
        iconWrapperStyle={{width: 25, paddingLeft: 7}}
        iconRight={'\uf00d'}
        iconRightWrapperStyle={{width: 20}}
        iconRightClick={() => {
          Config.filterSearch = ''
          this.refreshList()
        }}
        maxLength={50}
      />
    )
  }

  render() {
    const {navigation} = this.props
    Config.log(5, 'AllStoresList: render,')

    return (
      <View style={[Styles.common.mainContainer, styles.mainContainer]}>
        <Header
          left="drawer"
          title={this.renderHeaderTitle()}
          right={{
            // icon: '\uf0b0',
            icon: Config.images.filterIcon,
            onPress: this.filterPressed
          }}
        />
        {/* TODO detect visible or not */}
        {/* 2 condition screen seen and article seen for close and close forever */}
        {/* {(JSON.parse(Config.news).article_seen === "no") ? < DGPopUpNews /> : null} */}
        {this.state.toastVisible ? (
          <DGToastMessage message={this.state.toastMessage} />
        ) : null}
        <View style={[Styles.common.mainBody, styles.mainBody]}>
          {this.state.filterVisible ? (
            <FilterModal filters={this.allFilters} onClose={this.closeFilter} />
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
            <FlatList
              style={styles.flatList}
              data={Config.allOffers}
              renderItem={({item}) => <StoreItem {...{item, navigation}} />}
              keyExtractor={(store: Store) => store.store_id.toString()}
              extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
              onRefresh={this.refreshList} // For pull-down refreshing.
              refreshing={this.state.refreshing}
            />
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
  searchHeader: {
    flex: 1,
    fontSize: 12
  },
  searchText: {
    flex: 1,
    fontSize: 12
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
  }
})
