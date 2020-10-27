import {StoreSummary} from '../damogo-models/StoreSummary'
import {Linking, Platform} from 'react-native'
import Config from 'src/config/Config'
import {trackEvent} from 'appcenter-analytics'
import {StoreMainFieldsFragment} from 'src/apollo/generated'

export const phoneLinkHandler = (phone_num: string, store: StoreSummary) => {
  trackEvent('Call clicked', {'Phone Number': phone_num})

  const handledUrl =
    (store.store_type === 'SHAR'
      ? 'https://wa.me/'
      : Platform.OS === 'android'
      ? 'tel:'
      : 'telprompt:') + phone_num
  Linking.openURL(handledUrl).catch(err => {
    trackEvent('ERROR', {'Call clicked': JSON.stringify(err)})
    Config.log(3, 'Catched openURL url: ', err)
  })
}
export const phoneLinkHandlerGL = (
  phone_num: string,
  store: StoreMainFieldsFragment
) => {
  trackEvent('Call clicked', {'Phone Number': phone_num})

  const handledUrl =
    (store.category === 'SHARER'
      ? 'https://wa.me/'
      : Platform.OS === 'android'
      ? 'tel:'
      : 'telprompt:') + phone_num
  Linking.openURL(handledUrl).catch(err => {
    trackEvent('ERROR', {'Call clicked': JSON.stringify(err)})
    Config.log(3, 'Catched openURL url: ', err)
  })
}

export const smsLinkHandler = (phone_num: string) => {
  trackEvent('SMS clicked', {'Phone Number': phone_num})
  const handledUrl = 'sms:' + phone_num
  Linking.openURL(handledUrl).catch(err => {
    trackEvent('ERROR', {'SMS clicked': JSON.stringify(err)})
    Config.log(3, 'Catched openURL url: ', err)
  })
}
