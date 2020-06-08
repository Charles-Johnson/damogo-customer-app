import {Store} from 'src/apollo/generated'
import Config from 'src/config/Config'
import {distance} from '../damogo-models/utils'
import {toStr} from 'src/utils/stringUtils'
import { get2D, toNumber } from 'src/utils/numberUtils'

class StoreMethods {
  store: Store
  constructor(store: Store) {
    this.store = store
  }
  displayOpeningTime (){
    const start = this.store.unsoldOfferStats?.pickupTimeRange?.start
    const end = this.store.unsoldOfferStats?.pickupTimeRange?.end
  
    const pickUpTimeStart = getPickTime(toNumber(start?.hour),toNumber(start?.minute))
    const pickUpTimeEnd = getPickTime(toNumber(end?.hour), toNumber(end?.minute))
    const timeRange = `${pickUpTimeStart} - ${pickUpTimeEnd}`
  
    return this.store.category === 'SHARER' ? Config.i18n('whatsappSharer'): timeRange
  }
  getDistance = () => {
    const calculated = distance(
      this.store?.location?.latitude ?? 0,
      this.store?.location?.longitude ?? 0,
      Config.lat,
      Config.lon
    )
    return calculated
  }
  displayPrice(
    price: number | null | undefined,
  ): string {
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
}
export default StoreMethods

function getPickTime(minutes: number,seconds: number): string {
  const mins = get2D(minutes)
  const secs = get2D(seconds)

  return `${mins}:${secs}`
}