import Store, { WeeklySchedule } from './Store';
import Offer from './Offer';
import { APIData, arrayCheck } from './utils';

export default class StoreOffersType extends APIData {
    store: Store;
    offers: Offer[];
    sold_out: Offer[];
    offers_pickup_schedule: WeeklySchedule[];
    constructor(obj: { [s: string]: any }, location: { lat: number, lon: number }, test: boolean) {
        super(test);
        this.store = new Store(obj.store, location, test);
        this.offers = arrayCheck<Offer>(obj.offers, () => true, test).map((offer) => new Offer(offer, test));
        this.sold_out = arrayCheck<Offer>(obj.sold_out, () => true, test).map((offer) => new Offer(offer, test));
        this.offers_pickup_schedule = this.offers.concat(this.sold_out).map((offer) => this.store.pickupSchedule(offer));
    }
};