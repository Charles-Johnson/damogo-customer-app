import React from 'react'
import {View, StyleSheet, TouchableOpacity} from 'react-native'
import Ladder from 'assets/svgs/ladder.svg'
import Home from 'src/components/svg/Home'
import DGText from 'src/components/DGText'

const DistanceSlider = () => {
  return (
    <View>
      <View style={styles.container}>
        <Home fill="#AAAAAA" />
        <Ladder />
      </View>
      <View style={styles.slidersFlex}>
        <TouchableOpacity>
          <DGText>1</DGText>
        </TouchableOpacity>
        <TouchableOpacity>
          <DGText>2</DGText>
        </TouchableOpacity>
        <TouchableOpacity>
          <DGText>3</DGText>
        </TouchableOpacity>
        <TouchableOpacity>
          <DGText>4</DGText>
        </TouchableOpacity>
        <TouchableOpacity>
          <DGText>5</DGText>
        </TouchableOpacity>
      </View>
    </View>
  )
}
export default DistanceSlider
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10
  },
  slidersFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 40
  }
})
