import React from 'react'
import {View, FlatList, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import StoreListItem from './StoreListItem'
import FlatListHeader from './FlatListHeader'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import {StoreAllFieldsFragment} from 'src/apollo/generated'
import {offersNavigation} from './StoreOffers'
import {RefreshCallback} from '../StoreOffersScreenGL'

type Props = {
  store: StoreAllFieldsFragment
  refreshToggle: boolean
  refreshList: (callback?: RefreshCallback) => void
  navigation: offersNavigation
  refreshing: boolean
  getDirectionAndroid: (index: number) => void
  openGoogleMapIOS: (index: number) => void
  getDirectionIOS: () => void
  getCartCount: () => number
  setVisibleDirectionAndroid: (bool: boolean) => void
  navigateToCart: () => void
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
    setVisibleDirectionAndroid,
    getCartCount,
    navigateToCart
  } = props
  const allOffers = [
    ...store.availableOffers,
    ...store.reservedOffers,
    ...store.soldoutOffers
  ]
  const availableLastIndex = store.availableOffers.length
  let noOffersText: JSX.Element | null = null
  if (allOffers.length === 0) {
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
        data={allOffers}
        renderItem={({item, index}) => {
          return (
            <StoreListItem
              offer_state={availableLastIndex - 1 >= index ? 'U' : 'S'}
              store={store}
              offer={item}
              navigation={navigation}
              refreshList={refreshList}
              getCartCount={getCartCount}
              navigateToCart={navigateToCart}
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
  noOffersWrapper: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  reminderText: {
    width: 250,
    textAlign: 'center'
  },
  flatList: {
    width: '100%'
  }
})
