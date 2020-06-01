import React from 'react'
import {StyleSheet, View, ViewStyle} from 'react-native'
import Styles from '../components/Styles'

interface Props {
  type: string
  active: boolean
  style?: ViewStyle
  children: string
}

const providerMap: {[key: string]: string} = {
  password: 'email-lock',
  facebook: 'facebook',
  google: 'google',
  phone: 'phone'
}

export default function Provider({type, active, style, children}: Props) {
  const icon = providerMap[type]

  if (!icon) {
    return null
  }

  return (
    <View style={[style, styles[active ? 'active' : 'inactive']]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  inactive: {
    opacity: 1,
    color: Styles.colors.disabledGrey
  },
  active: {
    opacity: 1
  }
})
