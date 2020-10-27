import React from 'react'
import DGText from 'src/components/DGText'
import Config from 'src/config/Config'
import {View, StyleSheet} from 'react-native'
import {StoreAllFieldsFragment, OfferFieldsFragment} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'
import Styles from 'src/config/Styles'
import {scaledSize} from 'src/damogo-ui/sizeUtils'

const Price = (props: {
  offer: OfferFieldsFragment
  store: StoreAllFieldsFragment
}) => {
  const {store, offer} = props
  const storeMethods = new StoreMethods(store)
  return props.store.category === 'SHARER' ? (
    <DGText>{Config.i18n('free')}</DGText>
  ) : (
    <View style={styles.itemPricesWrapper}>
      <View style={styles.itemPriceRightWrapper}>
        <DGText style={styles.itemPriceOriginal}>
          {storeMethods.displayPrice(offer.price.original)}
        </DGText>
      </View>
      <View style={styles.itemPriceLeftWrapper}>
        <DGText style={styles.itemPriceSale}>
          {storeMethods.displayPrice(offer.price.sale)}
        </DGText>
      </View>
    </View>
  )
}
export default Price

const styles = StyleSheet.create({
  itemPricesWrapper: {alignSelf: 'flex-end'},
  itemPriceRightWrapper: {},
  itemPriceOriginal: {
    textAlign: 'right',
    fontSize: scaledSize(14),
    lineHeight: 14,
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid'
  },
  itemPriceLeftWrapper: {},
  itemPriceSale: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: scaledSize(20),
    color: Styles.colors.pricesColor
  }
})
