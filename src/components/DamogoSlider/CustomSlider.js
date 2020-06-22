import React, {Component} from 'react'
import {StyleSheet, View, Dimensions} from 'react-native'
import MultiSlider from '../MultiSlider/MultiSlider'
import DGText from '../DGText'

export class CustomSlider extends Component {
  constructor(props) {
    super(props)
    this.state = {
      multiSliderValue: [this.props.min, this.props.max],
      first: this.props.min,
      second: this.props.max
    }
  }

  render() {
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
                this.props.single
                  ? [this.state.multiSliderValue[1]]
                  : [
                      this.state.multiSliderValue[0],
                      this.state.multiSliderValue[1]
                    ]
              }
              sliderLength={
                Dimensions.get('window').width - this.props.LRpadding * 2
              }
              onValuesChange={this.multiSliderValuesChange}
              min={this.props.min}
              max={this.props.max}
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

  multiSliderValuesChange = values => {
    if (this.props.single) {
      this.setState({
        second: values[0]
      })
    } else {
      this.setState({
        multiSliderValue: values,
        first: values[0],
        second: values[1]
      })
    }
    //this.props.callback(values)
  }
}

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
