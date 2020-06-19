import React from 'react'
import RangeSlider from 'rn-range-slider'
import {StyleSheet} from 'react-native'

const RangeSliderExample = () => {
  const onValueChange = (...values: any) => {
    console.log('...values ', ...values)
  }
  const onTouchStart = (...values: any) => {
    console.log('...on start ', ...values)
  }
  const onTouchEnd = (...values: any) => {
    console.log('...on end ', ...values)
  }
  return (
    <RangeSlider
      //@ts-ignore
      style={styles.sliderStyle}
      gravity={'center'}
      min={200}
      max={1000}
      lineWidth={10}
      thumbRadius={15}
      step={20}
      selectionColor="#3df"
      blankColor="#f618"
      onValueChanged={onValueChange}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    />
  )
}
export default RangeSliderExample
const styles = StyleSheet.create({
  sliderStyle: {
    width: 160,
    height: 80,
    marginLeft: 30
  }
})
