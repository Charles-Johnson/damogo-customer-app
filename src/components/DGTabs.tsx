import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  ViewStyle,
  TextStyle
} from 'react-native'
import React from 'react'
import Styles from '../config/Styles'

export type Tab = {value: string; label: string}
type Prop = {
  tabs: Tab[]
  onTabChange: (tab: Tab) => void
  activeTab: string
  wrapperStyle?: ViewStyle
  withTopBorder?: boolean
  textTyle?: TextStyle
}

const DGTabs = (props: Prop) => {
  const {
    tabs,
    onTabChange,
    activeTab,
    withTopBorder,
    wrapperStyle,
    textTyle
  } = props
  return (
    <View
      style={[
        styles.wrapper,
        withTopBorder && styles.wrapperBorder,
        wrapperStyle
      ]}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.value
        return (
          <TouchableOpacity
            key={tab.value}
            style={[
              styles.tab,
              {flexBasis: `${100 / tabs.length}%`},
              isActive && styles.activeTab
            ]}
            onPress={() => onTabChange(tab)}>
            <Text
              style={[styles.label, isActive && styles.activeLabel, textTyle]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
export default DGTabs
const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row'
  },
  wrapperBorder: {
    borderTopWidth: 7,
    borderTopColor: '#F4F4F4'
  },
  tab: {
    paddingVertical: 15
  },
  activeTab: {
    borderBottomColor: Styles.colors.blueMedMain,
    borderBottomWidth: 2
  },
  label: {
    width: '100%',
    color: Styles.colors.textGrey,
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center'
  },
  activeLabel: {
    color: Styles.colors.blueMedMain
  }
})
