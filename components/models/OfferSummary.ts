import { APIData, TimeOfDay } from './utils';

export class OfferSummary extends APIData {
    discount: number;
    original_price: number;
    sale_price: number;
    pickup_start_time: TimeOfDay;
    pickup_end_time: TimeOfDay;
    constructor(obj: { [s: string]: any }, test: boolean) {
        super(test);
        this.discount = this.typeCheck<number>(obj, 'discount', (n) => typeof n === "number");
        this.original_price = this.typeCheck<number>(obj, 'original_price', (n) => typeof n === "number");
        this.sale_price = this.typeCheck<number>(obj, 'sale_price', (n) => typeof n === "number");

        const pickup_start_time = this.typeCheck<string>(obj, 'pickup_start_time', (n) => typeof n === "string");
        const pickup_end_time = this.typeCheck<string>(obj, 'pickup_end_time', (n) => typeof n === "string");

        this.pickup_start_time = this.typeCheckTimeOfDay(obj, 'pickup_start_time', pickup_start_time);
        this.pickup_end_time = this.typeCheckTimeOfDay(obj, 'pickup_end_time', pickup_end_time);
    }
}