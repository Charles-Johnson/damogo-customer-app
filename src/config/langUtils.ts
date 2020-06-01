import {SupportedLanguage} from './Lang'
import countryCode from 'assets/json/country-codes.json'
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
  let returnedCountryCode: string = getCountry()
  for (let [countryName, countryObject] of Object.entries(countryCode)) {
    if (countryObject.code === returnedCountryCode) {
      return countryName
    }
  }
  return 'Indonesia'

  // Alternative way
  // let returnedArray = Object.entries(countryCode).find(
  //   ([countryName, countryObject]) => countryObject.code === returnedCountryCode
  // )
  // return returnedArray?[0] || 'Indonesia'
}
