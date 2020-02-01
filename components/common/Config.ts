// @ts-nocheck

import {
    Alert,
    Platform,
} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import { NavigationActions } from 'react-navigation';
import Analytics from 'appcenter-analytics';

import Lang, { supportedLans } from './Lang';
import { Navigation } from '../StoreOffers';

const BuildConfig = require('../../build.json');

export type Store = {
    store_id: number;
    store_name: string;
    lat: number;
    lon: number;
    distance?: string | 0;
    postal_address: string;
    image_path: string;
    description: string;
    open_hours: string;
    open_days: string;
    num_favorites: number;
    phone_num: string;
    homepage: string;
    discount: string;
    sold_offer_qty: number;
    original_price: string;
    sale_price: string;
    pickup_start_time: string;
    pickup_end_time: string;
    offer_qty: string;
    all_neighborhoods: string[]
};

export type Offer = {
    sell_by_date: string;
    offer_qty: number;
    pickup_start_time: string;
    unit: string;
    product_name: string;
    original_price: string;
    sale_price: string;
    offer_state?: "U";
    product_id: string;
    pickup_end_time: string;
    image_path: string;
}

export type Notification = {
    type: "CANCELLED" | "NEWOFFER";
}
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
    // STUB_DATA = true;
    STUB_DATA = false;  // EDIT THIS VALUE IN build.json!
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
    allAsyncKeys: ("sessionToken" |
        "user_id" |
        "email" |
        "lang" |
        "gps" |
        "mute" |
        "notification_enable" |
        "filters" |
        "news")[] = [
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
    nonAsyncKeys = [
        "name",
        "phone",
        "image_path",
    ];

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
        Analytics.trackEvent("App launched");

        if (typeof BuildConfig !== "undefined" && BuildConfig !== null) {
            if (this.exists("version", BuildConfig)) {
                this.versionNum = `${BuildConfig.version.status}.${BuildConfig.version.major}.${BuildConfig.version.minor}.${BuildConfig.version.maintenance}`;
            }

            if (this.exists("debug", BuildConfig)) { this.LOG_LEVEL = parseInt(BuildConfig.debug); }

            if (this.exists("apiUrl", BuildConfig)) { this.apiUrl = BuildConfig.apiUrl; }

            if (this.exists("stub", BuildConfig)) { this.STUB_DATA = BuildConfig.stub; }

            if (this.exists("errorAlerts", BuildConfig)) { this.SHOW_ERROR_ALERTS = BuildConfig.errorAlerts; }

            if (this.exists("codePushEnabled", BuildConfig)) { this.CODEPUSH_ENABLED = BuildConfig.codePushEnabled; }

            if (this.exists("paymentMode", BuildConfig)) { this.PAYMENT_MODE = BuildConfig.paymentMode; }
        }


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
                    if (results[i][1] !== null) {
                        this[this.allAsyncKeys[i]] = results[i][1];
                    }
                    else {
                        this[this.allAsyncKeys[i]] = "";
                    }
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

    userDataMatchesAppConfig(inData) {
        this.log(3, "Config: userDataMatchesAppConfig.");

        this.log(5, "Config: userDataMatchesAppConfig: inData.email:", inData.email, "Config.email:", this.email);
        if (inData.email === this.email) return true;
        else return false;
    }

    async setAppData(inData) {
        this.log(3, "Config: setAppData.");

        try {
            if (!this.exists('user_id', inData)) throw { message: "user_id does not exist in the inData", }
            if (!this.exists('email', inData)) throw { message: "email does not exist in the inData", }
            if (!this.exists('lang', inData)) inData.lang = "";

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
            Analytics.trackEvent("ERROR: setAppData", { "inData": inData, "Error": JSON.stringify(error) });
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

    lang?: string;

    // Gets strings for the language of the given key.
    i18n = (inKey: string, inParams?: string[]) => {
        if (typeof this.lang === "undefined" || this.lang === "" || this.lang === "undefined") this.lang = "ko";  // Set a default language.

        if (this.exists(this.lang, Lang) && this.exists(inKey, Lang[this.lang], false)) {
            let currString = Lang[this.lang][inKey];

            if (typeof inParams !== "undefined" && Array.isArray(inParams)) {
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

    // Formats time in the regional preference.
    i18nTime = (inString: string) => {
        let returnStr = inString;

        if (typeof this.lang === "undefined" || this.lang === "") this.lang = "ko";  // Set a default language.

        if (inString !== null
            && inString !== ""
            && this.exists(this.lang, Lang)
            && this.exists("timeAM", Lang[this.lang])
            && this.exists("timePM", Lang[this.lang])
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
            returnStr = this.i18n("timeFormat", [hours, timeArr[1], marker]);
        }
        else {
            // this.log(5, "Config.i18n: TIME KEY NOT FOUND: this.lang:", this.lang);
        }

        return returnStr;
    }

    // Formats currency in the regional preference.  // Use Lang.currencyFormat(), instead.
    i18nDate = (inMonth, inDay, inYear, useShortMonthName = false) => {
        if (typeof this.lang === "undefined" || this.lang === "") this.lang = "ko";  // Set a default language.

        if (this.exists(this.lang, Lang) && this.exists("dateFormat", Lang[this.lang])) {
            // if (this.lang === "en") {
            // use shortened month names such as "Jan".
            if (this.lang === "en" && useShortMonthName === true) {
                inMonth = this.i18n("shortMonthNames")[inMonth]
            } else {
                inMonth = this.i18n("monthNames")[inMonth];
            }
            // }
        }

        let returnStr = this.i18n("dateFormat", [inMonth, inDay, inYear]);

        return returnStr;
    }

    /**
    * Formats date and time
    * @param dateTimeString DateTime string in ISO 8601 format. ex) "2019-09-19T05:06:51.364Z"
    * @param useShortMonthName If true, use shorted month names such as "Jan", "Aug"
    */
    i18nDateTime = (dateTimeString, useShortMonthName) => {
        const dateObj = new Date(dateTimeString.replace(' ', 'T')) // Make a Date object
        const month = dateObj.getMonth();
        const date = dateObj.getDate();
        const year = dateObj.getFullYear();
        const dateString = this.i18nDate(month, date, year, useShortMonthName);

        const hour = dateObj.getHours();
        const minute = dateObj.getMinutes();
        let timeString = ((hour < 10) ? "0" + hour : hour) + ":" + ((minute < 10) ? "0" + minute : minute);  // Format as two digit hour and minutes.
        timeString = this.i18nTime(timeString)

        return timeString + ", " + dateString
    }

    // Formats time in the regional preference.
    // i18nCurrency = function (inString) {
    //     let returnStr = inString;

    //     if (typeof this.lang === "undefined" || this.lang === "") this.lang = "en";  // Set a default language.

    //     if (this.exists(this.lang, Lang) && this.exists("currencySymbol", Lang[this.lang])) {
    //         returnStr = parseInt(inString).toLocaleString() + Lang[this.lang].currencySymbol;
    //     }
    //     else {
    //         this.log(5, "Config.i18n: CURRENCY KEY NOT FOUND: this.lang:", this.lang);
    //     }

    //     return returnStr;
    // }

    // Converts the strings split by a slash. It is assumed the second part of the slash is English.
    i18nName = (inString) => {
        let returnStr = "";

        if (typeof inString !== 'undefined' && inString !== null) {
            const nameSplit = inString.split("/");
            if (this.lang === "en" && nameSplit.length > 1) returnStr = nameSplit[1].trim();
            else returnStr = nameSplit[0].trim();
        }

        return returnStr;
    }

    // Toggling between languages.
    setLanguage(lang) {
        if (lang === "ko") {

            console.log('coming lan ', lang)
        }
        return this.setToStorage("lang", lang)

        // if (supportedLans.includes(lang) && this.lang !== lang) {
        //     return this.setToStorage("lang", lang)
        // }
        // if (!supportedLans.includes(lang)) {
        //     return Promise.reject(new Error({ code: "InvalidLangauge", message: "This languages does not exist" }))
        // }
        // if (lang === this.lang) {
        //     return Promise.resolve({ code: "AlreadyActive", message: "'This language is already active'" })
        // }
    }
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
    setToStorage = (keyToUpdate, valToUpdate) => {
        this.log(3, "Config: setToStorage: keyToUpdate:", keyToUpdate, "valToUpdate:", valToUpdate, 'AsyncStorage: ', AsyncStorage);

        return new Promise((resolve, reject) => {
            if (typeof keyToUpdate === 'string') {
                AsyncStorage.setItem(keyToUpdate, "" + valToUpdate)
                    .then(() => {
                        this[keyToUpdate] = valToUpdate;
                        this.log(5, "Config: setToStorage: setItem: then: SUCCESS.");
                        resolve();
                    })
                    .catch((error) => {
                        Analytics.trackEvent("ERROR: setToStorage setItem", { "Error": JSON.stringify(error) });
                        this.log(1, "Config: setToStorage: setItem: CATCH: error:", error);
                        reject();
                    });
            }
            else {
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
                            this[keyToUpdate[i]] = valToUpdate[i];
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
    setNonAsyncKeys(inProfile) {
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
    offersUpdatedListeners = [];

    // Convenience function to add to offersUpdatedListeners. The newListeners should be handlers (functions!).
    addOffersUpdatedListener = (newListener) => {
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
    removeOffersUpdatedListener = (newListener) => {
        this.log(3, "Config: removeOffersUpdatedListener: newListener:", newListener, " offersUpdatedListeners.length:", this.offersUpdatedListeners.length);
        // Toggle the existence of a listener within the offersUpdatedListeners array.
        const idxListener = this.offersUpdatedListeners.indexOf(newListener);  // Check to see if the newListener is already in the offersUpdatedListeners list.
        this.log(5, "Config: removeOffersUpdatedListener: idxListener:", idxListener);

        if (idxListener !== -1) { this.offersUpdatedListeners.splice(idxListener, 1); }  // If it doesn't exist, add it.
        this.log(5, "Config: removeOffersUpdatedListener: END: offersUpdatedListeners.length:", this.offersUpdatedListeners.length);
    };

    // Convenience function to notify everyone on the offersUpdatedListeners list.
    notifyOffersUpdatedListeners = () => {
        this.log(3, "Config: notifyOffersUpdatedListeners.");
        for (let i = 0; i < this.offersUpdatedListeners.length; i++) {
            if (typeof this.offersUpdatedListeners[i] === 'function') this.offersUpdatedListeners[i]();
        }
    };


    applyFilters = () => {

        const filtersParsed = JSON.parse(this.filters);
        this.log(5, "Config: applyFilters: filtersParsed: ", filtersParsed);

        let listHasOffers = [];
        let listNoOffers = [];
        for (let i = 0; i < this.allOffers.length; i++) {
            let thisStore = this.allOffers[i];
            let filterOut = false;

            // Check if this offer is one of the enabled types.
            if (!filterOut && !filtersParsed.storesEnabled.includes(thisStore.store_type)) {
                this.log(5, "this: applyFilters: Store NOT enabled:", thisStore.store_name, thisStore.store_type);
                filterOut = true;
            }

            // Only include stores within 5km.
            // if (!filterOut && filtersParsed.filterLocationByMe && thisStore.distance > 20) {
            //     this.log(5, "this: applyFilters: Store NOT by me:", thisStore.store_name, thisStore.distance);
            //     filterOut = true;
            // }

            // Only include stores in the favorites list.
            if (!filterOut && filtersParsed.showFavoritesOnly && !this.allFavorites.includes(thisStore.store_id)) {
                this.log(5, "this: applyFilters: Store NOT a favorite:", thisStore.store_name, thisStore.store_id);
                filterOut = true;
            }

            // Only include stores with the selected neighborhood.
            if (!filterOut && !filtersParsed.filterLocationByMe && filtersParsed.showOnlyHood !== ""
                && thisStore.all_neighborhoods.indexOf(filtersParsed.showOnlyHood) === -1) {
                this.log(5, "this: applyFilters: Store NOT in selected neighborhood:", thisStore.store_name, thisStore.all_neighborhoods);
                filterOut = true;
            }

            if (!filterOut) {
                thisStore.store_name = this.i18nName(thisStore.store_name);  // Translate the store name before pushing, so sort works correctly by name.

                if (thisStore.offer_qty > 0) listHasOffers.push(thisStore);
                else listNoOffers.push(thisStore);
            }
        }

        // listHasOffers.sort(this.storeNameSort);  // Sorting by name.
        listHasOffers.sort(this.storeDistanceSort);  // Sorting by distance.

        // Only include stores that have offers.
        if (filtersParsed.showAvailableOnly) {
            this.allOffers = listHasOffers;
        }
        else {
            // listNoOffers.sort(this.storeNameSort);  // Sorting by name.
            listNoOffers.sort(this.storeDistanceSort);  // Sorting by distance.

            this.allOffers = [...listHasOffers, ...listNoOffers];
        }
    };

    storeNameSort(a, b) {
        if (a.store_name.toLowerCase() < b.store_name.toLowerCase()) { return -1; }
        if (a.store_name.toLowerCase() > b.store_name.toLowerCase()) { return 1; }
        return 0;
    }

    storeDistanceSort(a, b) { return a.distance - b.distance; }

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
    log = function (inLevel, ...inMessage) {
        if (inLevel <= this.LOG_LEVEL) { console.log(...inMessage); }
    };

    // Simple existence checking for a property inside an object, and the property is not null.
    // If the second parameter is left out, Config object is assumed.
    exists(inProp: string, inObj?: object, blankStringFails?: boolean) {
        // this.log(3, "Config: exists: inProp:", inProp, " inObj:", inObj);

        if (arguments.length === 1) inObj = this;  // Default the second parameter, if it is missing.
        if (arguments.length === 2) blankStringFails = true;  // Default the second parameter, if it is missing.

        if (typeof inObj !== 'undefined' && inObj !== null && inObj.hasOwnProperty(inProp) && typeof inObj[inProp] !== 'undefined' && inObj[inProp] !== null) {
            // Special check for strings -- make sure they have a non-blank value!
            if (typeof inObj[inProp] === 'string' && blankStringFails) {
                if (inObj[inProp] !== "") return true;
            }
            else return true;
        }

        // Any other case...
        return false;
    }

    // Just returns a date in the ISO (YYYY-MM-DD) format.
    formatISODate(inDate) {
        if (typeof inDate === "undefined") { inDate = new Date(); }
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
    getDateWithTime(inTimeStr) {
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
    convertUTCDateToLocalDate(UTCTimeStr) {
        // Datetime string from the server is in UTC but the app assumes it's local time
        // So you have to add time zone first and then format it into ISO8601.
        return new Date(UTCTimeStr.trim().replace(' ', 'T') + "Z").toJSON()
    }

    /**
     * @param {string} dateString
     * @description : convert ISO8601 date to SQL format one
     */
    convertISO8601ToSQLDate(dateString) {
        this.log(5, "Config: convertISO8601ToSQLDate: dateString", dateString)
        let dateObj = new Date(dateString);
        return dateObj.toISOString().slice(0, 19).replace('T', ' ').trim()
    }

    // Gets a v4 UUID.
    getUUID(a) {
        return a           // if the placeholder was passed, return
            ? (              // a random number from 0 to 15
                a ^            // unless b is 8,
                Math.random()  // in which case
                * 16           // a random number from
                >> a / 4         // 8 to 11
            ).toString(16) // in hexadecimal
            : (
                [1e7] +        // 10000000 +
                -1e3 +         // -1000 +
                -4e3 +         // -4000 +
                -8e3 +         // -80000000 +
                -1e11          // -100000000000,
            ).replace(     // replacing
                /[018]/g,    // zeroes, ones, and eights with
                this.getUUID            // random hex digits
            );
    }



    // =======================================================================
    // STUB DATA
    // =======================================================================

    // Dummy data for when STUB_DATA === true. This is used to bypass the API calls.
    testData = {
        get_offers: [
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "10:00",
                "pickup_end_time": "11:00",
                "original_price": 20000,
                "sale_price": 2000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "20:30",
                "pickup_end_time": "23:45",
                "original_price": 60000,
                "sale_price": 6000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "10:00",
                "pickup_end_time": "11:00",
                "original_price": 70000,
                "sale_price": 7000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "18:00",
                "pickup_end_time": "23:30",
                "original_price": 80000,
                "sale_price": 8000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "10:00",
                "pickup_end_time": "11:00",
                "original_price": 90000,
                "sale_price": 9000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "10:00",
                "pickup_end_time": "11:00",
                "original_price": 100000,
                "sale_price": 10000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "10:00",
                "pickup_end_time": "11:00",
                "original_price": 110000,
                "sale_price": 11000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            },
            {
                "store_id": 1,
                "store_name": "Lotteria Koyang",
                "image_path": "images\/1\/88cb0bf505d0a32bc87170e1296ebaeb2834ce04.jpg",
                "store_type": "REST",
                "pickup_start_time": "10:00",
                "pickup_end_time": "11:00",
                "original_price": 120000,
                "sale_price": 12000,
                "discount": 90,
                "offer_qty": 12,
                "num_favorites": 6,
                "distance": 3,
                "rating": "1.8000"
            }
        ],
        get_Favorites: [
            {
                product_id: 1,
                product_type: 'P',
                product_name: 'Kimbap',
                original_price: 5000,
                sale_price: 2500,
                discount: 50,
                unit: "1 roll",
                pickup_start_time: "18:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 2,
                product_type: 'S',
                product_name: 'Sandwhich',
                original_price: 10000,
                sale_price: 6000,
                discount: 40,
                unit: "1",
                pickup_start_time: "17:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 3,
                product_type: 'P',
                product_name: 'Sausage',
                original_price: 10000,
                sale_price: 4000,
                discount: 60,
                unit: "1 link",
                pickup_start_time: "18:00",
                pickup_end_time: "21:00",
                image_path: ""
            },
            {
                product_id: 4,
                product_type: 'S',
                product_name: 'Hot Dog',
                original_price: 5000,
                sale_price: 3000,
                discount: parseInt((3000 / 5000) * 100),
                unit: "1",
                pickup_start_time: "19:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 5,
                product_type: 'P',
                product_name: 'Chocolate',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1 kg",
                pickup_start_time: "20:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 6,
                product_type: 'P',
                product_name: 'Mandu',
                original_price: 4000,
                sale_price: 2000,
                discount: 50,
                unit: "5 mandus",
                pickup_start_time: "16:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 7,
                product_type: 'S',
                product_name: 'Hamburger',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1",
                pickup_start_time: "19:30",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 8,
                product_type: 'P',
                product_name: 'Pizza',
                original_price: 8000,
                sale_price: 4000,
                discount: 50,
                unit: "2 slices",
                pickup_start_time: "18:45",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 1,
                product_type: 'P',
                product_name: 'Bibimbop',
                original_price: 5000,
                sale_price: 2500,
                discount: 50,
                unit: "1 roll",
                pickup_start_time: "18:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 2,
                product_type: 'S',
                product_name: 'Taco',
                original_price: 10000,
                sale_price: 6000,
                discount: 40,
                unit: "1",
                pickup_start_time: "17:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 3,
                product_type: 'P',
                product_name: 'Dukbokki',
                original_price: 10000,
                sale_price: 4000,
                discount: 60,
                unit: "1 link",
                pickup_start_time: "18:00",
                pickup_end_time: "21:00",
                image_path: ""
            },
            {
                product_id: 4,
                product_type: 'S',
                product_name: 'Hododuk',
                original_price: 5000,
                sale_price: 3000,
                discount: parseInt((3000 / 5000) * 100),
                unit: "1",
                pickup_start_time: "19:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 5,
                product_type: 'P',
                product_name: 'Jokbal',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1 kg",
                pickup_start_time: "20:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 6,
                product_type: 'P',
                product_name: 'Donkasu',
                original_price: 4000,
                sale_price: 2000,
                discount: 50,
                unit: "5 mandus",
                pickup_start_time: "16:00",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 7,
                product_type: 'S',
                product_name: 'Dupbap',
                original_price: 15000,
                sale_price: 6000,
                discount: parseInt((6000 / 15000) * 100),
                unit: "1",
                pickup_start_time: "19:30",
                pickup_end_time: "22:00",
                image_path: ""
            },
            {
                product_id: 8,
                product_type: 'P',
                product_name: '닭갈비',
                original_price: 8000,
                sale_price: 4000,
                discount: 50,
                unit: "2 slices",
                pickup_start_time: "18:45",
                pickup_end_time: "22:00",
                image_path: ""
            },
        ],
        getProfile:
        {
            name: 'Smiling Kiss',
            email: 'smilingkis@gmail.com',
            phone: '+821032137219',
            image_path: '',
        },
        getOrderHistory: [{
            "supply_name": "Stronghold",
            "supply_product_id": 623,
            "supply_order_id": 7320,
            "quantity": 838,
            "created_time": "2018-01-24 11:26:47"
        }, {
            "supply_name": "Veribet",
            "supply_product_id": 695,
            "supply_order_id": 7926,
            "quantity": 813,
            "created_time": "2018-03-04 10:52:11"
        }, {
            "supply_name": "Domainer",
            "supply_product_id": 905,
            "supply_order_id": 8668,
            "quantity": 4,
            "created_time": "2017-12-30 06:27:41"
        }, {
            "supply_name": "Holdlamis",
            "supply_product_id": 561,
            "supply_order_id": 6335,
            "quantity": 469,
            "created_time": "2018-04-09 20:20:44"
        }, {
            "supply_name": "Domainer",
            "supply_product_id": 739,
            "supply_order_id": 9654,
            "quantity": 345,
            "created_time": "2018-11-07 06:41:46"
        }, {
            "supply_name": "Aerified",
            "supply_product_id": 151,
            "supply_order_id": 1637,
            "quantity": 151,
            "created_time": "2018-07-04 01:04:14"
        }, {
            "supply_name": "Namfix",
            "supply_product_id": 764,
            "supply_order_id": 3993,
            "quantity": 283,
            "created_time": "2018-04-25 06:36:56"
        }, {
            "supply_name": "Vagram",
            "supply_product_id": 64,
            "supply_order_id": 2148,
            "quantity": 492,
            "created_time": "2018-10-07 16:54:19"
        }, {
            "supply_name": "Toughjoyfax",
            "supply_product_id": 271,
            "supply_order_id": 8066,
            "quantity": 738,
            "created_time": "2018-03-03 04:31:35"
        }, {
            "supply_name": "Sonair",
            "supply_product_id": 333,
            "supply_order_id": 6228,
            "quantity": 233,
            "created_time": "2018-02-17 16:59:07"
        }, {
            "supply_name": "Treeflex",
            "supply_product_id": 203,
            "supply_order_id": 4500,
            "quantity": 229,
            "created_time": "2018-06-03 05:18:28"
        }, {
            "supply_name": "Rank",
            "supply_product_id": 721,
            "supply_order_id": 4440,
            "quantity": 928,
            "created_time": "2018-04-26 14:03:18"
        }, {
            "supply_name": "Bitchip",
            "supply_product_id": 446,
            "supply_order_id": 3307,
            "quantity": 771,
            "created_time": "2018-04-03 04:23:34"
        }, {
            "supply_name": "Toughjoyfax",
            "supply_product_id": 376,
            "supply_order_id": 1931,
            "quantity": 204,
            "created_time": "2018-01-08 21:51:59"
        }, {
            "supply_name": "Keylex",
            "supply_product_id": 270,
            "supply_order_id": 122,
            "quantity": 889,
            "created_time": "2018-10-31 16:54:09"
        }, {
            "supply_name": "Zoolab",
            "supply_product_id": 795,
            "supply_order_id": 1748,
            "quantity": 11,
            "created_time": "2018-10-09 08:05:25"
        }, {
            "supply_name": "Voyatouch",
            "supply_product_id": 557,
            "supply_order_id": 8224,
            "quantity": 964,
            "created_time": "2018-02-25 22:15:58"
        }, {
            "supply_name": "Namfix",
            "supply_product_id": 496,
            "supply_order_id": 4829,
            "quantity": 50,
            "created_time": "2018-08-25 21:51:34"
        }, {
            "supply_name": "Job",
            "supply_product_id": 27,
            "supply_order_id": 3332,
            "quantity": 534,
            "created_time": "2018-09-05 13:48:37"
        }, {
            "supply_name": "Biodex",
            "supply_product_id": 638,
            "supply_order_id": 1049,
            "quantity": 535,
            "created_time": "2018-08-29 15:42:49"
        }],
        login: {
            session_id: "1CBE5099-96CB-4833-9A80-0A5828F0FEFA"
        },
        getNeighborhoods: [
            { "name_en": "Itaewon", "name_ko": "..." }
            , { "name_en": "Sinsa", "name_ko": "..." }
        ],
        getStoreoffers: {
            offers: [],
            store: [],
        }
    };
};

export default new Config();