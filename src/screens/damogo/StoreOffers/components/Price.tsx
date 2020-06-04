import React from 'react'
import DGText from 'src/components/DGText'
import {StoreSummary} from 'src/damogo-models/StoreSummary'
import {Offer} from 'src/damogo-models'
import Config from 'src/config/Config'
import {View, StyleSheet} from 'react-native'

const Price = (props: {offer: Offer; store: StoreSummary}) =>
  props.store.store_type === 'SHAR' ? (
    <DGText>{Config.i18n('free')}</DGText>
  ) : (
    <View style={styles.itemPricesWrapper}>
      <View style={styles.itemPriceRightWrapper}>
        <DGText style={styles.itemPriceOriginal}>
          {props.store.displayPrice(Config, props.offer.original_price)}
        </DGText>
      </View>
      <View style={styles.itemPriceLeftWrapper}>
        <DGText style={styles.itemPriceSale}>
          {props.store.displayPrice(Config, props.offer.sale_price)}
        </DGText>
      </View>
    </View>
  )
export default Price

const styles = StyleSheet.create({
  itemPricesWrapper: {},
  itemPriceRightWrapper: {},
  itemPriceOriginal: {},
  itemPriceLeftWrapper: {},
  itemPriceSale: {}
})
