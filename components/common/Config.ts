import {
    Alert,
    Platform,
} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import { NavigationActions } from 'react-navigation';
import Analytics from 'appcenter-analytics';

import Lang, { SimpleKey } from './Lang';
import { Navigation } from '../StoreOffers';

import BuildConfig from '../../build.json';
import GeoDistance from '../services/GeoDistance';

type StoreType = "REST" | "GROC" | "BAKE" | "COFF";
const storeTypeArray: StoreType[] = ["REST", "GROC", "BAKE", "COFF"];

export function arrayCheck<T>(obj: { [s: string]: any }, condition: (element: any) => boolean, test: boolean): T[] {
    if (Array.isArray(obj)) {
        return obj.map((element) => {
            if (condition(element)) {
                return element;
            } else {
                const kind = "Array element is not the expected type. ";
                if (test) {
                    throw new TypeError(kind + "Element: " + JSON.stringify(element) + ". Array: " + JSON.stringify(obj));
                } else {
                    Analytics.trackEvent(kind, { element: JSON.stringify(element), array: JSON.stringify(obj) });
                }
            }
        });
    } else {
        const problem = "Object is not an Array. Object: " + JSON.stringify(obj);
        if (test) {
            throw new TypeError(problem);
        } else {
            Analytics.trackEvent("Not an Array type warning", { problem });
            return obj as T[];
        }
    }
}

export class APIData {
    test: boolean;
    constructor(test: boolean) {
        this.test = test;
    }
    typeCheck<T>(obj: { [s: string]: any }, key: string, condition: (value: any) => boolean): T {
        if (condition(obj[key])) {
            return obj[key];
        } else {
            const kind = "APIData type warning";
            const className = this.constructor.name;
            const problem = "Incorrect type at key: " + key + ", value: " + JSON.stringify(obj[key]) + "\nIn object: " + JSON.stringify(obj);
            if (this.test) {
                throw new TypeError(kind + " " + className + " " + problem);
            } else {
                Analytics.trackEvent(kind, { className, problem });
                return obj[key];
            }
        }
    }
}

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

export type PositiveInteger = number & { __positive_integer: void };

export class Store extends APIData {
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

export class Offer extends APIData {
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
    distance?: number;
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
    constructor(obj: { [s: string]: any }, test: boolean) {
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
        this.distance = this.typeCheck<number | undefined>(obj, 'distance', (d) => typeof d === "number" || d === undefined);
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
        this.description = this.typeCheck<string | undefined>(obj, 'description', (rc) => typeof rc === "string" || rc === undefined);
        this.discount = this.typeCheck<number | undefined>(obj, 'discount', (d) => typeof d === 'number' || d === undefined);
    }
}

export type Notification = {
    type?: "CANCELLED" | "NEWOFFER" | "PICKEDUP";
    receipt_code: string;
}

export interface AppData { user_id: string, email: string, lang?: string, notification_enable: boolean };

type AllAsyncKeys = "sessionToken" |
    "user_id" |
    "email" |
    "lang" |
    "gps" |
    "mute" |
    "notification_enable" |
    "filters" |
    "news";

type NonAsyncKeys = "name" |
    "phone" |
    "image_path";

class Config {
    versionNum = "a.0.1.0";  // EDIT THIS VALUE IN build.json!
    // Used by the ApiConn to point to the API server.
    // apiUrl = "http://damogoapi.wcoding.com:8880/";
    // apiUrl = "https://damogoapi.wcoding.com:8844/";
    apiUrl = "http://192.168.1.111/";
    // apiUrl = "http://10.0.0.115/"  // EDIT THIS VALUE IN build.json!

    customerServiceEmail = "cs@damogo.co.kr";

    paymentSecretUuid = 'f3606d20-3355-11e9-b210-d663bd873d93';

    LOG_LEVEL = 5;  // EDIT THIS VALUE IN build.json!
    SHOW_ERROR_ALERTS = true;  // EDIT THIS VALUE IN build.json!
    // SHOW_ERROR_ALERTS = false;
    CODEPUSH_ENABLED = true;
    PAYMENT_MODE = "TEST";  // EDIT THIS VALUE IN build.json!

    // Used by react-native-image-picker. These will typically be the same value, since the we don't know if photos are taken landscpe or portrait.
    UPLOAD_IMAGE_MAX_HEIGHT = 1200;
    UPLOAD_IMAGE_MAX_WIDTH = 1200;
    UPLOAD_IMAGE_QUALITY = 0.8;  // From 0 to 1.

    // Used to validate inputs. Make sure the input values only contains numbers, letters, and choice extras.
    allowedChars = /^[0-9a-zA-Z -\(\)\*\&\/\,\u1100-\u11FF\u3130-\u318F\uA960-\uA97F\uAC00-\uD7AF\uD7B0-\uD7FF]+$/g;
    allowedNums = /^[0-9]+$/g;
    pageSize = 10;

    // Navigator object for easy opening of the drawer. Not pretty as a global, but does the business.
    mainNavigation: Navigation<{}> | null = null;

    // Default images.
    images = {
        carouselIcon1: require('../../assets/images/carouselNew1.png'),
        carouselIcon2: require('../../assets/images/carouselNew2.png'),
        carouselIcon3: require('../../assets/images/carouselNew3.png'),
        howToIcon1: require('../../assets/images/howtouse1.png'),
        howToIcon2: require('../../assets/images/howtouse2.png'),
        howToIconKor2: require('../../assets/images/howtousekor2.png'),
        howToIcon3: require('../../assets/images/howtouse3.png'),
        damogoLogo: require('../../assets/images/logo.png'),
        damogoLogoWhite: require('../../assets/images/logo2.png'),
        defaultFoodPic: require('../../assets/images/default_sm.jpg'),
        noFoodPic: require('../../assets/images/logogreyblue.png'),
        bowlIcon: require('../../assets/images/damogo_bowl_icon.png'),
        filterIcon: require('../../assets/images/filter-white.png'),
        // filterIconRest: require('../../assets/images/filterIcon-rest.png'),
        // filterIconRestEnabled: require('../../assets/images/filterIcon-rest-enabled.png'),
        // filterIconGroc: require('../../assets/images/filterIcon-groc.png'),
        // filterIconGrocEnabled: require('../../assets/images/filterIcon-groc-enabled.png'),
        // filterIconCoff: require('../../assets/images/filterIcon-coff.png'),
        // filterIconCoffEnabled: require('../../assets/images/filterIcon-coff-enabled.png'),
        // filterIconBake: require('../../assets/images/filterIcon-bake.png'),
        // filterIconBakeEnabled: require('../../assets/images/filterIcon-bake-enabled.png'),
        filterIconPin: require('../../assets/images/filterIcon-pin.png'),
        filterIconPinEnabled: require('../../assets/images/filterIcon-pin-enabled.png'),
        filterIconPinNoOffers: require('../../assets/images/filterIcon-pin-noOffers.png'),
    };

    // Used by AllStoresList and StoreMaps.
    filters = "";

    // Set by Login. Used by Splash to verify session. The initialize function will also put these into the Config.
    // TODO: change notifications, gps to notification_enable in other files
    allAsyncKeys: AllAsyncKeys[] = [
        "sessionToken",
        "user_id",
        "email",
        "lang",
        "gps",
        "mute",
        "notification_enable",
        "filters",
        "news"
    ];

    sessionToken?: string;
    user_id?: string;
    email?: string;
    lang: "en" | "ko" | "" = "";
    gps?: string;
    mute?: string;
    notification_enable?: string;
    news?: string;

    // default filters for "reset" buttonandfor initializing config
    // First luanch 
    defaultFilters = {
        storesEnabled: ["REST", "GROC", "COFF", "BAKE"],
        showFavoritesOnly: false,
        showAvailableOnly: false,
        filterLocationByMe: true,
        showOnlyHood: "",
    }

    // Set by Login and Splash, after reading from Profile API.
    // We're not writing these into Async so that we don't have to keep this data in sync with the API.
    // When the store user edits the profile, we don't have to write to API, then Config, and AsyncStorage.
    // Instead, we just write to the API, then navigate the app back to Splash, which reloads these into Config.
    nonAsyncKeys: (NonAsyncKeys)[] = [
        "name",
        "phone",
        "image_path",
    ];
    name?: string;
    phone?: string;
    image_path?: string;

    // Other data that's not part of the user data
    newLat = 0;
    newLon = 0;
    lat = 0;
    lon = 0;
    deviceToken = "";
    filterSearch = "";
    notifyTime = "";

    notificationNavigation: (() => void) | null = null;

    // =======================================================================
    // INIT AND LOGOUT
    // =======================================================================

    // Makes sure the Config is in sync with the Async Storage. This should be first thing called as app loads.
    initializeConfig = () => {
        this.log(3, "Config: initializeConfig.");

        this.versionNum = `${BuildConfig.version.status}.${BuildConfig.version.major}.${BuildConfig.version.minor}.${BuildConfig.version.maintenance}`;
        this.LOG_LEVEL = BuildConfig.debug;
        this.apiUrl = BuildConfig.apiUrl;
        this.SHOW_ERROR_ALERTS = BuildConfig.errorAlerts;
        this.CODEPUSH_ENABLED = BuildConfig.codePushEnabled;
        this.PAYMENT_MODE = BuildConfig.paymentMode;
        Analytics.trackEvent("App launched", { "Version": this.versionNum });


        const positionOptions = {
            enableHighAccuracy: Platform.OS === "ios",  // Use device GPS.
            timeout: 30000,  // Wait max in milliseconds.
            maximumAge: Platform.OS === "ios" ? 30000 : 0,  // If the devices already has a cached reading younger than this, use it. NOTE: May cause timeout bug.
        };

        // Use GPS to get the current location of the user.
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.log(5, "Config: getCurrentPosition: position:", position);
                this.lat = position.coords.latitude;
                this.lon = position.coords.longitude;
            },
            (error) => {
                Analytics.trackEvent("ERROR: getCurrentPosition", { "Error": JSON.stringify(error) });
                this.log(1, "Config: getCurrentPosition: CATCH: error:", error);
            },
            positionOptions
        );


        return new Promise(async (resolve, reject) => {
            // async function () {
            // NOTE: LOGLEVEL hasn't been properly intialized when first starting up, so compare against hardcoded inital value.

            try {
                // await AsyncStorage.removeItem("@damogo-store:sessionToken");  // Removing old keys.
                // await AsyncStorage.removeItem("@damogo-store:user_name");  // Removing old keys.
                // await AsyncStorage.removeItem("user_name");  // Removing old keys.
                // await AsyncStorage.removeItem("user_lang");  // Removing old keys.
                // await AsyncStorage.removeItem("name");  // Removing old keys.
                if (this.LOG_LEVEL >= 5) {
                    const allKeys = await AsyncStorage.getAllKeys();
                    this.log(5, "Config: initializeConfig: allKeys:", allKeys);
                }

                // Using await, since it makes sense to block while loading this stuff.
                const results = await AsyncStorage.multiGet(this.allAsyncKeys);

                this.log(5, "Config: initializeConfig: results:", results);
                for (let i = 0; i < this.allAsyncKeys.length; i++) {
                    this.log(5, "Config: initializeConfig: loading AsyncStorage key[" + this.allAsyncKeys[i] + "] value[" + results[i][1] + "]");
                    const key = this.allAsyncKeys[i];
                    if (key === "lang") {
                        this.lang = results[i][1] as "en" | "ko" | "" || "";
                    } else
                        this[key] = results[i][1] || "";
                }
                if (this.filters === undefined || this.filters === null || this.filters === "" || (Object.entries(this.filters).length === 0 && this.filters.constructor === Object)) {
                    this.log(1, "Config: InitializeConfig: filters NOT exists, filters: ", this.filters)
                    this.setToStorage("filters", JSON.stringify(this.defaultFilters))
                        .then(() => { this.log(1, "Config: InitializeConfig: defaultfilters: filters: ", this.filters) })
                        .catch((err) => { this.log(1, "Config: InitializeConfig: Catch: err: ", err); Analytics.trackEvent("ERROR: initializeConfig setToStorage filter", { "Error": JSON.stringify(err) }) })
                }
                else {
                    let fullFilterList = { ...this.defaultFilters, ...JSON.parse(this.filters) };
                    this.filters = JSON.stringify(fullFilterList);
                    this.log(1, "Config: Initializing: filters: ", this.filters)
                }

                Analytics.trackEvent("App launched, Logged In", { "User": `${this['user_id']} ${this['email']}` });
                resolve(this['sessionToken']);
            } catch (e) {
                Analytics.trackEvent("ERROR: initializeConfig", { "Error": JSON.stringify(e) });
                this.log(1, "Config: initializeConfig: CATCH: e:", e);
                reject();
            }
        });
    }

    userDataMatchesAppConfig(inData: { email: string }) {
        this.log(3, "Config: userDataMatchesAppConfig.");

        this.log(5, "Config: userDataMatchesAppConfig: inData.email:", inData.email, "Config.email:", this.email);
        if (inData.email === this.email) return true;
        else return false;
    }

    async setAppData(inData: AppData & { [s in NonAsyncKeys]?: string }) {
        this.log(3, "Config: setAppData.");

        try {
            if (!inData.user_id) throw { message: "user_id does not exist in the inData", }
            if (!inData.email) throw { message: "email does not exist in the inData", }
            if (!inData.lang) inData.lang = "";

            if (inData.lang === "" && typeof this.lang !== 'undefined') inData.lang = this.lang;

            await this.setToStorage(
                ['user_id', 'email', 'lang', 'notification_enable'],
                [inData.user_id, inData.email, inData.lang, "" + inData.notification_enable]
            );
            // await this.setToStorage('email', inData.email);
            // await this.setToStorage('lang', inData.lang);

            this.setNonAsyncKeys(inData);  // Set the user data into Config.

            return true;
        }
        catch (error) {
            Analytics.trackEvent("ERROR: setAppData", { "inData": JSON.stringify(inData), "Error": JSON.stringify(error) });
            this.log(1, "Config: setAppData: inData:", inData, " error:", error);
            return false;
        }
    }

    promptForLogin() {
        this.log(3, "Config: promptForLogin.");

        Alert.alert(
            this.i18n("alertLoginToContinueTitle"),
            this.i18n("alertLoginToContinueText"),
            [
                {
                    text: this.i18n("alertCancel"),
                    onPress: () => { this.log(5, "Config: promptForLogin: Cancelled."); },
                    style: 'cancel',
                },
                {
                    text: this.i18n("alertLogin"), onPress: () => {
                        this.log(5, "Config: promptForLogin: Logging in!");

                        this.mainNavigation && this.mainNavigation.reset([NavigationActions.navigate({ routeName: "Login" })], 0);
                    }
                },
            ]
        )
    }

    logout = () => {
        this.log(3, "Config: logout.");

        return new Promise((resolve, reject) => {
            AsyncStorage.multiRemove(this.allAsyncKeys)
                .then(() => {
                    this.log(5, "Config: logout: removeItem: then: SUCCESS.");
                    for (let i = 0; i < this.allAsyncKeys.length; i++) {
                        this.log(5, "Config: logout: Removing key[" + this.allAsyncKeys[i] + "]");
                        this[this.allAsyncKeys[i]] = "";
                    }
                    for (let i = 0; i < this.nonAsyncKeys.length; i++) {
                        this.log(5, "Config: logout: Removing key[" + this.nonAsyncKeys[i] + "]");
                        this[this.nonAsyncKeys[i]] = "";
                    }

                    resolve();
                })
                .catch((error) => {
                    Analytics.trackEvent("ERROR: logout removeItem", { "Error": JSON.stringify(error) });
                    this.log(1, "Config: logout: removeItem: CATCH: error:", error);
                });
        })
    };


    // =======================================================================
    // LANG
    // =======================================================================

    // Gets strings for the language of the given key.
    i18n = (inKey: SimpleKey, inParams?: string[]): string => {
        if (this.lang === "") this.lang = "ko";  // Set a default language.
        if (Lang[this.lang] && Lang[this.lang][inKey]) {
            let currString = Lang[this.lang][inKey];

            if (inParams && typeof currString !== "object") {
                for (let i = 0; i < inParams.length; i++) {
                    currString = currString.replace("{{" + i + "}}", inParams[i]);
                }
            }

            return currString;
        }
        else {
            this.log(5, "Config.i18n: STRING KEY NOT FOUND: this.lang:", this.lang, " inKey:", inKey);
            return "";
        }
    }

    i18nUnitOptions = () => {
        if (this.lang === "") this.lang = "ko";  // Set a default language.
        return Lang[this.lang]["unitOptions"];
    }

    // Formats time in the regional preference.
    i18nTime = (inString: string) => {
        let returnStr = inString;

        if (typeof this.lang === "undefined" || this.lang === "") this.lang = "ko";  // Set a default language.

        if (inString !== null
            && inString !== ""
            && Lang[this.lang]
            && Lang[this.lang].timeAM
            && Lang[this.lang].timePM
        ) {
            const timeArr = inString.split(":");
            let hours = parseInt(timeArr[0]);

            const marker = hours >= 12 ? this.i18n("timePM") : this.i18n("timeAM");  // Determine AM/PM
            hours = ((hours + 11) % 12) + 1;  // Convert into 12hr format, preserving noon at 12.

            // if (this.lang === "en") {
            //     returnStr = hours + ":" + timeArr[1] + " " + marker;
            // }
            // else if (this.lang === "ko") {
            //     returnStr = marker + " " + hours + ":" + timeArr[1];
            // }
            returnStr = this.i18n("timeFormat", [hours.toString(), timeArr[1], marker]);
        }
        else {
            // this.log(5, "Config.i18n: TIME KEY NOT FOUND: this.lang:", this.lang);
        }

        return returnStr;
    }

    // Converts the strings split by a slash. It is assumed the second part of the slash is English.
    i18nName = (inString: string): string => {
        let returnStr = "";

        if (typeof inString !== 'undefined' && inString !== null) {
            const nameSplit = inString.split("/");
            if (this.lang === "en" && nameSplit.length > 1) returnStr = nameSplit[1].trim();
            else returnStr = nameSplit[0].trim();
        }

        return returnStr;
    }

    // Toggling between languages.
    toggleLanguage() {
        if (this.lang === "en") {
            return this.setToStorage("lang", "ko")
        }
        else {
            return this.setToStorage("lang", "en")
        }
    }


    // =======================================================================
    // CONFIG STATE
    // =======================================================================

    //Setting to AsyncStorage regardless of its existence
    setToStorage = (...args: [AllAsyncKeys, string] | [AllAsyncKeys[], string[]]) => {
        const [keyToUpdate, valToUpdate] = args;
        this.log(3, "Config: setToStorage: keyToUpdate:", keyToUpdate, "valToUpdate:", valToUpdate, 'AsyncStorage: ', AsyncStorage);

        return new Promise((resolve, reject) => {
            if (typeof keyToUpdate === 'string' && typeof valToUpdate === "string") {
                AsyncStorage.setItem(keyToUpdate, "" + valToUpdate)
                    .then(() => {
                        if (keyToUpdate === "lang") {
                            this[keyToUpdate] = valToUpdate as "en" | "ko" || "";
                        } else {
                            this[keyToUpdate] = valToUpdate;
                        };
                        this.log(5, "Config: setToStorage: setItem: then: SUCCESS.");
                        resolve();
                    })
                    .catch((error) => {
                        Analytics.trackEvent("ERROR: setToStorage setItem", { "Error": JSON.stringify(error) });
                        this.log(1, "Config: setToStorage: setItem: CATCH: error:", error);
                        reject();
                    });
            }
            else if (typeof keyToUpdate === "object" && typeof valToUpdate === "object") {
                // Prep the data for the multiSet.
                let newArr = [];
                for (let i = 0; i < keyToUpdate.length; i++) {
                    // this.log(5, "Config: setToStorage: multiSet: then: keyToUpdate:", keyToUpdate[i], "valToUpdate:", valToUpdate[i]);
                    newArr.push([keyToUpdate[i], "" + valToUpdate[i]]);
                }
                AsyncStorage.multiSet(newArr)
                    .then(() => {
                        this.log(5, "Config: setToStorage: multiSet: then: SUCCESS.");
                        // Once Async is finished, then set the Config values.
                        for (let i = 0; i < keyToUpdate.length; i++) {
                            const key = keyToUpdate[i];
                            if (key === "lang") {
                                this[key] = valToUpdate[i] as "en" | "ko" || "";
                            } else {
                                this[key] = valToUpdate[i];
                            };
                        }
                        resolve();
                    })
                    .catch((error) => {
                        Analytics.trackEvent("ERROR: setToStorage multiSet", { "Error": JSON.stringify(error) });
                        this.log(1, "Config: setToStorage: multiSet: CATCH: error:", error);
                        reject();
                    });
            }
        });
    };

    // Using the API supplied profile data, set the Config properties.
    setNonAsyncKeys(inProfile: { [s in NonAsyncKeys]?: string }) {
        for (let i = 0; i < this.nonAsyncKeys.length; i++) {
            let thisProfileKey = this.nonAsyncKeys[i];

            if (inProfile[thisProfileKey] !== null && inProfile[thisProfileKey] !== "") {
                this[thisProfileKey] = inProfile[thisProfileKey];  // Write the profile data into Config.
            }
            else {
                this[thisProfileKey] = "";
            }
            this.log(5, "Config: setNonAsyncKeys: Config[" + thisProfileKey + "] set to [" + this[thisProfileKey] + "]");
        }
    }


    // =======================================================================
    // OFFERS
    // =======================================================================

    // Storage for all things coming in.
    allOffers: Store[] = [];

    // Components that want to know when new things come in. Should be populated with callbacks.
    offersUpdatedListeners: (() => void)[] = [];

    // Convenience function to add to offersUpdatedListeners. The newListeners should be handlers (functions!).
    addOffersUpdatedListener = (newListener: () => void) => {
        this.log(3, "Config: addOffersUpdatedListener: newListener:", newListener);
        // Toggle the existence of a listener within the offersUpdatedListeners array.
        const idxListener = this.offersUpdatedListeners.indexOf(newListener);  // Check to see if the newListener is already in the offersUpdatedListeners list.
        this.log(5, "Config: addOffersUpdatedListener: idxListener:", idxListener, " offersUpdatedListeners:", this.offersUpdatedListeners);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.offersUpdatedListeners.push(newListener);
            return newLen - 1;
        }
    };

    // Convenience function to remove from offersUpdatedListeners. The newListeners should be handlers (functions!).
    removeOffersUpdatedListener = (newListener: () => void) => {
        this.log(3, "Config: removeOffersUpdatedListener: newListener:", newListener, " offersUpdatedListeners.length:", this.offersUpdatedListeners.length);
        // Toggle the existence of a listener within the offersUpdatedListeners array.
        const idxListener = this.offersUpdatedListeners.indexOf(newListener);  // Check to see if the newListener is already in the offersUpdatedListeners list.
        this.log(5, "Config: removeOffersUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.offersUpdatedListeners.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeOffersUpdatedListener: END: offersUpdatedListeners.length:", this.offersUpdatedListeners.length);
    };

    // Convenience function to notify everyone on the offersUpdatedListeners list.
    notifyOffersUpdatedListeners = () => {
        this.log(3, "Config: notifyOffersUpdatedListeners: ");
        for (let i = 0; i < this.offersUpdatedListeners.length; i++) {
            if (typeof this.offersUpdatedListeners[i] === 'function') this.offersUpdatedListeners[i]();
        }
        this.log(5, "Config: notifyOffersUpdatedListeners: success");
    };


    applyFilters = () => {

        const filtersParsed = JSON.parse(this.filters);
        this.log(5, "Config: applyFilters: filtersParsed: ", filtersParsed);

        let listHasOffers: Store[] = [];
        let listNoOffers = [];
        for (let i = 0; i < this.allOffers.length; i++) {
            let thisStore = this.allOffers[i];
            let filterOut = false;

            // Check if this offer is one of the enabled types.
            if (!filterOut && !filtersParsed.storesEnabled.includes(thisStore.store_type)) {
                this.log(5, "this: applyFilters: Store NOT enabled:", thisStore.store_name, thisStore.store_type);
                filterOut = true;
            }

            // Only include stores in the favorites list.
            if (!filterOut && filtersParsed.showFavoritesOnly && !this.allFavorites.includes(thisStore.store_id)) {
                this.log(5, "this: applyFilters: Store NOT a favorite:", thisStore.store_name, thisStore.store_id);
                filterOut = true;
            }

            // Only include stores with the selected neighborhood.
            if (!filterOut && !filtersParsed.filterLocationByMe && filtersParsed.showOnlyHood !== ""
                && thisStore.all_neighborhoods && thisStore.all_neighborhoods.indexOf(filtersParsed.showOnlyHood) === -1) {
                this.log(5, "this: applyFilters: Store NOT in selected neighborhood:", thisStore.store_name, thisStore.all_neighborhoods);
                filterOut = true;
            }

            if (!filterOut) {
                thisStore.store_name = this.i18nName(thisStore.store_name);  // Translate the store name before pushing, so sort works correctly by name.

                if (thisStore.offerInfo.offer_qty) listHasOffers.push(thisStore);
                else listNoOffers.push(thisStore);
            }
        }

        listHasOffers.sort(this.storeDistanceSort);  // Sorting by distance.

        // Only include stores that have offers.
        if (filtersParsed.showAvailableOnly) {
            this.allOffers = listHasOffers;
        }
        else {
            listNoOffers.sort(this.storeDistanceSort);  // Sorting by distance.

            this.allOffers = [...listHasOffers, ...listNoOffers];
        }
    };

    storeDistanceSort(a: Store, b: Store) { return a.distance - b.distance; }

    // =======================================================================
    // FAVORITES
    // =======================================================================

    // Storage for all things coming in.
    allFavorites: number[] = [];

    // // Components that want to know when new things come in. Should be populated with callbacks.
    favoritesListeners: (() => void)[] = [];

    // // Convenience function to add to uploadsListUpdated. The newListeners should be handlers (functions!).
    addFavoritesListener = (newListener: () => void) => {
        this.log(3, "Config: addFavoritesListener: newListener:", newListener);
        // Toggle the existence of a listener within the favoritesListeners array.
        const idxListener = this.favoritesListeners.indexOf(newListener);  // Check to see if the newListener is already in the favoritesListeners list.
        this.log(5, "Config: addFavoritesListener: idxListener:", idxListener, " favoritesListeners:", this.favoritesListeners);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.favoritesListeners.push(newListener);
            return newLen - 1;  // Return the index of the new listener.
        }
    };

    // // Convenience function to remove from favoritesListeners. The newListeners should be handlers (functions!).
    removeFavoritesListener = (newListener: () => void) => {
        this.log(3, "Config: removeFavoritesListener: newListener:", newListener, " favoritesListeners.length:", this.favoritesListeners.length);
        // Toggle the existence of a listener within the favoritesListeners array.
        const idxListener = this.favoritesListeners.indexOf(newListener);  // Check to see if the newListener is already in the favoritesListeners list.
        this.log(5, "Config: removeFavoritesListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.favoritesListeners.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeFavoritesListener: END: favoritesListeners.length:", this.favoritesListeners.length);
    };

    // // Convenience function to notify everyone on the favoritesListeners list.
    notifyFavoritesListeners = () => {
        this.log(3, "Config: notifyFavoritesListeners.");
        for (let i = 0; i < this.favoritesListeners.length; i++) {
            if (typeof this.favoritesListeners[i] === 'function') this.favoritesListeners[i]();
        }
    };


    // =======================================================================
    // NOTIFICATIONS
    // =======================================================================

    // // Components that want to know when new things come in. Should be populated with callbacks.
    notificationsListeners: ((data: Notification) => void)[] = [];

    // // Convenience function to add to uploadsListUpdated. The newListeners should be handlers (functions!).
    addNotificationsListener = (newListener: (data: Notification) => void) => {
        this.log(3, "Config: addNotificationsListener: newListener:", newListener);
        // Toggle the existence of a listener within the notificationsListeners array.
        const idxListener = this.notificationsListeners.indexOf(newListener);  // Check to see if the newListener is already in the notificationsListeners list.
        this.log(5, "Config: addNotificationsListener: idxListener:", idxListener, " notificationsListeners:", this.notificationsListeners);

        if (idxListener === -1) {  // If it doesn't exist, add it.
            const newLen = this.notificationsListeners.push(newListener);
            return newLen - 1;  // Return the index of the new listener.
        }
    };

    // // Convenience function to remove from notificationsListeners. The newListeners should be handlers (functions!).
    removeNotificationsListener = (newListener: (data: Notification) => void) => {
        this.log(3, "Config: removeNotificationsListener: newListener:", newListener, " notificationsListeners.length:", this.notificationsListeners.length);
        // Toggle the existence of a listener within the notificationsListeners array.
        const idxListener = this.notificationsListeners.indexOf(newListener);  // Check to see if the newListener is already in the notificationsListeners list.
        this.log(5, "Config: removeNotificationsListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.notificationsListeners.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeNotificationsListener: END: notificationsListeners.length:", this.notificationsListeners.length);
    };

    // // Convenience function to notify everyone on the notificationsListeners list.
    notifyNotificationsListeners = (data: Notification) => {
        this.log(3, "Config: notifyNotificationsListeners.");
        for (let i = 0; i < this.notificationsListeners.length; i++) {
            if (typeof this.notificationsListeners[i] === 'function') this.notificationsListeners[i](data);
        }
    };


    // =======================================================================
    // UTILITY
    // =======================================================================

    // Considating all logging here to allow for custom handling of logging.
    // TODO: Maybe add file logging for production? Maybe send errors to API for remote diagnosis?
    log = (inLevel: number, ...inMessage: any[]) => {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };

    // Just returns a date in the ISO (YYYY-MM-DD) format.
    formatISODate() {
        const inDate = new Date();
        const d = new Date(inDate);

        let month = '' + (d.getMonth() + 1);
        if (month.length < 2) month = '0' + month;

        let day = '' + d.getDate();
        if (day.length < 2) day = '0' + day;

        const year = d.getFullYear();

        return [year, month, day].join('-');
    }

    // Returns a date (today) with the given String hh:mm time. The second parameter is option, if a certain Date
    // should be used for the time. The hours/minutes of the second parameter will be overwritten.
    getDateWithTime(inTimeStr: string) {
        let newDate = new Date();

        if (typeof inTimeStr !== 'undefined' && inTimeStr !== null && inTimeStr !== "") {
            const timeArr = inTimeStr.split(":");
            const hour = parseInt(timeArr[0]);
            const minute = parseInt(timeArr[1]);

            newDate.setHours(hour);
            newDate.setMinutes(minute);
        }

        return newDate;
    }

    /**
    * @param {string} UTCTimeStr : "YYYY-MM-DD hh:mm:ss"
    * @description : convert UTC time to local time
    */
    convertUTCDateToLocalDate(UTCTimeStr: string) {
        // Datetime string from the server is in UTC but the app assumes it's local time
        // So you have to add time zone first and then format it into ISO8601.
        return new Date(UTCTimeStr.trim().replace(' ', 'T') + "Z").toJSON()
    }

    /**
     * @param {string} dateString
     * @description : convert ISO8601 date to SQL format one
     */
    convertISO8601ToSQLDate(dateString: string) {
        this.log(5, "Config: convertISO8601ToSQLDate: dateString", dateString)
        let dateObj = new Date(dateString);
        return dateObj.toISOString().slice(0, 19).replace('T', ' ').trim()
    }
};

export default new Config();