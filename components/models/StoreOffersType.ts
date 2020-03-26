import Store, {WeeklySchedule} from './Store'
import Offer from './Offer'
import {APIData, arrayCheck, TrackEvent} from './utils'

export default class StoreOffersType extends APIData {
  store: Store
  offers: Offer[]
  sold_out: Offer[]
  offers_pickup_schedule: WeeklySchedule[]
  constructor(
    obj: {[s: string]: any},
    location: {lat: number; lon: number},
    trackEvent?: TrackEvent
  ) {
    super(trackEvent)
    this.store = new Store(obj.store, location, trackEvent)
    this.offers = arrayCheck<Offer>(obj.offers, () => true, trackEvent).map(
      offer => new Offer(offer, trackEvent)
    )
    this.sold_out = arrayCheck<Offer>(obj.sold_out, () => true, trackEvent).map(
      offer => new Offer(offer, trackEvent)
    )
    this.offers_pickup_schedule = this.offers
      .concat(this.sold_out)
      .map(offer => this.store.pickupSchedule(offer))
  }
}
