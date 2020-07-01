import React from 'react'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'

const PaidItems = () => {
  return (
    <View>
      <DGText style={styles.text}>Paid Items Screen</DGText>
    </View>
  )
}

export default PaidItems
const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 70
  }
})
