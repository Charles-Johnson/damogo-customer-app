import React from 'react'
import {Alert, Text, View, StyleSheet} from 'react-native'
import ProviderButton from './ProviderButton'
import MailSVG from '../../assets/svgs/mail-line.svg'

interface Props {
  onPress: () => void
}

function Email({onPress}: Props) {
  return (
    <View style={{flexDirection: 'column', alignItems: 'center'}}>
      <ProviderButton onPress={onPress}>
        <MailSVG />
      </ProviderButton>
      <Text>Email</Text>
    </View>
  )
}

export default Email
