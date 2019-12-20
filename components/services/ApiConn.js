import {
    Alert,
} from 'react-native';

import Config from '../common/Config';
import GeoDistance from './GeoDistance';
import Notifications from './Notifications';

class ApiConn {

    // Parameters are address (url endpoint without host), type ('GET' or 'POST'), and body (object) when type is 'POST'.
    // Returns a Promise from the JS fetch.
    fetchJson = function (address, type, bodyObj) {
        Config.log(3, "ApiConn: fetchJson: address:", Config.apiUrl + address, "bodyObj:", bodyObj);

        return new Promise((resolve, reject) => {
            fetch(
                Config.apiUrl + address,
                {
                    method: type,
                    headers: {
                        'Accept': 'application/json',
                        'Content-type': 'application/json',
                    },
                    body: JSON.stringify(bodyObj)
                }
            )
                .then((response) => {
                    Config.log(5, "ApiConn: fetchJson: fetch: address:", address, "response:", response);
                    if (response.status === 200) {
                        response.text()
                            .then((bodyText) => {
                                // Config.log(5, "ApiConn: fetchJson: fetch: address:", address, "response: bodyText:", bodyText);
                                if (bodyText !== null && bodyText !== "") {
                                    try {
                                        let bodyObj = JSON.parse(bodyText);
                                        if (bodyObj.status === "OK") { resolve(bodyObj.result); }
                                        // else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                                        else reject(bodyText);
                                    }
                                    catch (err) {
                                        Config.log(1, "ApiConn: fetchJson: fetch: JSON ERROR: address:", address, "bodyText:", bodyText, "err:", err);
                                        reject("Data Error: Bad format.");
                                    }
                                }
                                else reject("Data Error: Server has problems. No body!");
                            });
                    }
                    else {
                        Config.log(1, "ApiConn: fetchJson: fetch: BAD RESPONSE: address:", address, "response:", response);
                        reject("Server Error: Bad response.");
                    }
                })
                .catch((err) => {
                    Config.log(1, "ApiConn: fetchJson: fetch: CATCH: address:", address, "err:", err);
                    reject("Server Error: Unable to complete request.");
                })
        });
    };

    getStores = function () {
        Config.log(3, "ApiConn: getStores.");

        let filterObj = {};
        if (Config.fliters !== "") {
            try {
                filterObj = JSON.parse(Config.filters);  // Converted back into an object for proper JSON format, without extra /'s
            }
            catch (err) {
                Config.log(1, "ApiConn: getStores: JSON.parse: CATCH: Config.filters:", Config.filters, "err:", err);
            }
        }

        const jsonObj = {
            route: 'get_stores',
            session_id: Config.sessionToken,
            params: {
                filter: filterObj,
                search_entry: Config.filterSearch,
            }
        }

        if (Config.STUB_DATA) {
            Config.log(5, "ApiConn: getStores: STUB_DATA!");
            this._newOffersReceived(Config.testData.get_offers);
        }
        else {
            this.fetchJson('damogo_cust/store', 'POST', jsonObj)
                .then((result) => {
                    // Config.log(5, "ApiConn: getStores: result:", result);
                    // if (result.length > 0) this._newOffersReceived(result);
                    // else Config.log(5, "ApiConn: getListOfOffers: No new results to add.");
                    this._newOffersReceived(result);  // Notify, regardlesss if empty, since some are waiting. (Spinners)
                })
                .catch((error) => {
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));

                    this._newOffersReceived();  // Even if no offers, need to let listeners know.
                });
        }
    }

    _newOffersReceived = function (inOffers) {
        // Config.log(3, "ApiConn: _newOffersReceived: inOffers:", inOffers);

        if (typeof inOffers === 'undefined' || inOffers === null) inOffers = [];  // Check that inOffers has a value.

        // Determine distances for all items.
        for (let i = 0; i < inOffers.length; i++) {
            // Config.log(5, "Config.lat:", Config.lat, "Config.lon:", Config.lon, "inOffers[i].lat:", inOffers[i].lat, "inOffers[i].lon:", inOffers[i].lon);
            if (inOffers[i].lat !== null && !isNaN(inOffers[i].lat) && inOffers[i].lat !== 0 && inOffers[i].lon !== null && !isNaN(inOffers[i].lon) && inOffers[i].lon !== 0) {
                inOffers[i].distance = GeoDistance.distance(parseFloat(Config.lat), parseFloat(Config.lon), parseFloat(inOffers[i].lat), parseFloat(inOffers[i].lon)).toFixed(1);
                // inOffers[i].distance = GeoDistance.distance(34.117937, -117.634559, 34.097291, -117.664539).toFixed(1);
                // inOffers[i].distance = GeoDistance.distance(34.11779062, -117.63505213, 37.71028400, 126.90503400).toFixed(1);
            }
            else inOffers[i].distance = 0;
        }

        Config.allOffers = inOffers;
        Config.log(5, "ApiConn: _newOffersReceived: Config.allOffers:", Config.allOffers);

        Config.applyFilters(); // Filter/Sort the lift before notifying everyone!
        Config.notifyOffersUpdatedListeners();  // Let everyone know there's new data!
    }

    addRating = function (inStoreId, inOrderId, inScore) {
        Config.log(3, "ApiConn: addRating: inStoreId:", inStoreId, "inOrderId:", inOrderId, "inScore:", inScore);

        const jsonObj = {
            route: 'add_rating',
            session_id: Config.sessionToken,
            params: {
                store_id: inStoreId,
                order_id: inOrderId,
                rating_score: inScore,
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/store', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: addRating: result:", result);

                    resolve();
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    getAllFavorites = function () {
        Config.log(3, "ApiConn: getAllFavorites.");

        const jsonObj = {
            route: 'get_favorites',
            session_id: Config.sessionToken,
            params: {}
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/favorite', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getAllFavorites: result:", result);

                    resolve(result);
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    checkLatestNews = function (latestNews) {
        Config.log(3, "ApiConn: checkLatestNews.");

        const jsonObj = {
            route: 'check_latest_news',
            session_id: Config.sessionToken,
            params: {
                news_id: latestNews // news_1, news_2
            }
        }
        return Promise.resolve(true);

        // return new Promise((resolve, reject) => {
        //     this.fetchJson('damogo_cust/news', 'POST', jsonObj)
        //         .then((result) => {
        //             Config.log(5, "ApiConn: loadNews: result:", result);
        //             resolve(result);
        //         })
        //         .catch((error) => {
        //             if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
        //             else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
        //             reject(error);
        //         });
        // });
    }

    loadNews = function () {
        Config.log(3, "ApiConn: loadNews.");

        const jsonObj = {
            route: 'get_news',
            session_id: Config.sessionToken,
            params: {}
        }
        Config.setToStorage(
            "news",
            JSON.stringify({
                article_key: "news_1",
                article_title: "TEST NEWS",
                article_body: "dsaknbdjsa dnsajbdnjska djnsabhdj sanbdbhsajd sjanbdhjsa das gvbdsan djsabvd",
                article_seen: "no"
            })
        );
        return Promise.resolve();
        // return new Promise((resolve, reject) => {
        //     this.fetchJson('damogo_cust/news', 'POST', jsonObj)
        //         .then((result) => {
        //             Config.log(5, "ApiConn: loadNews: result:", result);
        //             Config.latestNews = JSON.parse(result);

        //             resolve();
        //         })
        //         .catch((error) => {
        //             if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
        //             else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
        //             reject(error);
        //         });
        // });
    }

    loadFavorites = function () {
        Config.log(3, "ApiConn: loadFavorites.");

        const jsonObj = {
            route: 'get_favorites_ids',
            session_id: Config.sessionToken,
            params: {}
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/favorite', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: loadFavorites: result:", result);

                    let newFaves = [];
                    for (let i = 0; i < result.length; i++) {
                        newFaves.push(result[i]['store_id']);

                        Notifications.subscribeToFavorites(result[i]['store_id']);
                    }
                    Config.allFavorites = newFaves;

                    Config.notifyFavoritesListeners();

                    resolve();
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    removeFavorite = function (inStoreId) {
        Config.log(3, "ApiConn: removeFavorite: inStoreId:", inStoreId);

        // For sake of responsiveness, we going to update the UI before updating the API.
        const favPos = Config.allFavorites.indexOf(inStoreId);
        Config.allFavorites.splice(favPos, 1);

        Notifications.unsubscribeFromFavorites(inStoreId);  // Stop getting store messages.

        Config.notifyFavoritesListeners();  // Let app UI know of the update.

        // Update database.
        const jsonObj = {
            route: 'remove_favorite',
            session_id: Config.sessionToken,
            params: {
                store_id: inStoreId,
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/favorite', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: removeFavorite: result:", result);

                    resolve();
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    addFavorite = function (inStoreId) {
        Config.log(3, "ApiConn: addFavorite: inStoreId:", inStoreId);

        // For sake of responsiveness, we going to update the UI before updating the API.
        Config.allFavorites.push(inStoreId);  // Add the favorite into Config.allFavorites.

        Notifications.subscribeToFavorites(inStoreId);  // Start receiving store messages.

        Config.notifyFavoritesListeners();  // Let app UI know of the update.

        // Update database.
        const jsonObj = {
            route: 'add_favorite',
            session_id: Config.sessionToken,
            params: {
                store_id: inStoreId,
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/favorite', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: addFavorite: result:", result);

                    resolve();
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    getAllReceipts = function () {
        Config.log(3, "ApiConn: getAllReceipts.");

        const jsonObj = {
            route: 'get_all_orders',
            session_id: Config.sessionToken,
            params: {}
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/order', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getAllReceipts: result:", result);
                    resolve(result);
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    createOrder = function (inStoreId, inProductId, inQty, inTotalPrice, inDistance, callID, inSellByDate) {
        Config.log(3, "ApiConn: createOrder: inProductId:", inProductId, "inQty:", inQty, "inSellByDate", inSellByDate);

        const jsonObj = {
            route: 'create_order',
            session_id: Config.sessionToken,
            params: {
                store_id: inStoreId,
                product_id: inProductId,
                offer_qty: inQty,
                lat: Config.lat,
                lon: Config.lon,
                distance: inDistance,
                total_price: inTotalPrice,
                sell_by_date: inSellByDate
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/order', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: createOrder: result:", result);
                    resolve(result);
                })
                .catch((error) => {
                    // Let the caller figure out the errors on this one. There are a couple cases where it will not succeed, but
                    // it should not be an outright error. For example, if the user tried to buy more than was available.
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    // else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    createPayment = function (inReceiptCode, inType, inAmt, inTransID, inTransDate, inAuthCode, inResultCode, inResponse) {
        Config.log(3, "ApiConn: createPayment: inReceiptCode:", inReceiptCode);

        const jsonObj = {
            route: 'create_payment',
            session_id: Config.sessionToken,
            params: {
                receipt_code: inReceiptCode,
                type: inType,
                ext_amt: inAmt,
                ext_trans_id: inTransID,
                ext_trans_date: inTransDate,
                ext_auth_code: inAuthCode,
                ext_result_code: inResultCode,
                ext_response: inResponse
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/order', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: createPayment: result:", result);
                    resolve(result);
                })
                .catch((error) => {
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    // else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    checkFullPayment = function (inReceiptCode) {
        Config.log(3, "ApiConn: checkFullPayment: inReceiptCode:", inReceiptCode);

        const jsonObj = {
            route: 'check_order_paid',
            session_id: Config.sessionToken,
            params: {
                receipt_code: inReceiptCode,
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/order', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: checkFullPayment: result:", result);
                    resolve(result);
                })
                .catch((error) => {
                    // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    // else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    orderCancel = function (inReceiptCode) {
        Config.log(3, "ApiConn: orderCancel: inReceiptCode:", inReceiptCode);

        const jsonObj = {
            route: 'order_cancel',
            session_id: Config.sessionToken,
            params: {
                receipt_code: inReceiptCode,
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/order', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: orderCancel: result:", result);
                    resolve(result);
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    getOfferDetails = function (inStoreId, inProductId, inOrderId, inSellByDate) {
        Config.log(3, "ApiConn: getOfferDetails: inStoreId:", inStoreId, "inProductId", inProductId, "inOrderId", inOrderId, "inSellByDate", inSellByDate);

        const jsonObj = {
            route: 'get_store_offer_by_id',
            session_id: Config.sessionToken,
            params: {
                store_id: inStoreId,
                product_id: inProductId,
                order_id: inOrderId,
                sell_by_date: inSellByDate
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/store', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getOfferDetails: result:", result);

                    // Config.log(5, "Config.lat:", Config.lat, "Config.lon:", Config.lon, "inOffers[i].lat:", inOffers[i].lat, "inOffers[i].lon:", inOffers[i].lon);
                    if (result.lat !== null && !isNaN(result.lat) && result.lat !== 0 && result.lon !== null && !isNaN(result.lon) && result.lon !== 0) {
                        result.distance = GeoDistance.distance(parseFloat(Config.lat), parseFloat(Config.lon), parseFloat(result.lat), parseFloat(result.lon)).toFixed(1);
                        // result.distance = GeoDistance.distance(34.117937, -117.634559, 34.097291, -117.664539).toFixed(1);
                        // result.distance = GeoDistance.distance(34.11779062, -117.63505213, 37.71028400, 126.90503400).toFixed(1);
                    }
                    else result.distance = 0;

                    resolve(result);
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    getOrderDetailsByReceiptCode = function (inReceiptCode) {
        Config.log(3, "ApiConn: getOrderDetailsByReceiptCode: inReceiptCode:", inReceiptCode);

        const jsonObj = {
            route: 'get_store_order_by_receipt_code',
            session_id: Config.sessionToken,
            params: {
                receipt_code: inReceiptCode,
            }
        }

        return new Promise((resolve, reject) => {
            this.fetchJson('damogo_cust/store', 'POST', jsonObj)
                .then((result) => {
                    Config.log(5, "ApiConn: getOrderDetailsByReceiptCode: result:", result);

                    // Config.log(5, "Config.lat:", Config.lat, "Config.lon:", Config.lon, "inOffers[i].lat:", inOffers[i].lat, "inOffers[i].lon:", inOffers[i].lon);
                    if (result.lat !== null && !isNaN(result.lat) && result.lat !== 0 && result.lon !== null && !isNaN(result.lon) && result.lon !== 0) {
                        result.distance = GeoDistance.distance(parseFloat(Config.lat), parseFloat(Config.lon), parseFloat(result.lat), parseFloat(result.lon)).toFixed(1);
                        // result.distance = GeoDistance.distance(34.117937, -117.634559, 34.097291, -117.664539).toFixed(1);
                        // result.distance = GeoDistance.distance(34.11779062, -117.63505213, 37.71028400, 126.90503400).toFixed(1);
                    }
                    else result.distance = 0;

                    resolve(result);
                })
                .catch((error) => {
                    if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                    else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                    reject(error);
                });
        });
    }

    getStoreOffers = function (inStoreId) {
        Config.log(3, "ApiConn: getStoreoffers.");

        const jsonObj = {
            route: 'get_store_info',
            // session_id: Config.sessionToken,
            params: {
                store_id: inStoreId,
                lat: Config.lat,
                long: Config.long,
            }
        }

        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.getStoreoffers); });
        else {
            return new Promise((resolve, reject) => {
                this.fetchJson('damogo_cust/store', 'POST', jsonObj)
                    .then((result) => {
                        Config.log(5, "ApiConn: getStoreoffers: result:", result);

                        if (Config.exists("store", result)) {
                            if (result.store.lat !== null && !isNaN(result.store.lat) && result.store.lat !== 0 && result.store.lon !== null && !isNaN(result.store.lon) && result.store.lon !== 0) {
                                result.store.distance = GeoDistance.distance(parseFloat(Config.lat), parseFloat(Config.lon), parseFloat(result.store.lat), parseFloat(result.store.lon)).toFixed(1);
                                // result.store.distance = GeoDistance.distance(34.117937, -117.634559, 34.097291, -117.664539).toFixed(1);
                                // result.store.distance = GeoDistance.distance(34.11779062, -117.63505213, 37.71028400, 126.90503400).toFixed(1);
                            }
                            else result.store.distance = 0;
                        }

                        resolve(result);
                    })
                    .catch((error) => {
                        if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                        else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                        reject(error);
                    });
            });
        }
    }

    getNeighborhoods = function (inDate) {
        Config.log(3, "ApiConn: getNeighborhoods.");

        const jsonObj = {
            route: 'get_neighborhoods',
            // session_id: Config.sessionToken,
            params: {}
        }

        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.getNeighborhoods); });
        else {
            return new Promise((resolve, reject) => {
                this.fetchJson('damogo_cust/store', 'POST', jsonObj)
                    .then((result) => {
                        Config.log(5, "ApiConn: getNeighborhoods: result:", result);
                        resolve(result);
                    })
                    .catch((error) => {
                        if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                        else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                        reject(error);
                    });
            });
        }
    }

    // To get the store profile data. Only requires the sessionToken.
    checkinAndGetProfile = async function () {
        Config.log(3, "ApiConn: checkinAndGetProfile.");

        try {
            if (!Config.exists('deviceToken', Config)) await Notifications.getDeviceToken();
        }
        catch (error) {
            Config.log(1, "ApiConn: checkinAndGetProfile: getDeviceToken: ERROR:", error);
        }

        const jsonObj = {
            route: 'check_in_and_get_profile',
            session_id: Config.sessionToken,
            device_id: Config.deviceToken,
            params: {}
        }

        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.getProfile); });
        else {
            return new Promise((resolve, reject) => {
                this.fetchJson('damogo_cust/profile', 'POST', jsonObj)
                    .then((result) => {
                        Config.log(5, "ApiConn: checkinAndGetProfile: result:", result);
                        resolve(result);
                    })
                    .catch((error) => {
                        if (error.indexOf("ERR_06") === -1) {
                            if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                            else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                        }
                        reject(error);
                    });
            });
        }
    };

    updateProfile = function (inObj) {
        Config.log(3, "ApiConn: updateProfile.");

        const jsonObj = {
            route: 'update_profile',
            session_id: Config.sessionToken,
            params: {
                // email: Config.exists('email', inObj) ? inObj.email : '',
                new_name: Config.exists('name', inObj) ? inObj.name : '',
                phone: Config.exists('phone', inObj) ? inObj.phone : '',
                image_path: Config.exists('image_path', inObj) ? inObj.image_path : '',
            }
        }

        if (Config.STUB_DATA) {
            // Config.testData.get_storeProfile = jsonObj.params;
            return new Promise((resolve, reject) => { resolve(); });
        }
        else {
            return new Promise((resolve, reject) => {
                this.fetchJson('damogo_cust/profile', 'POST', jsonObj)
                    .then((result) => {
                        Config.log(5, "ApiConn: updateProfile: result:", result);
                        resolve();
                    })
                    .catch((error) => {
                        // Sometimes there are no rows to update, because the data did not change.
                        // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                        // else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
                        reject(error);
                    });
            });
        }
    };

    // Use to do the login. Only requires an id_token.
    // flag is for phone login to differentiate between email and phone login for backend
    loginRequest = async function (id_token, flag = '') {
        Config.log(3, "ApiConn: loginRequest: id_token:", id_token);

        try {
            await Notifications.getDeviceToken();
        }
        catch (error) {
            Config.log(1, "ApiConn: loginRequest: getDeviceToken: ERRROR:", error);
        }

        const jsonObj = {
            id_token: id_token,
            device_id: Config.deviceToken,
            lang: Config.lang,
            phoneLogin: flag
        }

        if (Config.STUB_DATA)
            // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
            return new Promise((resolve, reject) => { resolve(Config.testData.login); });
        else
            return this.fetchJson('damogo_cust/loginCust', 'POST', jsonObj);
    }

    loginCheck = async function (id_token, phoneNum) {
        Config.log(3, "ApiConn: loginCheck: id_token:", id_token);

        // try {
        //     await Notifications.getDeviceToken();
        // }
        // catch (error) {
        //     Config.log(1, "ApiConn: loginCheck: getDeviceToken: ERRROR:", error);
        // }

        const jsonObj = {
            id_token: id_token,
            phone: phoneNum,
            // device_id: Config.deviceToken,
            // lang: Config.lang,
        }

        if (Config.STUB_DATA)
            // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
            return new Promise((resolve, reject) => { resolve(Config.testData.login); });
        else
            return this.fetchJson('damogo_cust/loginCheck', 'POST', jsonObj);
    }

    signUp = async function (fullName, phoneNum, email, idToken) {
        Config.log(3, "ApiConn: signUp: fullName:", fullName, "email:", email);

        // try {
        //     await Notifications.getDeviceToken();
        // }
        // catch (error) {
        //     Config.log(1, "ApiConn: signUp: getDeviceToken: ERROR:", error);
        // }

        const jsonObj = {
            id_token: idToken,
            // device_id: Config.deviceToken,
            full_name: fullName,
            phone: phoneNum,
            email,
        }

        if (Config.STUB_DATA)
            // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
            return new Promise((resolve, reject) => { resolve(Config.testData.login); });
        else
            return this.fetchJson('damogo_cust/signupCust', 'POST', jsonObj);
    }

    // Use to do the login. Only requires an id_token.
    logout = function () {
        Config.log(3, "ApiConn: logout: Config.sessionToken:", Config.sessionToken);

        if (Config.exists("sessionToken")) {  // Assuming there is a session to logout of...
            const jsonObj = {
                id_token: Config.sessionToken,
            }

            if (Config.STUB_DATA)
                // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
                return new Promise((resolve, reject) => { resolve(); });
            else
                return this.fetchJson('damogo_cust/logoutCust', 'POST', jsonObj);
        }
    }

    // Change Notification Permissions
    changeNotification = function (notification_enable) {
        Config.log(3, "ApiConn: changeNotification: notification_enable:", notification_enable);

        if (Config.exists("sessionToken")) {  // Assuming there is a session...
            const jsonObj = {
                route: "change_notification",
                id_token: Config.sessionToken,
                params: {
                    // user_id: Config.user_id,
                    notification_enable
                }
            }

            if (Config.STUB_DATA)
                // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
                return new Promise((resolve, reject) => { resolve(); });
            else
                return this.fetchJson('damogo_cust/profile', 'POST', jsonObj);
        }
    }

    // Change language
    changeLanguage = function () {
        Config.log(3, "ApiConn: changeLanguage: Config.lang:", Config.lang);

        if (Config.exists("sessionToken")) {  // Assuming there is a session...
            const jsonObj = {
                route: "change_language",
                id_token: Config.sessionToken,
                lang: Config.lang,
                params: {},
            }

            if (Config.STUB_DATA)
                // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
                return new Promise((resolve, reject) => { resolve(); });
            else
                return this.fetchJson('damogo_cust/profile', 'POST', jsonObj);
        }
    }

    // To send images to the server. Uses it's own fetch call, since it's not using JSON for server-bound transfer.
    sendPic = function (inPic) {
        Config.log(3, "ApiConn: sendPic: inPicUri:", inPic);

        const formData = new FormData();
        formData.append('route', 'upload_pic');
        formData.append('session_id', Config.sessionToken);
        formData.append('params', {
            uri: inPic.uri,
            type: 'image/jpeg', // or photo.type
            name: inPic.fileName,
        });

        const address = 'damogo_cust/pic';

        return new Promise((resolve, reject) => {
            fetch(
                Config.apiUrl + address,
                {
                    method: 'POST',
                    body: formData
                }
            )
                .then((response) => {
                    Config.log(5, "ApiConn: sendPic: fetch: address:", address, "response:", response);
                    if (response.status === 200) {
                        response.text()
                            .then((bodyText) => {
                                Config.log(5, "ApiConn: sendPic: fetch: address:", address, "response: bodyText:", bodyText);
                                if (bodyText !== null && bodyText !== "") {
                                    try {
                                        let bodyObj = JSON.parse(bodyText);
                                        if (bodyObj.status === "OK") { resolve(bodyObj.result); }
                                        // else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                                        else reject(bodyText);
                                    }
                                    catch (err) {
                                        Config.log(1, "ApiConn: sendPic: fetch: JSON ERROR: address:", address, "bodyText:", bodyText, "err:", err);
                                        reject("Data Error: Bad format.");
                                    }
                                }
                                else reject("Data Error: Server has problems. No body!");
                            });
                    }
                    else {
                        Config.log(1, "ApiConn: sendPic: fetch: BAD RESPONSE: address:", address, "response:", response);
                        reject("Server Error: Bad response.");
                    }
                })
                .catch((err) => {
                    Config.log(1, "ApiConn: sendPic: fetch: CATCH: address:", address, "err:", err);
                    reject("Server Error: Unable to complete request.");
                });
        });
    }

    // changeNotification = function (inNotify) {
    //     Config.log(3, "ApiConn: changeNotification: inNotify:", inNotify);

    //     const jsonObj = {
    //         route: 'change_notification',
    //         session_id: Config.sessionToken,
    //         params: {
    //             notification_enable: inNotify,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/profile', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: changeNotification: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert(Config.i18n("alertServerErrorTitle"), Config.i18n("alertServerErrorText"));
    //                 reject(error);
    //             });
    //     });
    // }
}

export default new ApiConn();