import React from 'react'
import {View, TouchableOpacity, StyleSheet} from 'react-native'

export default class DGPopUpNews extends React.Component {
  // TODO:
  render() {
    return (
      <View style={styles.wrapper}>
        <View style={styles.banner}>
          <View style={{flex: 2}} />
          <View style={{height: 75, flexDirection: 'row'}}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: 'white',
                borderRightWidth: 1,
                borderRightColor: 'grey',
                zIndex: 20
              }}
              onPress={() => {
                this.props.closeNews()
              }}>
              CLOSE
            </TouchableOpacity>
            <TouchableOpacity
              style={{flex: 1, backgroundColor: 'white', zIndex: 20}}
              onPress={() => {}}>
              NEVER AGAIN
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    backgroundColor: 'rgba(52, 52, 52, 0.8)',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    flexDirection: 'column'
  },
  banner: {
    backgroundColor: 'green',
    height: '50%',
    width: '80%'

    // position: 'absolute'
  }
})
