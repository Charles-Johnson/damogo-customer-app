import React from 'react'
import {Text, View} from 'react-native'
import ProviderButton from './ProviderButton'
import MailSVG from '../../assets/svgs/mail-line.svg'
import Config from 'src/config/Config'

interface Props {
  onPress: () => void
}

function Email({onPress}: Props) {
  return (
    <View style={{flexDirection: 'column', alignItems: 'center'}}>
      <ProviderButton
        onPress={onPress}
        title={Config.i18n('emailLoginEmail')}
        loading={false}>
        <MailSVG />
      </ProviderButton>
      <Text>Email</Text>
    </View>
  )
}

export default Email
