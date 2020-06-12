import React from 'react'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'

const Messages = () => {
  return (
    <View>
      <DGText style={styles.text}>Messages Screen</DGText>
    </View>
  )
}

export default Messages

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    marginTop: 70
  }
})
