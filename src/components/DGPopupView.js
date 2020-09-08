import React, {Component} from 'react'
import {StyleSheet, TouchableOpacity, View, Animated} from 'react-native'
import Styles from '../config/Styles'

export default class DGPopupView extends Component {
  constructor(props) {
    super(props)

    this.state = {
      viewHeight: new Animated.Value(
        this.props.initialDrawerPosition - this.props.offsetHeight
      ),
      // arrowRotation: new Animated.Value(0),
      drawerVisible: true
    }
  }

  toggleDrawer() {
    if (!this.drawerView) {
      return
    }

    // this.state.position.setValue(inPosition);  // setValue is for Animated components, to skip animations.
    let endHeight = 0
    // let endRotation = 180;
    if (!this.state.drawerVisible) {
      endHeight = this.props.initialDrawerPosition - this.props.offsetHeight
      // endRotation = 0;
    }

    Animated.parallel([
      Animated.timing(this.state.viewHeight, {
        toValue: endHeight,
        duration: 500
      })
    ]).start()

    this.setState({drawerVisible: !this.state.drawerVisible})
  }

  render() {
    const containerView = this.props.renderContainerView
      ? this.props.renderContainerView()
      : null
    const drawerView = this.props.renderDrawerView
      ? this.props.renderDrawerView()
      : null

    let initDrawerView = null
    if (
      typeof this.props.renderInitDrawerView !== 'undefined' &&
      this.props.renderInitDrawerView !== null
    ) {
      initDrawerView = this.props.renderInitDrawerView(this.state.drawerVisible)
    } else {
      // New to use interpolation to make rotation work.
      // const newRotate = this.state.arrowRotation.interpolate({
      //     inputRange: [0, 180],
      //     outputRange: ['0deg', '180deg']
      // });
      initDrawerView = <View style={styles.toggleButtonWrapper} />
    }

    const viewHeight = {height: this.state.viewHeight}

    return (
      <View style={styles.viewport}>
        <View style={styles.container}>{containerView}</View>
        <View style={styles.drawerWrapper}>
          <TouchableOpacity
            style={styles.drawerToggle}
            onPress={() => {
              this.toggleDrawer()
            }}>
            {initDrawerView}
          </TouchableOpacity>
          <Animated.View
            ref={me => (this.drawerView = me)}
            style={[styles.drawer, viewHeight]}>
            {drawerView}
          </Animated.View>
        </View>
      </View>
    )
  }
}

var styles = StyleSheet.create({
  viewport: {
    flex: 1,
    width: '100%',
    position: 'relative'
  },
  container: {
    flex: 1
  },
  drawerWrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  drawerToggle: {
    height: 20,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Styles.colors.bgCreamyWhite
  },
  toggleButtonWrapper: {
    width: 180,
    height: 5,
    backgroundColor: Styles.colors.blueLight2
  },
  drawer: {
    flex: 1
  }
})
