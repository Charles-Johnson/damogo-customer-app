import {OfferSummary} from './OfferSummary'
import {TrackEvent} from './utils'

export default class Offer extends OfferSummary {
  sell_by_date: string
  offer_qty: number
  unit?: string
  product_name: string
  offer_state?: 'U'
  product_id: number
  image_path: string
  constructor(obj: {[s: string]: any}, trackEvent?: TrackEvent) {
    super(obj, trackEvent)
    this.sell_by_date = this.typeCheckString(obj, 'sell_by_date')
    this.offer_qty = this.typeCheckNumber(obj, 'offer_qty')
    this.unit = this.typeCheck<string | undefined>(
      obj,
      'unit',
      u => typeof u === 'string' || u === undefined
    )
    this.offer_state = this.typeCheck<'U' | undefined>(obj, 'offer_state', os =>
      [undefined, 'U'].includes(os)
    )
    this.image_path = this.typeCheckString(obj, 'image_path')
    this.product_name = this.typeCheckString(obj, 'product_name')
    this.product_id = this.typeCheckNumber(obj, 'product_id')
  }
}
