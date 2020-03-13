import React from 'react'
import {StyleSheet, View, ViewStyle, Text} from 'react-native'

interface Props {
  type: string
  active: boolean
  style?: ViewStyle
}

const providerMap: {[key: string]: string} = {
  password: 'email-lock',
  facebook: 'facebook',
  google: 'google',
  phone: 'phone'
}

export default function Provider({type, active, style}: Props) {
  const icon = providerMap[type]

  if (!icon) {
    return null
  }

  return (
    <View style={[style, styles[active ? 'active' : 'inactive']]}>
      {/* <Icon
        name={icon}
        size={24}
        color={active ? theme.colors.primary : '#000'}
      /> */}
      <Text>{icon}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  inactive: {
    opacity: 0.3
  },
  active: {
    opacity: 1
  }
})
