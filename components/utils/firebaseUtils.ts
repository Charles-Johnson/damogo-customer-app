import {RNFirebase} from 'react-native-firebase'
import Config from '../common/Config'

type ProviderID = 'google.com' | 'facebook.com'

/**
 * Return array of user auth providers
 */
export function getProviders(user: RNFirebase.User | null) {
  if (user) {
    return user.providerData.map(provider => provider.providerId)
  }

  return []
}

export function getProviderButtonTitle(
  user: RNFirebase.User | null,
  providerID: ProviderID
) {
  const providers = getProviders(user)
  const isProvider = providers.includes(providerID)
  const isOnlyProvider = providers.length === 1 && isProvider
  let variant = 'SIGN_IN'

  if (user) {
    variant = isProvider ? 'UNLINK' : 'LINK'
  }

  return {
    variant,
    isOnlyProvider
  }
}
