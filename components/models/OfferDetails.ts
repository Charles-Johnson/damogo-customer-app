import Offer from './Offer'
import {StoreSummary} from './StoreSummary'
import {TrackEvent} from './utils'

export default class OfferDetails extends Offer {
  receipt_code: string
  customer_user_id: string
  order_status_code?: 'C' | 'S'
  total_price: number
  pickedup_datetime: string
  description?: string
  store: StoreSummary
  order_id: number | ''
  constructor(
    obj: {[s: string]: any},
    location: {lat: number; lon: number},
    trackEvent?: TrackEvent
  ) {
    super(obj, trackEvent)
    this.store = new StoreSummary(obj, location, trackEvent)
    this.order_id = this.typeCheck<number | ''>(
      obj,
      'order_id',
      n => typeof n === 'number' || n === ''
    )
    this.receipt_code = this.typeCheckString(obj, 'receipt_code')
    this.customer_user_id = this.typeCheckString(obj, 'customer_user_id')
    this.order_status_code = this.typeCheck<'C' | 'S' | undefined>(
      obj,
      'order_status_code',
      osc => [undefined, 'C', 'S'].includes(osc)
    )
    this.total_price = this.typeCheck<number>(
      obj,
      'total_price',
      tp => typeof tp === 'number' || tp === undefined
    )
    this.pickedup_datetime = this.typeCheckString(obj, 'pickedup_datetime')
    this.description = this.typeCheck<string | undefined>(
      obj,
      'description',
      rc => typeof rc === 'string' || rc === undefined
    )
  }
}
