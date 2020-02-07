import Store from './Store';
import Offer from './Offer';
import { APIData, arrayCheck } from './utils';

export default class StoreOffersType extends APIData {
    store: Store;
    offers: Offer[];
    sold_out: Offer[];
    constructor(obj: { [s: string]: any }, location: { lat: number, lon: number }, test: boolean) {
        super(test);
        this.store = new Store(obj.store, location, test);
        this.offers = arrayCheck<Offer>(obj.offers, () => true, test).map((offer) => new Offer(offer, location, test));
        this.sold_out = arrayCheck<Offer>(obj.sold_out, () => true, test).map((offer) => new Offer(offer, location, test));
    }
};