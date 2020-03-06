import {APIData} from './utils'
import {distance} from '../services/GeoDistance'

export class StoreSummary extends APIData {
  lat: number
  lon: number
  distance: number
  store_name: string
  store_id: number
  postal_address: string
  constructor(
    obj: {[s: string]: any},
    location: {lat: number; lon: number},
    test: boolean
  ) {
    super(test)
    this.lat =
      obj.lat === null
        ? 0
        : parseFloat(
            this.typeCheck<string>(obj, 'lat', f => !isNaN(parseFloat(f)))
          )
    this.lon =
      obj.lon === null
        ? 0
        : parseFloat(
            this.typeCheck<string>(obj, 'lon', f => !isNaN(parseFloat(f)))
          )
    this.store_id = this.typeCheck<number>(
      obj,
      'store_id',
      n => typeof n === 'number'
    )
    this.postal_address = this.typeCheck<string>(
      obj,
      'postal_address',
      s => typeof s === 'string'
    )
    this.distance = distance(location.lat, location.lon, this.lat, this.lon)
    this.store_name = this.typeCheck<string>(
      obj,
      'store_name',
      s => typeof s === 'string'
    )
  }
}
