import React from 'react'
import DGText from 'src/damogo-ui/DGText'
import {View, StyleSheet, TouchableOpacity} from 'react-native'
import FoodItems from 'assets/svgs/food-items.svg'
import NonFoodItems from 'assets/svgs/nonfood-items.svg'
import CloseIcon from 'assets/svgs/close-icon.svg'

type Props = {onClose: () => void}
function ShareItemsModal(props: Props) {
  return (
    <View style={styles.container}>
      <DGText style={styles.title}>
        Pilih jenis barang apa yang akan dibagi
      </DGText>
      <TouchableOpacity style={styles.closeBtn} onPress={props.onClose}>
        <CloseIcon />
      </TouchableOpacity>
      <View style={styles.boxWrapper}>
        <TouchableOpacity style={[styles.optionBox, {marginRight: 10}]}>
          <FoodItems />
        </TouchableOpacity>
        <TouchableOpacity style={styles.optionBox}>
          <NonFoodItems />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default ShareItemsModal
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -190,
    backgroundColor: '#15B9FF',
    left: 0,
    right: 0,
    height: 190,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20
  },
  title: {
    marginTop: 20,
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15
  },
  boxWrapper: {
    flexDirection: 'row',
    marginTop: 25,
    justifyContent: 'center'
    // alignItems: 'center'
  },
  optionBox: {
    paddingVertical: 20,
    paddingHorizontal: 50,
    borderRadius: 10,
    backgroundColor: '#FFF'
  },
  closeBtn: {position: 'absolute', right: 20, top: 18}
})
