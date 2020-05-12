import {StoreSummary} from '../models/StoreSummary'
import {Linking, Platform} from 'react-native'
import Config from '../common/Config'
import {trackEvent} from 'appcenter-analytics'

export const phoneLinkHandler = (phone_num: string, store: StoreSummary) => {
  trackEvent('Call clicked', {'Phone Number': phone_num})

  const handledUrl =
    (store.store_type === 'SHAR'
      ? 'https://wa.me/'
      : Platform.OS === 'android'
      ? 'tel:'
      : 'telprompt:') + phone_num.replace(/\D+/g, '')
  Linking.openURL(handledUrl).catch(err => {
    trackEvent('ERROR', {'Call clicked': JSON.stringify(err)})
    Config.log(3, 'Catched openURL url: ', err)
  })
}

export const smsLinkHandler = (phone_num: string) => {
  trackEvent('SMS clicked', {'Phone Number': phone_num})
  const handledUrl = 'sms:' + phone_num.replace(/\D+/g, '')
  Linking.openURL(handledUrl).catch(err => {
    trackEvent('ERROR', {'Call clicked': JSON.stringify(err)})
    Config.log(3, 'Catched openURL url: ', err)
  })
}
