import {OfferSummary} from './OfferSummary'
import {StoreSummary} from './StoreSummary'

export class Receipt extends OfferSummary {
  order_status_code: 'C' | 'P' | 'S'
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
    this.order_status_code = this.typeCheck<'C' | 'P' | 'S'>(
      obj,
      'order_status_code',
      sc => sc === 'C' || sc === 'P' || sc === 'S'
    )
    this.image_path = this.typeCheck<string>(
      obj,
      'image_path',
      ip => typeof ip === 'string'
    )
    this.offer_qty = this.typeCheck<number>(
      obj,
      'offer_qty',
      oq => typeof oq === 'number'
    )
    this.product_name = this.typeCheck<string>(
      obj,
      'product_name',
      pn => typeof pn === 'string'
    )
    this.sold_datetime = this.typeCheck<string>(
      obj,
      'sold_datetime',
      sd => typeof sd === 'string'
    )
    this.receipt_code = this.typeCheck<string>(
      obj,
      'receipt_code',
      rc => typeof rc === 'string'
    )
  }
}
