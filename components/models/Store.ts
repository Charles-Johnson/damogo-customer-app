import { APIData, PositiveInteger } from './utils';
import GeoDistance from '../services/GeoDistance';

export default class Store extends APIData {
    store_id: number;
    store_name: string;
    lat?: number;
    lon?: number;
    postal_address: string;
    image_path: string;
    description?: string | null;
    open_hours: null | string;
    open_days: null | string;
    num_favorites: number;
    phone_num?: string;
    homepage?: string;
    offerInfo: { offer_qty: 0; cheapestOffer: undefined } | { offer_qty: PositiveInteger; cheapestOffer: CheapestOffer };
    all_neighborhoods?: string;
    store_type?: StoreType;
    distance: number;
    constructor(obj: { [s: string]: any }, location: { lat: number, lon: number }, test: boolean) {
        super(test);
        this.lat = obj.lat === undefined ? obj.lat : parseFloat(this.typeCheck<string>(obj, 'lat', (f) => !isNaN(parseFloat(f))));
        this.lon = obj.lon === undefined ? obj.lon : parseFloat(this.typeCheck<string>(obj, 'lon', (f) => !isNaN(parseFloat(f))));


        this.store_id = this.typeCheck<number>(obj, 'store_id', (n) => typeof n === "number");
        this.num_favorites = this.typeCheck<number>(obj, 'num_favorites', (n) => typeof n === "number");

        this.all_neighborhoods = this.typeCheck<string | undefined>(obj, 'all_neighborhoods', (s) => typeof s === "string" || s === undefined);
        this.description = this.typeCheck<string | undefined | null>(obj, 'description', (s) => typeof s === "string" || s === undefined || s === null);
        this.homepage = this.typeCheck<string | undefined>(obj, 'homepage', (s) => typeof s === "string" || s === undefined);
        this.open_days = this.typeCheck<string | null>(obj, 'open_days', (s) => typeof s === "string" || s == null);
        this.open_hours = this.typeCheck<string | null>(obj, 'open_hours', (s) => typeof s === "string" || s === null);
        this.phone_num = this.typeCheck<string | undefined>(obj, 'phone_num', (s) => typeof s === "string" || s === undefined);
        this.postal_address = this.typeCheck<string>(obj, 'postal_address', (s) => typeof s === "string");
        this.image_path = this.typeCheck<string>(obj, 'image_path', (s) => typeof s === "string");
        this.store_name = this.typeCheck<string>(obj, 'store_name', (s) => typeof s === "string");
        this.store_type = this.typeCheck<StoreType | undefined>(obj, 'store_type', (st: any) => {
            return storeTypeArray.includes(st) || st === undefined;
        });
        this.offerInfo = obj.discount ? {
            offer_qty: this.typeCheck<PositiveInteger>(obj, 'offer_qty', (oq) => typeof oq === "number" && Math.round(oq) === oq && oq > 0),
            cheapestOffer: new CheapestOffer(obj, test),
        } : { offer_qty: 0, cheapestOffer: undefined };
        this.distance = GeoDistance.distance(location.lat, location.lon, this.lat, this.lon);
    }
};

type StoreType = "REST" | "GROC" | "BAKE" | "COFF";
const storeTypeArray: StoreType[] = ["REST", "GROC", "BAKE", "COFF"];

class CheapestOffer extends APIData {
    discount: number;
    sold_offer_qty: number;
    original_price: number;
    sale_price: number;
    pickup_start_time: string;
    pickup_end_time: string;
    constructor(obj: { [s: string]: any }, test: boolean) {
        super(test);
        this.discount = this.typeCheck<number>(obj, 'discount', (n) => typeof n === "number");
        this.sold_offer_qty = this.typeCheck<number>(obj, 'sold_offer_qty', (n) => typeof n === "number");
        this.original_price = this.typeCheck<number>(obj, 'original_price', (n) => typeof n === "number");
        this.sale_price = this.typeCheck<number>(obj, 'sale_price', (n) => typeof n === "number");
        this.pickup_start_time = this.typeCheck<string>(obj, 'pickup_start_time', (n) => typeof n === "string");
        this.pickup_end_time = this.typeCheck<string>(obj, 'pickup_end_time', (n) => typeof n === "string");
    }
}