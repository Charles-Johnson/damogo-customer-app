import { OfferSummary } from './OfferSummary';

export default class Offer extends OfferSummary {
    sell_by_date: string;
    offer_qty: number;
    unit?: string;
    product_name: string;
    offer_state?: "U";
    product_id: number;
    image_path: string;
    constructor(obj: { [s: string]: any }, test: boolean) {
        super(obj, test);
        this.sell_by_date = this.typeCheck<string>(obj, 'sell_by_date', (s) => typeof s === "string");
        this.offer_qty = this.typeCheck<number>(obj, 'offer_qty', (n) => typeof n === "number");
        this.unit = this.typeCheck<string | undefined>(obj, 'unit', (u) => typeof u === "string" || u === undefined);
        this.offer_state = this.typeCheck<"U" | undefined>(obj, 'offer_state', (os) => [undefined, "U"].includes(os));
        this.image_path = this.typeCheck<string>(obj, 'image_path', (s) => typeof s === 'string');
        this.product_name = this.typeCheck<string>(obj, 'product_name', (s) => typeof s === 'string');
        this.product_id = this.typeCheck<number>(obj, 'product_id', (s) => typeof s === 'number');
    }
}