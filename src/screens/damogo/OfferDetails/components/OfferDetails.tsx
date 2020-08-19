import React from 'react'
import {StyleSheet, View, ScrollView, Dimensions, TextStyle} from 'react-native'

import Styles from 'src/config/Styles'
import Header from 'src/components/Header'
import LoadingPopup from 'src/components/LoadingPopup'
import {OfferFieldsFragment} from 'src/apollo/generated'
import OfferDetailBody from './OfferDetailBody'
import {OfferDetailBrowseParams} from 'src/navigation'
import {OfferDetailNavigation} from '../OfferDetailsOrReceiptScreen'
const fullWidth = Dimensions.get('window').width //full width

type Props = {
  refreshToggle: boolean
  loading: boolean
  error: any
  navigation: OfferDetailNavigation
  navigationParams: OfferDetailBrowseParams
  offer: OfferFieldsFragment
  refetch: () => {}
  setRefreshToggle(b: boolean | ((b: boolean) => boolean)): void
}
const OfferDetails = (props: Props) => {
  const {
    refreshToggle,
    setRefreshToggle,
    loading,
    offer,
    navigationParams,
    navigation
  } = props

  if (loading || offer === null) {
    return <LoadingPopup />
  }

  return (
    <View style={Styles.common.mainContainer}>
      <Header
        titleStyle={styles.headerText as TextStyle}
        left="back"
        right={{
          icon: '\uf07a',
          onPress: navigationParams.navigateToCart,
          showBadge: true,
          getCartCount: navigationParams.getCartCount
        }}
        title={offer.name || ''}
        navigation={navigation}
      />
      <ScrollView contentContainerStyle={{flexGrow: 1, width: fullWidth}}>
        <OfferDetailBody
          offer={offer}
          navigationParams={navigationParams}
          navigation={props.navigation}
          refreshToggle={refreshToggle}
          setRefreshToggle={setRefreshToggle}
        />
      </ScrollView>
    </View>
  )
}

export default OfferDetails

const styles = StyleSheet.create({
  headerText: {
    fontSize: 20
  }
})
