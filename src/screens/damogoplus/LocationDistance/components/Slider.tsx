import React from 'react'
import {View, StyleSheet} from 'react-native'
import Ladder from 'assets/svgs/ladder.svg'
import Home from 'src/components/svg/Home'
import {CustomSlider} from 'src/components/DamogoSlider/CustomSlider'
const labels = ['500m', '1km', '3km', '5km', '10km']

const DistanceSlider = () => {
  return (
    <View style={styles.container}>
      <CustomSlider
        min={1}
        max={5}
        LRpadding={70}
        callback={() => {}}
        single={true}
        labels={labels}
      />
      <View style={styles.homeIcon}>
        <Home fill="#AAAAAA" />
      </View>
      <View style={styles.ladderIcon}>
        <Ladder />
      </View>
    </View>
  )
}
export default DistanceSlider
const styles = StyleSheet.create({
  container: {marginTop: 20, backgroundColor: 'white'},
  homeIcon: {
    position: 'absolute',
    marginTop: 32,
    left: 20
  },
  ladderIcon: {
    position: 'absolute',
    marginTop: 32,
    right: 20
  }
})
