import React from 'react'
import {Store} from 'src/damogo-models'
import {View, FlatList} from 'react-native'
import DGText from 'src/components/DGText'
import StoreListItem from './StoreListItem'
import FlatListHeader from './FlatListHeader'
import Styles from 'src/config/Styles'

const StoreDetails = ({store}: {store: Store}) => {
  const isIndonesianStore = store.cca2 === 'ID'
  // Store pic or default pic.
  const storePic = store.image_path
    ? {uri: Config.apiUrl + store.image_path}
    : Config.images.logoGreyBlue

  // Ratings
  let rating = 5 // For alpha, all reviews are 5 stars!

  // Stars. Convert number to nearest number of stars or half stars.
  const percentStars = Math.round((rating / 5) * 10) * 10 + '%' // Rounded to the nearest 10's %

  let noOffersText: JSX.Element | null = null
  if (this.offers.length === 0) {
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
        data={this.offers}
        renderItem={item =>
          this.storeAndOffers ? (
            <StoreListItem
              store_id={''}
              inItem={item}
              pickupSchedule={storeAndOffers.offers_pickup_schedule[item.index]}
              store={storeAndOffers.store}
              navigation={this.props.navigation}
              refreshList={() => {}}
            />
          ) : null
        }
        keyExtractor={(_item, index) => index.toString()}
        extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
        onRefresh={() => this.refreshList()} // For pull-down refreshing.
        refreshing={this.state.refreshing}
        ListHeaderComponent={prop => <FlatListHeader {...prop} />} // To have the store details scroll up, along with the list.
        ListFooterComponent={noOffersText}
      />
    </View>
  )
}
export default StoreDetails
