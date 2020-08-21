import {
  StoreMainFieldsFragment,
  StoreAllFieldsFragment
} from 'src/apollo/generated'
import Config from 'src/config/Config'
import {distance} from '../damogo-models/utils'
import {toStr} from 'src/utils/stringUtils'
import moment from 'moment-timezone'
require('moment/locale/ko.js') // `import`ing doesn't work
require('moment/locale/id.js')
class StoreMethods {
  store: StoreMainFieldsFragment | StoreAllFieldsFragment
  constructor(store: StoreMainFieldsFragment | StoreAllFieldsFragment) {
    this.store = store
  }
  displayOpeningTime() {
    const availableOfferStats = this.store.availableOfferStats
    const timeRange = availableOfferStats
      ? (() => {
          moment.locale(Config.lang)
          const {start, end} = availableOfferStats.nextPickupTime
          const startDate = moment(start)
          const endDate = moment(end)
          const now = moment()
          const addEndTimeAndCustomise = (s: string) =>
            (s + Config.i18n('timeIntervalSeparator') + endDate.format('LT'))
              .replace(/:00/g, Config.lang === 'ko' ? '시' : '')
              .replace(/:/g, Config.lang === 'ko' ? '시' : ':')
          return now < startDate
            ? addEndTimeAndCustomise(startDate.calendar())
            : now < endDate
            ? addEndTimeAndCustomise(Config.i18n('now'))
            : Config.i18n('justMissedPickup')
        })()
      : ''

    return this.store.category === 'SHARER'
      ? Config.i18n('whatsappSharer')
      : timeRange
  }
  getDistance = (decimalCount?: number): number => {
    const location = this.store.location
    const calculated = distance(
      (location && location.latitude) || 0,
      (location && location.longitude) || 0,
      Config.lat,
      Config.lon
    )
    if (decimalCount || decimalCount === 0) {
      return Number(calculated.toFixed(decimalCount))
    }
    return calculated
  }
  displayPrice(price: number | null | undefined): string {
    const currencySymbol = Config.i18n(
      (() => {
        switch (this.store.country.cca2) {
          case 'KR':
            return 'koreanWon'
          case 'ID':
            return 'indonesianRupiah'
          default:
            return 'indonesianRupiah'
        }
      })()
    )
    return Config.i18n('currencyFormat', [currencySymbol, toStr(price)])
  }
  displayName(): string {
    if (Config.lang === 'ko') {
      return this.store.name.korean || this.store.name.latin || ''
    } else {
      return this.store.name.latin || this.store.name.korean || ''
    }
  }
}
export default StoreMethods

// function getPickTime(minutes: number, seconds: number): string {
//   const mins = get2D(minutes)
//   const secs = get2D(seconds)

//   return `${mins}:${secs}`
// }
