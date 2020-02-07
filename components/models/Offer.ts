import { APIData } from './utils';
import GeoDistance from '../services/GeoDistance';

export default class Offer extends APIData {
    sell_by_date: string;
    offer_qty: number;
    pickup_start_time: string;
    unit?: string;
    product_name: string;
    original_price: number;
    sale_price: number;
    offer_state?: "U";
    product_id: number;
    pickup_end_time: string;
    image_path: string;
    distance: number;
    postal_address?: string;
    store_id?: number;
    store_name?: string;
    receipt_code?: string;
    customer_user_id?: string;
    order_status_code?: 'C' | 'S';
    total_price?: number;
    pickedup_datetime?: string;
    lat?: number;
    lon?: number;
    description?: string;
    discount?: number;
    constructor(obj: { [s: string]: any }, location: { lat: number, lon: number }, test: boolean) {
        super(test);
        this.sell_by_date = this.typeCheck<string>(obj, 'sell_by_date', (s) => typeof s === "string");
        this.offer_qty = this.typeCheck<number>(obj, 'offer_qty', (n) => typeof n === "number");
        this.unit = this.typeCheck<string | undefined>(obj, 'unit', (u) => typeof u === "string" || u === undefined);
        this.original_price = this.typeCheck<number>(obj, 'original_price', (s) => typeof s === "number");
        this.offer_state = this.typeCheck<"U" | undefined>(obj, 'offer_state', (os) => [undefined, "U"].includes(os));
        this.image_path = this.typeCheck<string>(obj, 'image_path', (s) => typeof s === 'string');
        this.product_name = this.typeCheck<string>(obj, 'product_name', (s) => typeof s === 'string');
        this.sale_price = this.typeCheck<number>(obj, 'sale_price', (s) => typeof s === 'number');
        this.product_id = this.typeCheck<number>(obj, 'product_id', (s) => typeof s === 'number');
        this.pickup_start_time = this.typeCheck<string>(obj, 'pickup_start_time', (s) => typeof s === 'string');
        this.pickup_end_time = this.typeCheck<string>(obj, 'pickup_end_time', (s) => typeof s === 'string');
        this.postal_address = this.typeCheck<string | undefined>(obj, 'postal_address', (d) => typeof d === "string" || d === undefined);
        this.store_id = this.typeCheck<number | undefined>(obj, 'store_id', (d) => typeof d === "number" || d === undefined);
        this.store_name = this.typeCheck<string | undefined>(obj, 'store_name', (sn) => typeof sn === "string" || sn === undefined);
        this.receipt_code = this.typeCheck<string | undefined>(obj, 'receipt_code', (rc) => typeof rc === "string" || rc === undefined);
        this.customer_user_id = this.typeCheck<string | undefined>(obj, 'customer_user_id', (cui) => typeof cui === "string" || cui === undefined);
        this.order_status_code = this.typeCheck<'C' | 'S' | undefined>(obj, 'order_status_code', (osc) => [undefined, 'C', 'S'].includes(osc));
        this.total_price = this.typeCheck<number | undefined>(obj, 'total_price', (tp) => typeof tp === "number" || tp == undefined);
        this.pickedup_datetime = this.typeCheck<string | undefined>(obj, 'pickedup_datetime', (pd) => typeof pd === "string" || pd === undefined);
        this.lat = obj.lat === undefined ? obj.lat : parseFloat(this.typeCheck<string>(obj, 'lat', (f) => !isNaN(parseFloat(f))));
        this.lon = obj.lon === undefined ? obj.lon : parseFloat(this.typeCheck<string>(obj, 'lon', (f) => !isNaN(parseFloat(f))));
        this.distance = GeoDistance.distance(location.lat, location.lon, this.lat, this.lon);
        this.description = this.typeCheck<string | undefined>(obj, 'description', (rc) => typeof rc === "string" || rc === undefined);
        this.discount = this.typeCheck<number | undefined>(obj, 'discount', (d) => typeof d === 'number' || d === undefined);
    }
}