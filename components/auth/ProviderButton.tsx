import React from 'react'
import {StyleSheet, ViewStyle, TouchableOpacity, Text} from 'react-native'
import Styles from '../common/Styles'

type SocialType = 'facebook' | 'google' | 'email'

interface Props {
  style?: ViewStyle
  type: SocialType
  onPress: () => void
  children: string
}

function getSocialColor(type: SocialType): string {
  switch (type) {
    case 'facebook':
      return '#4267B2'
    case 'google':
      return '#F96458'
    case 'email':
      return '#b24292'
  }
}

export default function ProviderButton({
  style,
  type,
  onPress,
  children
}: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, style, {backgroundColor: getSocialColor(type)}]}
      onPress={() => onPress()}>
      <Text>{children}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: Styles.colors.separatorGrey,
    borderRadius: 50,
    marginHorizontal: 10,
    padding: 15,
    width: 55,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
