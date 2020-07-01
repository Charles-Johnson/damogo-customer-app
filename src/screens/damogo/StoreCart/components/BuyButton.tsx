import React from 'react'
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native'
import {useSafeArea} from 'react-native-safe-area-context'

const BuyButton = ({
  totalPrice,
  onBuy,
  storeCart
}: {
  totalPrice: string | undefined
  storeCart: object
  onBuy: (ids: object) => void
}) => {
  const {bottom} = useSafeArea()
  return (
    <View style={[styles.container, {paddingBottom: bottom}]}>
      <View style={styles.totalAmountWrapper}>
        <Text style={styles.totalAmountText}>Total harga</Text>
        <Text style={[styles.totalAmountText, {fontWeight: 'bold'}]}>
          {totalPrice}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() => {
          onBuy(storeCart)
          // console.log('storeCart ', storeCart)
        }}>
        <Text style={styles.actionBtnText}>Pesan</Text>
      </TouchableOpacity>
    </View>
  )
}
export default BuyButton

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    marginTop: 20
  },
  actionBtn: {
    paddingVertical: 15,
    backgroundColor: '#15B9FF',
    borderRadius: 3
  },
  totalAmountWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 10
  },
  totalAmountText: {
    fontSize: 18,
    lineHeight: 24
  },
  actionBtnText: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 21
  }
})
