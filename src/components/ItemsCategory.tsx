import React from 'react'
import DGText from './DGText'
import {View, StyleSheet} from 'react-native'
import Styles from 'src/config/Styles'

const ItemsCategory = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topBg} />
      <View style={styles.bottomBg} />
      <View style={[styles.categoryBox, styles.boxWithShadow]}>
        <DGText>Select Category</DGText>
      </View>
    </View>
  )
}

export default ItemsCategory
const styles = StyleSheet.create({
  container: {
    backgroundColor: Styles.colors.medBlue1,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 5
  },
  topBg: {
    backgroundColor: Styles.colors.medBlue1,
    position: 'absolute',
    top: 0,
    bottom: '50%',
    left: 0,
    right: 0
  },
  bottomBg: {
    backgroundColor: Styles.colors.backgroundWhite,
    position: 'absolute',
    top: '50%',
    bottom: 0,
    left: 0,
    right: 0
  },
  categoryBox: {
    width: '92%',
    padding: 10,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 10
  },
  boxWithShadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1
  }
})
