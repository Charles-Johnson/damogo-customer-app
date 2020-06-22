import React from 'react'
import {View, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import {CustomSlider} from 'src/components/DamogoSlider/CustomSlider'
const labels = ['Rp0', 'Rp100 rb', 'Rp500 rb', 'Rp10 jt', 'Rp 100 jt']

const PriceSlider = () => {
  return (
    <View style={styles.container}>
      <DGText style={styles.title}>Harga</DGText>
      <View style={styles.sliderContainer}>
        <CustomSlider
          min={1}
          max={5}
          LRpadding={70}
          callback={() => {}}
          single={false}
          labels={labels}
        />
        <DGText style={styles.homeIcon}>Min</DGText>
        <DGText style={styles.ladderIcon}>Max</DGText>
      </View>
    </View>
  )
}
export default PriceSlider

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    marginTop: 10,
    paddingVertical: 10
  },
  title: {
    left: 20,
    fontSize: 18
  },
  sliderContainer: {marginTop: 10},
  homeIcon: {
    position: 'absolute',
    marginTop: 35,
    left: 20,
    color: '#AAA',
    fontSize: 15
  },
  ladderIcon: {
    position: 'absolute',
    marginTop: 35,
    right: 20,
    color: '#AAA',
    fontSize: 15
  }
})
