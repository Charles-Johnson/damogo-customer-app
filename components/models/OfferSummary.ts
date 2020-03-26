import {APIData, TimeOfDay, TrackEvent} from './utils'

export class OfferSummary extends APIData {
  discount: number
  original_price: number
  sale_price: number
  pickup_start_time: TimeOfDay
  pickup_end_time: TimeOfDay
  constructor(obj: {[s: string]: any}, trackEvent?: TrackEvent) {
    super(trackEvent)
    this.discount = this.typeCheckNumber(obj, 'discount')
    this.original_price = this.typeCheckNumber(obj, 'original_price')
    this.sale_price = this.typeCheckNumber(obj, 'sale_price')

    const pickup_start_time = this.typeCheckString(obj, 'pickup_start_time')
    const pickup_end_time = this.typeCheckString(obj, 'pickup_end_time')

    this.pickup_start_time = this.typeCheckTimeOfDay(
      obj,
      'pickup_start_time',
      pickup_start_time
    )
    this.pickup_end_time = this.typeCheckTimeOfDay(
      obj,
      'pickup_end_time',
      pickup_end_time
    )
  }
}
