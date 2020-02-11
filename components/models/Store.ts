import { PositiveInteger } from './utils';
import { OfferSummary } from './OfferSummary';
import { StoreSummary } from './StoreSummary';
import { trackEvent } from 'appcenter-analytics';
import { SupportedLanguage } from '../common/Lang';

export default class Store extends StoreSummary {
    image_path: string;
    description?: string | null;
    open_hours: TimeInterval[];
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
                            }
                        }
                        return i as ZeroToSix;
                    }));
        this.open_hours = obj.open_days === null ? [{ startTime: { hour: 10, minute: 0 }, endTime: { hour: 22, minute: 0 } }] : (() => {
            return this
                .typeCheck<string>(obj, 'open_hours', (s) => typeof s === "string")
                .split(';')[0] // Can specify odd hours after a semicolon later
                .split(',').map((s: string) => {
                    const [startTime, endTime] = s.split("-").map((s: string) => {
                        const [rawHour, rawMinute] = s.split(':');
                        const hour = parseInt(rawHour);
                        const minute = parseInt(rawMinute || '0');
                        if (isNaN(hour) || hour < 0 || hour > 24 || hour === 24 && minute || isNaN(minute) || minute % 5 || minute < 0 || minute > 55) {
                            const instance = JSON.stringify(obj);
                            const key = 'open_days';
                            const value = obj.open_hours;
                            const payload = { key, value, instance };
                            if (test) {
                                throw new TypeError('APIData type warning ' + JSON.stringify(payload));
                            } else {
                                trackEvent('APIData type warning', payload);
                            }
                        }
                        return { hour, minute } as TimeOfDay;
                    });
                    if (!endTime || startTime.hour > endTime.hour || startTime.hour === endTime.hour && startTime.minute > endTime.minute) {
                        const instance = JSON.stringify(obj);
                        const key = 'open_days';
                        const value = obj.open_hours;
                        const payload = { key, value, instance };
                        if (test) {
                            throw new TypeError('APIData type warning ' + JSON.stringify(payload));
                        } else {
                            trackEvent('APIData type warning', payload);
                        }
                    }
                    return { startTime, endTime };
                });
        })();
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
type HourOfTheDay = ZeroToSix | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23;
type MinuteOfTheHour = 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55;
type TimeOfDay = { hour: HourOfTheDay, minute: MinuteOfTheHour } | { hour: 24, minute: 0 };
type TimeInterval = { startTime: TimeOfDay, endTime: TimeOfDay }
