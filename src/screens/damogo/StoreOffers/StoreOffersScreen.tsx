import React, {useState, useEffect} from 'react'
import Config, {Notification} from 'src/config/Config'
import StoreOffers from './components/StoreOffers'
import {useSingleStoreQuery, StoreAllFieldsFragment} from 'src/apollo/generated'
import LoadingPopup from 'src/components/LoadingPopup'
import {MainStackScreenProps} from 'src/navigation'
import {scaledSize} from 'src/damogo-ui/sizeUtils'

export type Listener = {remove: () => void}

type Props = MainStackScreenProps<'StoreOffers'>
export type RefreshCallback = (store: StoreAllFieldsFragment) => void

const StoreOffersScreen = (props: Props) => {
  const [, setRefreshToggleFavs] = useState(false) // Using separate one, because refreshToggle is also tied to the Flatlist.
  const store_id = props.route.params.store_id

  const {data, refetch, loading} = useSingleStoreQuery({
    variables: {
      parameters: {
        id: store_id,
        location: {
          longitude: Config.lon,
          latitude: Config.lat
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

  function componentDidMount() {
    Config.addFavoritesListener(favoritesUpdatedHandler) // Listen for changes in the favorites list.

    Config.addNotificationsListener(notificationsUpdatedHandler) // Listen for notifications.

    // Get templates from API server from beginning.
    refreshList()
  }

  function componentWillUnmount() {
    Config.log(3, 'StoreOffers: componentWillUnmount.')

    Config.removeFavoritesListener(favoritesUpdatedHandler)

    Config.removeNotificationsListener(notificationsUpdatedHandler)
  }

  const favoritesUpdatedHandler = () => {
    Config.log(
      3,
      'StoreOffers: favoritesUpdatedHandler: handler: List updated.'
    )

    setRefreshToggleFavs(state => !state) // Simply refresh. The component will take care of the rest.
    // refreshList();  // So that the numbers update, as well.
  }

  const notificationsUpdatedHandler = (notificationData: Notification) => {
    Config.log(
      3,
      'StoreOffers: notificationsUpdatedHandler: handler: List updated.'
    )

    if (
      notificationData.type &&
      (notificationData.type === 'CANCELLED' ||
        notificationData.type === 'NEWOFFER')
    ) {
      // First, close other dialog/modals.
      refreshList()
    }
  }

  const refreshList = (callBack?: RefreshCallback) => {
    Config.log(3, 'StoreOffers: refreshList.')
    refetch().then(({data: resData}) => {
      if (typeof callBack === 'function' && resData) {
        callBack(resData.store)
      }
    })
  }
  if (data && data.store) {
    return (
      <StoreOffers
        navigation={props.navigation}
        route={props.route}
        refreshToggle={loading || false}
        store={data.store}
        refreshList={refreshList}
      />
    )
  }
  navigateToCart = () => {
    this.props.navigation.navigate('StoreCartScreen', {
      storeAndOffers: this.storeAndOffers as StoreOffersType,
      // () => this.refreshList() is important to get "this" binding
      refreshStoreOffers: (
        callback?: (storeAndOffers: StoreOffersType) => void
      ) => this.refreshList(callback)
    })
  }
  render() {
    Config.log(3, 'StoreOffers: render.')
    if (this.storeAndOffers) {
      const {store} = this.storeAndOffers
      return (
        <View style={Styles.common.mainContainer}>
          {this.state.toastVisible ? (
            <DGToastMessage message={this.state.toastMessage} />
          ) : null}
          <Header
            left="back"
            right={{
              icon: '\uf07a',
              onPress: this.navigateToCart,
              showBadge: true,
              store: store,
              offers: this.avialableoffers
            }}
            title={Config.i18nName(store.store_name)}
            navigation={this.props.navigation}
          />
          {store.cca2 !== 'ID' && (
            <Modal
              animationType="fade"
              transparent={true}
              visible={this.state.directionAndroidModal}>
              <TouchableOpacity
                activeOpacity={1}
                onPressOut={() => {
                  this.setVisibleDirectionAndroid(false)
                }}
                style={styles.modalContent}>
                <TouchableWithoutFeedback>
                  <View style={styles.optionsContainer}>
                    {this.androidList.map((item, index) => {
                      return (
                        <TouchableOpacity
                          style={styles.optionBtn}
                          onPress={() => {
                            this.getDirectionAndroid(index, store)
                          }}
                          key={index}>
                          <DGText style={{color: Styles.colors.textBlue}}>
                            {item}
                          </DGText>
                        </TouchableOpacity>
                      )
                    })}
                    {
                      <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => {
                          this.setVisibleDirectionAndroid(false)
                        }}>
                        <DGText style={{color: 'red'}}>
                          {this.androidListCancel}
                        </DGText>
                      </TouchableOpacity>
                    }
                  </View>
                </TouchableWithoutFeedback>
              </TouchableOpacity>
            </Modal>
          )}
          {this.renderStoreDetails(store)}
        </View>
      )
    } else {
      return <LoadingPopup />
    }
  }
}

const Price = (props: {offer: Offer; store: StoreSummary}) =>
  props.store.store_type === 'SHAR' ? (
    <DGText>{Config.i18n('free')}</DGText>
  ) : (
    <View style={styles.itemPricesWrapper}>
      <View style={styles.itemPriceRightWrapper}>
        <DGText style={styles.itemPriceOriginal}>
          {props.store.displayPrice(Config, props.offer.original_price) || 0}
        </DGText>
      </View>
      <View style={styles.itemPriceLeftWrapper}>
        <DGText style={styles.itemPriceSale}>
          {props.store.displayPrice(Config, props.offer.sale_price) || 0}
        </DGText>
      </View>
    </View>
  )

const ratingStars: TextStyle = {
  fontFamily: Styles.fonts.awesomeSolid,
  minHeight: 20,
  width: '100%',
  color: Styles.colors.disabledGrey,
  fontSize: scaledSize(20)
}

const filledStars: TextStyle = {
  position: 'absolute',
  top: 0,
  color: Styles.colors.textBlue
}

const styles = StyleSheet.create({
  mainBody: {
    paddingBottom: 0
  },
  modalContent: {
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: '#00000070'
  },
  optionsContainer: {
    width: '80%',
    backgroundColor: Styles.colors.bgCreamyWhite,
    alignItems: 'center',
    borderRadius: 10
  },
  optionBtn: {
    height: 50,
    width: '100%',
    padding: 10,
    borderBottomColor: Styles.colors.separatorGrey,
    borderBottomWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  cancelBtn: {
    height: 50,
    width: '100%',
    padding: 10,
    alignItems: 'center',
    borderRadius: 10,
    justifyContent: 'center'
  },
  upper: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingBottom: 10
  },
  listHeader: {
    width: '100%'
  },
  picWrapper: {
    width: '100%',
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  pic: {
    height: 200,
    width: '100%',
    backgroundColor: Styles.colors.greyLight1
  },
  picOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    backgroundColor: Styles.colors.blueLight1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 10
  },
  offerTotalNum: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(30),
    marginRight: 10
    // color: Styles.colors.textWhiteCreamy,
  },
  offerTotalText: {
    fontSize: scaledSize(18),
    color: Styles.colors.textWhiteCreamy
  },
  timesWrapper: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5
    // backgroundColor: 'blue',
  },
  ratingAndFavsWrapper: {
    flexDirection: 'row'
  },
  ratingWrapper: {
    minWidth: 114
  },
  ratingStars,
  filledStars,
  favoritesWrapper: {
    marginLeft: 30,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  },
  favorites: {
    flexDirection: 'row'
  },
  mid: {
    flexDirection: 'row',
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.bgCreamyWhite,
    // backgroundColor: 'blue',
    marginBottom: 10
  },
  directionBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.greyLight1
  },
  midLeft: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.greyLight1,
    paddingHorizontal: 10
  },
  distanceWrapper: {
    flexDirection: 'row'
  },
  distanceIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    marginRight: 5
  },
  postalAddressText: {
    color: Styles.colors.disabledGrey,
    fontSize: scaledSize(12),
    lineHeight: 14,
    textAlign: 'center'
  },
  midRight: {
    flex: 2,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row'
  },
  homepageSolid: {
    lineHeight: 16,
    textAlign: 'center',
    fontFamily: Styles.fonts.awesomeSolid
  },
  homepageBrand: {
    lineHeight: 16,
    textAlign: 'center',
    fontFamily: Styles.fonts.awesomeBrands
  },
  descriptionText: {
    textAlign: 'center',
    marginVertical: 5,
    paddingHorizontal: 20
  },
  flatList: {
    width: '100%'
  },
  itemWrapper: {
    margin: 5,
    padding: 5,
    backgroundColor: Styles.colors.bgCreamyWhite
  },
  itemDisabledWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 500,
    backgroundColor: Styles.colors.whiteOverlay,
    justifyContent: 'center',
    padding: 5
  },
  itemPicSoldoutWrapper: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center'
  },
  itemPicSoldoutText: {
    color: Styles.colors.textBlue
  },
  itemBodyWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  itemLeftWrapper: {},
  itemPic: {},
  itemRightWrapper: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10
  },
  itemRightUpperWrapper: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  },
  itemNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(16)
  },
  itemRightLowerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  itemPricesWrapper: {alignSelf: 'flex-end'},
  itemPriceLeftWrapper: {},
  itemPriceSale: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20),
    color: Styles.colors.pricesColor
  },
  itemPriceRightWrapper: {},
  itemPriceOriginal: {
    textAlign: 'right',
    fontSize: scaledSize(14),
    lineHeight: 14,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
  },
  itemPickupText: {
    fontSize: scaledSize(12)
  },
  noOffersWrapper: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  }
})
