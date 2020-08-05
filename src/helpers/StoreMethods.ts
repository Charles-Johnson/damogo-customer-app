import {
  StoreMainFieldsFragment,
  StoreAllFieldsFragment
} from 'src/apollo/generated'
import Config from 'src/config/Config'
import {distance} from '../damogo-models/utils'
import {toStr} from 'src/utils/stringUtils'
import {get2D, toNumber} from 'src/utils/numberUtils'

class StoreMethods {
  store: StoreMainFieldsFragment | StoreAllFieldsFragment | undefined
  constructor(
    store: StoreMainFieldsFragment | StoreAllFieldsFragment | undefined
  ) {
    this.store = store
  }
  displayOpeningTime() {
    const availableOfferStats = this.store && this.store.availableOfferStats

    const start =
      availableOfferStats &&
      availableOfferStats.pickupSchedule &&
      availableOfferStats.pickupSchedule.start
    const end =
      availableOfferStats &&
      availableOfferStats.pickupSchedule &&
      availableOfferStats.pickupSchedule.end

    const pickUpTimeStart = getPickTime(
      toNumber(start && start.hour),
      toNumber(start && start.minute)
    )
    const pickUpTimeEnd = getPickTime(
      toNumber(end && end.hour),
      toNumber(end && end.minute)
    )
    const timeRange = `${pickUpTimeStart} - ${pickUpTimeEnd}`

    return this.store && this.store.category === 'SHARER'
      ? Config.i18n('whatsappSharer')
      : timeRange
  }
  getDistance = () => {
    const location = this.store && this.store.location
    const calculated = distance(
      (location && location.latitude) || 0,
      (location && location.longitude) || 0,
      Config.lat,
      Config.lon
    )
    return calculated
  }
  displayPrice(price: number | null | undefined): string {
    const currencySymbol = Config.i18n(
      (() => {
        switch (this.store && this.store.country.cca2) {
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
    if (this.store && this.store.country.cca2 === 'ID') {
      return this.store.name.latin || this.store.name.korean || ''
    } else {
      return this.store
        ? this.store.name.korean || this.store.name.latin || ''
        : ''
    }
  }
}
export default StoreMethods

function getPickTime(minutes: number, seconds: number): string {
  const mins = get2D(minutes)
  const secs = get2D(seconds)

  return `${mins}:${secs}`
}
