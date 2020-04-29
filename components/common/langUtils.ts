import {SupportedLanguage} from './Lang'
import {countryCode} from './CountryCode'
import {getLocales, getCountry} from 'react-native-localize'
const supportedLanguages: SupportedLanguage[] = ['en', 'ko', 'id']

export const checkLangOrDefault = (language?: string | null) => {
  // getLocales is ordered by user preference
  for (const {languageCode} of [{languageCode: language}, ...getLocales()]) {
    if (supportedLanguages.includes(languageCode as SupportedLanguage)) {
      // return the supported language that's most preferred by the user
      return languageCode as SupportedLanguage
    } else {
      continue
    }
  }
  // return default language for the app if no other languages are supported
  return supportedLanguages[0]
}

export const getCountryCC = () => {
  let returnedCountry: string = getCountry()
  for (let [key, value] of Object.entries(countryCode)) {
    if (value.code === returnedCountry) {
      return key
    }
  }
  return 'Indonesia'
}
