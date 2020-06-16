import {Linking, Platform} from 'react-native'

export const updateLink = () =>
  Linking.openURL(
    Platform.OS === 'ios'
      ? 'https://apps.apple.com/us/app/damogo/id1460679727'
      : 'https://play.google.com/store/apps/details?id=com.damogocust'
  )
