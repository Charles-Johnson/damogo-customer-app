import React, {ReactElement} from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  FlatList,
  Image,
  BackHandler
} from 'react-native'
import Analytics from 'appcenter-analytics'

import Styles from './common/Styles'
import Config from './common/Config'
import Header from './common/Header'
import DGText from './common/DGText'
import DGTextInput from './common/DGTextInput'
import DGFavorites from './common/DGFavorites'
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
    // width: '100%',
    fontSize: 12
  },
  searchText: {
    flex: 1,
    fontSize: 12
  },
  mainBody: {
    padding: 3,
    paddingBottom: 0
    // backgroundColor: 'red',
  },
  flatList: {
    // padding: 10,  // Padding on the FlatList cancels out the centering. Annoying.
    width: '100%'
    // backgroundColor: 'lime',
  },
  tileOuterWrapper: {
    flex: 1 / 2, // To fix the last row, if there are not enough components to fill the row.
    borderTopWidth: 0, // Sometimes the drop shadow doesn't show unless there's a border.
    elevation: 5,
    margin: 5
    // marginVertical: 5,
  },
  tileInnerWrapper: {
    flex: 1,
    // margin: 5,
    // padding: 5,
    // width: '50%',
    // backgroundColor: 'cyan',
    padding: 5,
    // borderWidth: 1, borderColor: Styles.colors.separatorGrey,
    backgroundColor: Styles.colors.backgroundWhite
  },
  tileUpper: {
    // height: 125,
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'pink',
  },
  tilePic: {
    height: 100,
    // height: 200,
    width: '100%'
    // backgroundColor: 'green',
  },
  thisItemNoItemsOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: Styles.colors.whiteOverlay, // Overlay now is on the whole tile, not just the pic.
    justifyContent: 'center',
    alignItems: 'center'
  },
  thisPicNoItemsOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    // backgroundColor: Styles.colors.whiteOverlay,  // Overlay now is on the whole tile, not just the pic.
    justifyContent: 'center',
    alignItems: 'center'
  },
  thisPicNoItemsText: {
    marginTop: 50,
    color: Styles.colors.textWhite
    // color: Styles.colors.textBlue,
  },
  tilePicPriceOverlay: {
    position: 'absolute',
    height: '100%',
    width: '100%'
    // backgroundColor: Styles.colors.whiteOverlay,
    // justifyContent: 'center',
    // alignItems: 'center',
    // flexDirection: 'row',
    // bottom: 10,
    // height: 30,
  },
  itemDiscountRibbon: {
    position: 'absolute',
    top: 0,
    left: 10,
    width: 26,
    height: 60,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  itemPriceRibbonMain: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 25,
    width: '100%',
    backgroundColor: Styles.colors.backgroundBlue
  },
  itemPriceRibbonBottom: {
    // flexDirection: 'row',
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: 13,
    borderRightColor: Styles.colors.backgroundBlue,
    borderLeftWidth: 13,
    borderLeftColor: Styles.colors.backgroundBlue,
    borderBottomWidth: 13,
    borderBottomColor: 'transparent'
  },
  // itemPriceRibbonTail: {
  //     width: 0,
  //     height: 0,
  //     backgroundColor: 'transparent',
  //     borderStyle: 'solid',
  //     borderRightWidth: 13,
  //     borderRightColor: 'transparent',
  //     borderTopWidth: 13,
  //     borderTopColor: Styles.colors.backgroundBlue,
  // },
  // itemPriceRibbonTailRight: {
  //     transform: [{ rotate: '180deg' }],
  // },
  itemPriceDiscount: {
    textAlign: 'center',
    fontSize: 11,
    color: Styles.colors.textWhite
    // textAlign: 'right',
    // paddingRight: 5,
    // fontSize: 10,
  },
  itemPriceSaleWrapper: {
    position: 'absolute',
    bottom: 5,
    right: 10,
    backgroundColor: Styles.colors.backgroundBlue,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 7,
    // paddingVertical: 0,
    borderRadius: 20
    // borderWidth: 1, borderColor: 'red',
    // justifyContent: 'flex-end',
    // alignItems: 'flex-end',
  },
  noOffersOverlayWrapper: {
    position: 'absolute',
    // transform: [{ rotate: '45deg' }],
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 20
  },
  itemPriceSale: {
    // fontFamily: Styles.fonts.mainFontBold,
    // marginRight: 5,
    fontSize: 20,
    color: Styles.colors.textWhite
    // backgroundColor: 'red',
    // lineHeight: 30,
    // color: Styles.colors.textBlue,
    // color: Styles.colors.textWhite,
  },
  itemPriceOriginalWrapper: {
    position: 'absolute',
    bottom: 27,
    right: 7,
    backgroundColor: Styles.colors.backgroundWhite,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    // paddingVertical: 3,
    borderRadius: 20
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceOriginal: {
    fontSize: 12,
    // lineHeight: 20,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: Styles.colors.textBlue
    // textDecorationColor: 'red',
  },
  tileStoreNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  tileLower: {
    // flexDirection: 'row',
    // height: 90,
    paddingTop: 5
    // backgroundColor: Styles.colors.backgroundWhite,
    // backgroundColor: 'yellow',
  },
  tileLowerTop: {},
  tileLowerBottom: {
    flexDirection: 'row'
    // backgroundColor: 'pink',
  },
  tileLowerLeft: {
    // flex: 1,
    width: 60,
    marginRight: 5
    // backgroundColor: 'yellow',
  },
  tileStoreLeftWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  tileStoreHoursIcon: {
    fontFamily: Styles.fonts.awesomeRegular,
    fontSize: 12,
    marginRight: 5
  },
  tileStoreRatingWrapper: {
    // flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  tileStoreRatingIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.lightBlue2,
    fontSize: 14
    // marginRight: 5,
  },
  tileStoreRatingText: {
    color: Styles.colors.lightBlue2,
    fontSize: 12
  },
  tileStoreHours: {
    flexDirection: 'row'
  },
  tileStoreHoursText: {
    fontSize: 12
  },
  tileFavoritesWrapper: {
    // position: 'absolute',
    // top: 20,
    // right: 30,
    // marginLeft: 15,
    justifyContent: 'center',
    alignItems: 'center'
    // backgroundColor: 'green',
  },
  tileFavorites: {
    // flexDirection: 'row',
  },
  tileFavoritesIcon: {
    fontSize: 16
  },
  tileLowerRight: {
    flex: 1,
    // height: '100%',
    flexDirection: 'row',
    // justifyContent: 'space-around',
    justifyContent: 'flex-end',
    alignItems: 'center'
    // backgroundColor: 'cyan',
  },
  tileNumbersWrapper: {
    // flex: 1,
    // height: '100%',
    marginLeft: 5,
    justifyContent: 'center',
    alignItems: 'center'
    // width: 30,
    // backgroundColor: 'green',
  },
  tileNumbersText: {
    fontFamily: Styles.fonts.mainFontBold,
    // fontSize: 20,
    fontSize: 18
  },
  tileCaptionText: {
    // fontFamily: Styles.fonts.mainFontBold,
    fontSize: 10
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  }
})
