import React, {useState} from 'react'
import {StyleSheet, View, Dimensions} from 'react-native'
import MultiSlider from '../MultiSlider/MultiSlider'
import DGText from '../DGText'

type Props = {
  min: number
  max: number
  single?: boolean
  LRpadding?: number
  labels?: string[]
  title?: string
}
const CustomSlider = (props: Props) => {
  const {min, max, single, LRpadding = 60, labels} = props
  const [multiSliderValue, setMultiSliderValue] = useState<number[]>([min, max])
  const [first, setFirst] = useState<number>(min)
  const [second, setSecond] = useState<number>(max)

  const multiSliderValuesChange = (values: number[]) => {
    if (single) {
      setSecond(values[0])
    } else {
      setMultiSliderValue(values)
      setFirst(values[0])
      setSecond(values[1])
    }
    // callback(values)
  }
  return (
    <View style={styles.container}>
      {props.title && <DGText style={styles.title}>{props.title}</DGText>}
      <View style={{flexDirection: 'row', marginLeft: 20, marginTop: 15}}>
        {props.single ? (
          <DGText>{labels ? labels[second] || second : second}</DGText>
        ) : (
          <>
            <DGText>{labels ? labels[first] || first : first}</DGText>
            <DGText> ~ {labels ? labels[second] || second : second}</DGText>
          </>
        )}
      </View>
      <View style={styles.sliderContainer}>
        <DGText style={styles.homeIcon}>Min</DGText>
        <View style={styles.content}>
          <MultiSlider
            trackStyle={{backgroundColor: '#E4F7FF'}}
            selectedStyle={{backgroundColor: '#71D4FF'}}
            values={
              single
                ? [multiSliderValue[1]]
                : [multiSliderValue[0], multiSliderValue[1]]
            }
            sliderLength={Dimensions.get('window').width - LRpadding * 2}
            onValuesChange={multiSliderValuesChange}
            min={min}
            max={max}
            step={1}
            allowOverlap={false}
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
  sliderContainer: {},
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
