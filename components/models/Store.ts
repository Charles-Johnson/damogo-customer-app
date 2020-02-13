import { PositiveInteger } from './utils';
import { OfferSummary } from './OfferSummary';
import { StoreSummary } from './StoreSummary';
import { trackEvent } from 'appcenter-analytics';
import { ArrayKey, SimpleKey } from '../common/Lang';

export default class Store extends StoreSummary {
    image_path: string;
    description?: string | null;
    open_hours: OpenHoursByDay;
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
        this.offerInfo = obj.discount ? {
            offer_qty: this.typeCheck<PositiveInteger>(obj, 'offer_qty', (oq) => typeof oq === "number" && Math.round(oq) === oq && oq > 0),
            cheapestOffer: new OfferSummary(obj, test),
        } : { offer_qty: 0, cheapestOffer: undefined };
        this.open_hours = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
        const open_days = obj.open_days === null ? [] :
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
                });
        if (obj.open_hours !== null) {
            const open_hours = open_days.map((day) => {
                if (this.offerInfo.cheapestOffer) {
                    const [startTime, endTime] = ['pickup_start_time', 'pickup_end_time'].map((key: string) =>
                        this.typeCheckTimeOfDay(obj, key, obj[key])
                    );
                    return this.splitTimeInterval(day, { startTime, endTime });
                } else {
                    return this
                        .typeCheck<string>(obj, 'open_hours', (s) => typeof s === "string")
                        .split(';')[0] // Can specify odd hours after a semicolon later
                        .split(',').map((s: string) => {
                            const [startTime, endTime] = s.split("-").map((s: string) =>
                                this.typeCheckTimeOfDay(obj, 'open_hours', s)
                            );
                            if (!endTime) {
                                const instance = JSON.stringify(obj);
                                const value = obj.open_hours;
                                const payload = { key: 'open_hours', value, instance };
                                if (this.test) {
                                    throw new TypeError('APIData type warning ' + JSON.stringify(payload));
                                } else {
                                    trackEvent('APIData type warning', payload);
                                    return { startTime, endTime };
                                }
                            }
                            return this.splitTimeInterval(day, { startTime, endTime });
                        });
                }
            });
            open_days.forEach((day, index) => {
                this.open_hours[day] = this.open_hours[day].concat(open_hours[index]);
            });
        }
        this.typeCheck<TimeInterval[]>(this, 'open_hours', inSequence);
        this.phone_num = this.typeCheck<string | undefined>(obj, 'phone_num', (s) => typeof s === "string" || s === undefined);
        this.image_path = this.typeCheck<string>(obj, 'image_path', (s) => typeof s === "string");
        this.store_type = this.typeCheck<StoreType | undefined>(obj, 'store_type', (st: any) => {
            return storeTypeArray.includes(st) || st === undefined;
        });
    }
    displayOpeningTime(config: { i18n: (key: SimpleKey) => string, i18nArray: (key: ArrayKey) => string[] }, dateToTest?: Date) {
        const now = dateToTest || new Date();
        const dayOfTheWeek = now.getDay() as ZeroToSix;
        const hourOfTheDay = now.getHours();
        const minuteOfTheHour = now.getMinutes();
        let nextDayOpen: ZeroToSix | 'Today' | 'Tomorrow' = 'Today';
        let nextOpeningTime: TimeOfDay | 'now' = 'now';
        let nextClosingTime: TimeOfDay | 'never' = 'never';
        const open_hours_today = this.open_hours[dayOfTheWeek];
        const openedToday = open_hours_today.some((ti, index) => {
            switch (relativeToInterval(ti, hourOfTheDay, minuteOfTheHour)) {
                case RelativeTiming.Early:
                    nextDayOpen = 'Today';
                    nextOpeningTime = ti.startTime;
                    nextClosingTime = this.nextClosingTime(dayOfTheWeek, ti.endTime);
                    return true; // stop searching other intervals
                case RelativeTiming.During:
                    nextDayOpen = 'Today';
                    nextOpeningTime = 'now';
                    nextClosingTime = ti.endTime;
                    return true; // stop searching other intervals
                case RelativeTiming.Late:
                    if (index + 1 < open_hours_today.length) {
                        nextOpeningTime = open_hours_today[index + 1].startTime;
                        nextClosingTime = this.nextClosingTime(dayOfTheWeek, open_hours_today[index + 1].endTime);
                    } else {
                        const nextNumberedDayOpen = this.nextDayOpen(dayOfTheWeek);
                        nextDayOpen = (nextNumberedDayOpen - dayOfTheWeek) % 7 === 1 ? 'Tomorrow' : nextNumberedDayOpen;
                        nextOpeningTime = this.open_hours[nextNumberedDayOpen][0].startTime;
                        nextClosingTime = this.nextClosingTime(nextNumberedDayOpen, this.open_hours[nextNumberedDayOpen][0].endTime);
                    }
                    return true; // continue searching other intervals
            }
        });
        if (!openedToday) {
            const nextNumberedDayOpen = this.nextDayOpen(dayOfTheWeek);
            nextDayOpen = (nextNumberedDayOpen - dayOfTheWeek) % 7 === 1 ? 'Tomorrow' : nextNumberedDayOpen;
            nextOpeningTime = this.open_hours[nextNumberedDayOpen][0].startTime;
            nextClosingTime = this.nextClosingTime(nextNumberedDayOpen, this.open_hours[nextNumberedDayOpen][0].endTime);
        }
        if (nextClosingTime === 'never') {
            return '24/7';
        } else {
            const formattedDay = 'Today' === nextDayOpen || 'Tomorrow' === nextDayOpen ? config.i18n(nextDayOpen) : config.i18nArray('dayOfTheWeek')[nextDayOpen];
            const formattedStartTime = 'now' === nextOpeningTime ? config.i18n(nextOpeningTime) : formatTime(nextOpeningTime);
            return ('now' === nextOpeningTime ? '' : formattedDay + ' ') + formattedStartTime + config.i18n('timeIntervalSeparator') + formatTime(nextClosingTime);
        }
    }
    nextDayOpen(dayOfTheWeek: ZeroToSix, ): ZeroToSix {
        const theDayAfter = dayOfTheWeek % 7 + 1 as ZeroToSix;
        for (
            let nextday = theDayAfter;
            nextday !== dayOfTheWeek;
            nextday = nextday % 7 + 1 as ZeroToSix
        ) {
            if (this.open_hours[nextday].length) {
                return nextday;
            }
        }
        throw new Error("No next day open!");
    }
    nextRelativeDayOpen(dayOfTheWeek: ZeroToSix): ZeroToSix | 'Tomorrow' {
        const nextDay = this.nextDayOpen(dayOfTheWeek);
        return (nextDay - dayOfTheWeek) % 7 === 1 ? 'Tomorrow' : nextDay;
    }
    nextClosingTime(today: ZeroToSix, endTimeForThatDay: TimeOfDay): TimeOfDay {
        let nextDayOpen: ZeroToSix;
        if (endTimeForThatDay.hour === 24 && (() => {
            nextDayOpen = this.nextDayOpen(today);
            const { hour, minute } = this.open_hours[nextDayOpen][0].startTime;
            return hour === 0 && minute === 0;
        })()) {
            return this.open_hours[nextDayOpen][0].endTime;
        } else {
            return endTimeForThatDay;
        }
    }
    typeCheckTimeOfDay(obj: { [s: string]: any }, key: string, s: string): TimeOfDay {
        const [rawHour, rawMinute] = s.split(':');
        const hour = parseInt(rawHour);
        const minute = parseInt(rawMinute || '0');
        if (isNaN(hour) || hour < 0 || hour > 24 || hour === 24 && minute || isNaN(minute) || minute % 5 || minute < 0 || minute > 55) {
            const instance = JSON.stringify(obj);
            const value = obj[key];
            const payload = { key, value, instance };
            if (this.test) {
                throw new TypeError('APIData type warning ' + JSON.stringify(payload));
            } else {
                trackEvent('APIData type warning', payload);
            }
        }
        return { hour, minute } as TimeOfDay;
    }
    splitTimeInterval(day: ZeroToSix, { startTime, endTime }: TimeInterval): TimeInterval {
        if (startTime.hour > endTime.hour || startTime.hour === endTime.hour && startTime.minute > endTime.minute) {
            this.open_hours[(day + 1) % 7 as ZeroToSix].push({ startTime: { hour: 0, minute: 0 }, endTime });
            const midnight: TimeOfDay = { hour: 24, minute: 0 };
            return { startTime, endTime: midnight };
        } else {
            return { startTime, endTime };
        }
    }
};

type StoreType = "REST" | "GROC" | "BAKE" | "COFF";
const storeTypeArray: StoreType[] = ["REST", "GROC", "BAKE", "COFF"];
type ZeroToSix = 0 | 1 | 2 | 3 | 4 | 5 | 6;
type HourOfTheDay = ZeroToSix | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23;
type MinuteOfTheHour = 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55;
type TimeOfDay = { hour: HourOfTheDay, minute: MinuteOfTheHour } | { hour: 24, minute: 0 };
type TimeInterval = { startTime: TimeOfDay, endTime: TimeOfDay }

const chronological = (before: TimeOfDay, after: TimeOfDay): boolean => {
    return before.hour < after.hour || before.hour === after.hour && before.minute < after.minute;
}

const formatTime = ({ hour, minute }: TimeOfDay): string => {
    const formattedMinute = minute ? (':' + (~~(minute / 10) ? `${minute}` : `0${minute}`)) : '';
    const hoursPastNoonOrMidnight = hour % 12;
    if (hoursPastNoonOrMidnight) {
        if (~~(hour / 12)) {
            return `${hoursPastNoonOrMidnight}${formattedMinute}pm`
        } else {
            return `${hoursPastNoonOrMidnight}${formattedMinute}am`
        }
    } else {
        switch (hour) {
            case 12:
                return '12pm';
            default:
                return '12am';
        }
    }
};

const inSequence = (open_hours: TimeInterval[]): boolean => {
    for (let i = 1; i < open_hours.length; i++) {
        if (!chronological(open_hours[i - 1].endTime, open_hours[i].startTime)) {
            return false;
        }
    }
    return true;
}

const relativeToInterval = (interval: TimeInterval, hour: number, minute: number): RelativeTiming => {
    if (hour < interval.startTime.hour) {
        return RelativeTiming.Early;
    } else if (interval.endTime.hour < hour) {
        return RelativeTiming.Late;
    } else if (hour === interval.startTime.hour) {
        return interval.startTime.minute <= minute ? RelativeTiming.During : RelativeTiming.Early;
    } else if (hour === interval.endTime.hour) {
        return minute < interval.endTime.minute ? RelativeTiming.During : RelativeTiming.Late;
    } else {
        return RelativeTiming.During;
    }
}

enum RelativeTiming {
    Early,
    During,
    Late
}

type OpenHoursByDay = { [day in ZeroToSix]: TimeInterval[] };