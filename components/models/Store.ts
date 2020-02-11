import { PositiveInteger } from './utils';
import { OfferSummary } from './OfferSummary';
import { StoreSummary } from './StoreSummary';
import { trackEvent } from 'appcenter-analytics';

export default class Store extends StoreSummary {
    image_path: string;
    description?: string | null;
    open_hours: null | string;
    open_days: Set<ZeroToSix>;
    num_favorites: number;
    phone_num?: string;
    homepage?: string;
    offerInfo: { offer_qty: 0; cheapestOffer: undefined } | { offer_qty: PositiveInteger; cheapestOffer: OfferSummary };
    all_neighborhoods?: string;
    store_type?: StoreType;
    constructor(obj: { [s: string]: any }, location: { lat: number, lon: number }, test: boolean) {
        super(obj, location, test);
        this.num_favorites = this.typeCheck<number>(obj, 'num_favorites', (n) => typeof n === "number");
        this.all_neighborhoods = this.typeCheck<string | undefined>(obj, 'all_neighborhoods', (s) => typeof s === "string" || s === undefined);
        this.description = this.typeCheck<string | undefined | null>(obj, 'description', (s) => typeof s === "string" || s === undefined || s === null);
        this.homepage = this.typeCheck<string | undefined>(obj, 'homepage', (s) => typeof s === "string" || s === undefined);
        this.open_days = new Set(
            obj.open_days === null ? [0, 1, 2, 3, 4, 5, 6] :
                this.typeCheck<string>(obj, 'open_days', (s) => typeof s === "string")
                    .split('').map((s: string) => {
                        const i = parseInt(s);
                        if (isNaN(i) || i > 6 || i < 0) {
                            const instance = JSON.stringify(obj);
                            const key = 'open_days';
                            const value = obj.open_days;
                            const payload = { key, value, instance };
                            if (test) {
                                throw new TypeError('APIData type warning ' + JSON.stringify(payload));
                            } else {
                                trackEvent('APIData type warning', payload);
                                return i as ZeroToSix;
                            }
                        } else {
                            return i as ZeroToSix;
                        }
                    }));
        this.open_hours = this.typeCheck<string | null>(obj, 'open_hours', (s) => typeof s === "string" || s === null);
        this.phone_num = this.typeCheck<string | undefined>(obj, 'phone_num', (s) => typeof s === "string" || s === undefined);
        this.image_path = this.typeCheck<string>(obj, 'image_path', (s) => typeof s === "string");
        this.store_type = this.typeCheck<StoreType | undefined>(obj, 'store_type', (st: any) => {
            return storeTypeArray.includes(st) || st === undefined;
        });
        this.offerInfo = obj.discount ? {
            offer_qty: this.typeCheck<PositiveInteger>(obj, 'offer_qty', (oq) => typeof oq === "number" && Math.round(oq) === oq && oq > 0),
            cheapestOffer: new OfferSummary(obj, test),
        } : { offer_qty: 0, cheapestOffer: undefined };
    }
};

type StoreType = "REST" | "GROC" | "BAKE" | "COFF";
const storeTypeArray: StoreType[] = ["REST", "GROC", "BAKE", "COFF"];
type ZeroToSix = 0 | 1 | 2 | 3 | 4 | 5 | 6;
