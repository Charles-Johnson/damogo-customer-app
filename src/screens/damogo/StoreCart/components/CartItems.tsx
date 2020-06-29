import React from 'react'
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'
import Styles from 'src/config/Styles'
import Plus from 'assets/svgs/plus-solid.svg'
import Minus from 'assets/svgs/minus-solid.svg'

type Item = {title: string; count: number; id: string}
const data: Item[] = [
  {title: 'Humberger Sapi + Kentang', count: 1, id: '1'},
  {title: 'Berger King Sapi + Kentang', count: 2, id: '2'},
  {title: 'Hapi Sapi + Kentang', count: 2, id: '3'}
]
const CartItems = () => {
  const renderItems = (item: Item) => {
    return (
      <View style={styles.itemContainer}>
        <Text>{item.title}</Text>
        <View style={styles.itemContent}>
          <View style={styles.countContainer}>
            <TouchableOpacity>
              <Minus />
            </TouchableOpacity>
            <Text style={{marginHorizontal: 20}}>{item.count}</Text>
            <TouchableOpacity>
              <Plus />
            </TouchableOpacity>
          </View>
          <Text>Rp10.000 </Text>
        </View>
      </View>
    )
  }
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.boldText}>Rangkuman pesanan</Text>
        <Text style={[styles.boldText, styles.addBtnText]}>
          Tambah persanan
        </Text>
      </View>
      {data.map(item => renderItems(item))}
      <View style={styles.subTotal}>
        <Text>Subtotal</Text>
        <Text>Rp20.000</Text>
      </View>
    </View>
  )
}
export default CartItems

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff'
  },
  textContainer: {
    backgroundColor: '#f4f4f4',
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: 'space-between'
  },
  boldText: {
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 24
  },
  addBtnText: {
    color: Styles.colors.medBlue1,
    fontSize: 15
  },
  itemContainer: {
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomColor: '#F4F4F4',
    borderBottomWidth: 2
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  countContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },
  subTotal: {
    marginHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
})
