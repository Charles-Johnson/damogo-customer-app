import React from 'react'
import {View, SafeAreaView, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'

const ItemsList = () => {
  return (
    <SafeAreaView>
      <View>
        <DGText style={styles.text}>Items List Screen With SafeAreaView</DGText>
      </View>
    </SafeAreaView>
  )
}

export default ItemsList

const styles = StyleSheet.create({
  mainContainer: {
    // backgroundColor: 'rgb(240, 255, 255)'
  },
  text: {
    textAlign: 'center'
  }
})
