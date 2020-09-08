import React from 'react'
import {Text, TouchableOpacity, StyleSheet} from 'react-native'

import Styles from '../config/Styles'

// Display component for generating filter toggle buttons.
export default class FilterButton extends React.Component {
  render() {
    // Config.log(3, "FilterButton: render.", this.props.custStyle);
    // Defaults.
    let enabledFilter = null
    let enabledFilterClose = null
    let closeIcon = 'O'

    // If the current state processed is a displayed state.
    if (this.props.enabled) {
      enabledFilter = styles.filterToggleEnabled
      enabledFilterClose = styles.filterToggleEnabledClose
      closeIcon = 'X'
    }

    // return the JSX snippet!
    return (
      <TouchableOpacity
        style={[styles.filterToggle, this.props.custStyle, enabledFilter]}
        onPress={() => this.props.onPress(this.props.value)}>
        <Text style={[styles.filterToggleClose, enabledFilterClose]}>
          {closeIcon}
        </Text>
        <Text style={styles.filterToggleText}>{this.props.value}</Text>
      </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
  filterToggle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: 100,
    height: 30,
    backgroundColor: Styles.colors.disabledGrey,
    borderRadius: 20
  },
  filterToggleClose: {
    fontFamily: Styles.fonts.mainFontRegular,
    fontSize: 12,
    color: Styles.colors.disabledGreyClose,
    marginHorizontal: 8
  },
  filterToggleText: {
    fontFamily: Styles.fonts.mainFontBold,
    fontSize: 12,
    color: Styles.colors.textWhiteCreamy
  },
  filterToggleEnabled: {
    backgroundColor: Styles.colors.enabledBlue
  },
  filterToggleEnabledClose: {
    color: Styles.colors.enabledBlueClose
  }
})
