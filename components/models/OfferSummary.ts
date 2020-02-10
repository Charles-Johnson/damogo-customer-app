import { APIData } from './utils';

export class OfferSummary extends APIData {
    discount: number;
    original_price: number;
    sale_price: number;
    pickup_start_time: string;
    pickup_end_time: string;
    constructor(obj: { [s: string]: any }, test: boolean) {
        super(test);
        this.discount = this.typeCheck<number>(obj, 'discount', (n) => typeof n === "number");
        this.original_price = this.typeCheck<number>(obj, 'original_price', (n) => typeof n === "number");
        this.sale_price = this.typeCheck<number>(obj, 'sale_price', (n) => typeof n === "number");
        this.pickup_start_time = this.typeCheck<string>(obj, 'pickup_start_time', (n) => typeof n === "string");
        this.pickup_end_time = this.typeCheck<string>(obj, 'pickup_end_time', (n) => typeof n === "string");
    }
}