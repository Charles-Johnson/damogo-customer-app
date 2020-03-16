import {OfferSummary} from './OfferSummary'
import {StoreSummary} from './StoreSummary'

export class Receipt extends OfferSummary {
  order_status_code: 'C' | 'P' | 'S' | 'R'
  image_path: string
  offer_qty: number
  product_name: string
  sold_datetime: string
  store: StoreSummary
  receipt_code: string
  constructor(
    obj: {[s: string]: any},
    location: {lat: number; lon: number},
    test: boolean
  ) {
    super(obj, test)
    this.store = new StoreSummary(obj, location, test)
    this.order_status_code = this.typeCheck<'C' | 'P' | 'S' | 'R'>(
      obj,
      'order_status_code',
      sc => sc === 'C' || sc === 'P' || sc === 'S' || sc === 'R'
    )
    this.image_path = this.typeCheckString(obj, 'image_path')
    this.offer_qty = this.typeCheckNumber(obj, 'offer_qty')
    this.product_name = this.typeCheckString(obj, 'product_name')
    this.sold_datetime = this.typeCheckString(obj, 'sold_datetime')
    this.receipt_code = this.typeCheckString(obj, 'receipt_code')
  }
}
