import {APIData, TrackEvent} from './utils'
import {distance} from './utils'

export class StoreSummary extends APIData {
  lat: number
  lon: number
  distance: number
  store_name: string
  store_id: number
  postal_address: string
  cca2: 'KR' | 'ID'
  pilot: boolean
  constructor(
    obj: {[s: string]: any},
    location: {lat: number; lon: number},
    trackEvent?: TrackEvent
  ) {
    super(trackEvent)
    this.cca2 = this.typeCheck<'KR' | 'ID'>(
      obj,
      'cca2',
      s => s === 'KR' || s === 'ID'
    )
    this.pilot = (() => {
      switch (
        this.typeCheck<'true' | 'false'>(
          obj,
          'pilot',
          s => s === 'true' || s === 'false'
        )
      ) {
        case 'true':
          return true
        case 'false':
          return false
      }
    })()
    this.lat = obj.lat
      ? parseFloat(
          this.typeCheck<string>(obj, 'lat', f => !isNaN(parseFloat(f)))
        )
      : 0
    this.lon = obj.lon
      ? parseFloat(
          this.typeCheck<string>(obj, 'lon', f => !isNaN(parseFloat(f)))
        )
      : 0
    this.store_id = this.typeCheckNumber(obj, 'store_id')
    this.postal_address = this.typeCheckString(obj, 'postal_address')
    this.distance = distance(location.lat, location.lon, this.lat, this.lon)
    this.store_name = this.typeCheckString(obj, 'store_name')
  }
  displayPrice(i18nConfig: I18nConfig, price: number): string {
    const currencySymbol = i18nConfig.i18n(
      (() => {
        switch (this.cca2) {
          case 'KR':
            return 'koreanWon'
          case 'ID':
            return 'indonesianRupiah'
        }
      })()
    )
    return i18nConfig.i18n('currencyFormat', [currencySymbol, price.toString()])
  }
}

export interface I18nConfig {
  i18n: (
    key: 'currencyFormat' | 'koreanWon' | 'indonesianRupiah',
    args?: string[]
  ) => string
}
