import React, {useState} from 'react'
import {StyleSheet, View, Dimensions} from 'react-native'
import MultiSlider from '../MultiSlider/MultiSlider'
import DGText from '../DGText'

const CustomSlider = props => {
  const [multiSliderValue, setMultiSliderValue] = useState([
    props.min,
    props.max
  ])
  const [first, setFirst] = useState(props.min)
  const [second, setSecond] = useState(props.max)
  console.log('first ', first)
  console.log('second ', second)
  const multiSliderValuesChange = values => {
    if (props.single) {
      setSecond(values[0])
    } else {
      setMultiSliderValue(values)
      setFirst(values[0])
      setSecond(values[1])
    }
    //props.callback(values)
  }
  return (
    <View style={styles.container}>
      <DGText style={styles.title}>Harga</DGText>
      <View style={styles.sliderContainer}>
        <DGText style={styles.homeIcon}>Min</DGText>
        <View style={styles.content}>
          <MultiSlider
            trackStyle={{backgroundColor: '#E4F7FF'}}
            selectedStyle={{backgroundColor: '#71D4FF'}}
            values={
              props.single
                ? [multiSliderValue[1]]
                : [multiSliderValue[0], multiSliderValue[1]]
            }
            sliderLength={Dimensions.get('window').width - props.LRpadding * 2}
            onValuesChange={multiSliderValuesChange}
            min={props.min}
            max={props.max}
            step={1}
            allowOverlap={false}
            // customMarker={CustomMarker}
            // snapped={true}
            // enableLabel={true}
          />
        </View>
        <DGText style={styles.ladderIcon}>Max</DGText>
      </View>
    </View>
  )
}
export default CustomSlider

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
    marginTop: 15,
    left: 20,
    color: '#AAA',
    fontSize: 15
  },
  ladderIcon: {
    position: 'absolute',
    marginTop: 15,
    right: 20,
    color: '#AAA',
    fontSize: 15
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  column: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
    // bottom: -20
  },
  active: {
    textAlign: 'center',
    fontSize: 20,
    color: '#5e5e5e'
  },
  inactive: {
    textAlign: 'center',
    fontWeight: 'normal',
    color: '#bdc3c7'
  },
  line: {
    textAlign: 'center'
  }
})
