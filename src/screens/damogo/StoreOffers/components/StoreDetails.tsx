import React from 'react'
import {View, FlatList, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import StoreListItem from './StoreListItem'
import FlatListHeader from './FlatListHeader'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import {StoreAllFieldsFragment} from 'src/apollo/generated'
import {offersNavigation} from './StoreOffers'

type Props = {
  store: StoreAllFieldsFragment
  refreshToggle: boolean
  refreshList: () => void
  navigation: offersNavigation
  refreshing: boolean
  getDirectionAndroid: (index: number) => void
  openGoogleMapIOS: (index: number) => void
  getDirectionIOS: () => void
  setVisibleDirectionAndroid: (bool: boolean) => void
}
const StoreDetails = (props: Props) => {
  const {
    store,
    refreshToggle,
    refreshList,
    navigation,
    refreshing,
    getDirectionAndroid,
    getDirectionIOS,
    openGoogleMapIOS,
    setVisibleDirectionAndroid
  } = props
  const offers = [
    ...store.availableOffers,
    ...store.reservedOffers,
    ...store.soldoutOffers
  ]
  const availableLastIndex = store.availableOffers.length
  console.log('store ', store)
  // const getCount = () => {
  const cartObject = Config.getCartObject()
  const storeCart = cartObject[store.id || 0] || {}

  const storeCartProducts =
    (Array.isArray(offers) &&
      offers.filter(offer => storeCart && storeCart[offer.productId] > 0)) ||
    []
  const count = storeCartProducts.reduce(
    (acc, item) => acc + storeCart[item.productId],
    0
  )
  //   return count
  // }
  let noOffersText: JSX.Element | null = null
  if (offers.length === 0) {
    noOffersText = (
      <View style={styles.noOffersWrapper}>
        <DGText style={styles.reminderText}>
          {Config.i18n('storeNoOffersList')}
        </DGText>
      </View>
    )
  }

  return (
    <View style={[Styles.common.mainBody, styles.mainBody]}>
      <FlatList
        style={styles.flatList}
        showsVerticalScrollIndicator={false}
        data={offers}
        renderItem={({item, index}) => {
          return (
            <StoreListItem
              offer_state={availableLastIndex - 1 >= index ? 'U' : 'S'}
              store={store}
              offer={item}
              navigation={navigation}
              refreshList={refreshList}
              cartCount={count}
            />
          )
        }}
        keyExtractor={(_item, index) => index.toString()}
        extraData={refreshToggle} // Have the FlatList watch this for refresh.
        onRefresh={refreshList} // For pull-down refreshing.
        refreshing={refreshing}
        ListHeaderComponent={() => {
          return (
            <FlatListHeader
              store={store}
              navigation={navigation}
              getDirectionIOS={getDirectionIOS}
              getDirectionAndroid={getDirectionAndroid}
              openGoogleMapIOS={openGoogleMapIOS}
              setVisibleDirectionAndroid={setVisibleDirectionAndroid}
            />
          )
        }} // To have the store details scroll up, along with the list.
        ListFooterComponent={noOffersText}
      />
    </View>
  )
}
export default StoreDetails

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
    backgroundColor: Styles.colors.backgroundWhite,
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
    // paddingTop: 20,
    paddingBottom: 10
    // paddingHorizontal: 30,
    // backgroundColor: 'pink',
  },
  listHeader: {
    width: '100%'
  },
  picWrapper: {
    width: '100%',
    // borderRadius: 10,
    height: 210,
    justifyContent: 'flex-start',
    alignItems: 'center'
    // backgroundColor: Styles.colors.backgroundWhite,
  },
  pic: {
    height: 200,
    width: '100%',
    // borderRadius: 10,
    backgroundColor: Styles.colors.lightGrey
  },
  picOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    backgroundColor: Styles.colors.lightBlue1,
    // backgroundColor: 'pink',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 10
    // borderWidth: 1, borderColor: 'red',
  },
  offerTotalNum: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 30,
    marginRight: 10
    // color: Styles.colors.textWhite,
  },
  offerTotalText: {
    fontSize: 18,
    color: Styles.colors.textWhite
  },

  timesWrapper: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 5
    // backgroundColor: 'blue',
  },
  timesIcon: {
    fontFamily: Styles.fonts.awesomeRegular,
    marginRight: 5,
    paddingTop: 3
  },
  ratingAndFavsWrapper: {
    flexDirection: 'row'
  },
  ratingWrapper: {
    minWidth: 114
    // backgroundColor: 'green',
  },
  favoritesWrapper: {
    // position: 'absolute',
    // top: 20,
    // right: 30,
    marginLeft: 30,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  },
  favorites: {
    flexDirection: 'row'
  },
  favoritesIcon: {
    fontSize: 22
  },
  mid: {
    flexDirection: 'row',
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: Styles.colors.backgroundWhite,
    // backgroundColor: 'blue',
    marginBottom: 10
  },
  directionBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.lightGrey
  },
  midLeft: {
    flex: 3,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 0.5,
    borderRightColor: Styles.colors.lightGrey,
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
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center'
  },
  midRight: {
    flex: 2,
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row'
  },
  homepageRegular: {
    lineHeight: 16,
    textAlign: 'center',
    fontFamily: Styles.fonts.awesomeRegular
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
    // fontSize: 14,
    paddingHorizontal: 20
  },
  lower: {
    flex: 1,
    marginTop: 10,
    width: '100%',
    paddingHorizontal: 5
    // backgroundColor: 'cyan',
  },
  lowerHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },

  flatList: {
    // marginTop: 10,
    // paddingHorizontal: 5,
    width: '100%'
    // backgroundColor: 'yellow',
  },
  itemWrapper: {
    margin: 5,
    padding: 5,
    backgroundColor: Styles.colors.backgroundWhite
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
    // backgroundColor: 'yellow',
  },
  itemPicSoldoutText: {
    // textAlign: 'center',
    // paddingLeft: 17,
    color: Styles.colors.textBlue
  },
  itemBodyWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start'
    // width: '100%',
    // padding: 5,
    // backgroundColor: 'pink',
  },
  itemLeftWrapper: {},
  itemPic: {},
  itemRightWrapper: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10
    // borderWidth: 1, borderColor: 'cyan',
  },
  itemRightUpperWrapper: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
    // borderWidth: 1, borderColor: 'blue',
  },
  itemNameText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 16
  },
  itemRightLowerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  itemPricesWrapper: {
    // flexDirection: 'row',
    // borderWidth: 1, borderColor: 'red',
  },
  itemPriceLeftWrapper: {
    // borderWidth: 1, borderColor: 'red',
  },
  itemPriceSale: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 20,
    // color: Styles.colors.textBlue,
    color: Styles.colors.pricesColor2
  },
  itemPriceRightWrapper: {
    // borderWidth: 1, borderColor: 'green',
  },
  itemPriceDiscount: {
    fontSize: 10
  },
  itemPriceOriginal: {
    textAlign: 'right',
    fontSize: 14,
    lineHeight: 14,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
    // textDecorationColor: 'red',
  },
  itemPickupText: {
    fontSize: 12
  },
  itemSellByDateText: {
    fontSize: 12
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
