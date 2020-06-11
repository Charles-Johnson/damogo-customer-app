import React from 'react'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'

const ShareItems = () => {
  return (
    <View>
      <DGText style={styles.text}>Share Items Screen</DGText>
    </View>
  )
}

export default ShareItems
const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 70
  }
})
