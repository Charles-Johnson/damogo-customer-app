import Config from '../common/Config';

import {
    Alert,
} from 'react-native';

class ApiConn {

    // Parameters are address (url endpoint without host), type ('GET' or 'POST'), and body (object) when type is 'POST'.
    // Returns a Promise from the JS fetch.
    fetchJson = function (address, type, bodyObj) {
        Config.log(3, "ApiConn: fetchJson: address:", address, "bodyObj:", bodyObj);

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
                                Config.log(5, "ApiConn: fetchJson: fetch: address:", address, "response: bodyText:", bodyText);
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

    // Used on the HomeCustUploads component to get a list of offers.
    // The filters params is an array containing any/all of the following:
    // S: Sold items
    // U: Unsold items
    // P: Picked-up items
    // getListOfOffers = function (inDate, inFilters) {
    //     Config.log(3, "ApiConn: getListOfOffers: inDate:", inDate, "inFilters:", inFilters, "Config.sessionToken:", Config.sessionToken);
    //     const jsonObj = {
    //         route: 'get_offers',
    //         session_id: Config.sessionToken,
    //         params: {
    //             offer_date: inDate.getFullYear() + "-" + (inDate.getMonth() + 1) + "-" + inDate.getDate(),
    //             filter: inFilters,
    //         }
    //     }

    //     if (Config.STUB_DATA) {
    //         Config.log(5, "ApiConn: getListOfOffers: STUB_DATA!");
    //         this._newOffersReceived(Config.testData.get_offers);
    //     }
    //     else {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: getListOfOffers: result:", result);
    //                 // if (result.length > 0) this._newOffersReceived(result);
    //                 // else Config.log(5, "ApiConn: getListOfOffers: No new results to add.");
    //                 this._newOffersReceived(result);  // Notify, regardlesss if empty, since some are waiting. (Spinners)
    //             })
    //             .catch((error) => {
    //                 // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");

    //                 this._newOffersReceived();
    //             });
    //     }
    // }

    // _newOffersReceived = function (inUploads) {
    //     Config.log(3, "ApiConn: _newOffersReceived: inUploads:", inUploads);

    //     if (typeof inUploads === 'undefined' || inUploads === null) inUploads = [];  // Check that inUploads has a value.

    //     // First, empty out the existing lists.
    //     Config.allSold = [];
    //     Config.allUnsold = [];
    //     Config.allPickedup = [];

    //     // Then, fill in the various lists.
    //     for (let i = 0; i < inUploads.length; i++) {
    //         if (inUploads[i].offer_state === 'S') Config.allSold.push(inUploads[i]);
    //         else if (inUploads[i].offer_state === 'U') Config.allUnsold.push(inUploads[i]);
    //         else if (inUploads[i].offer_state === 'P') Config.allPickedup.push(inUploads[i]);
    //         else Config.log(1, "ApiConn: _newOffersReceived: UNKNOWN RESULT ITEM:", inUploads[i]);
    //     }

    //     Config.notifyOffersUpdatedListeners();  // Let everyone know there's new data!
    // }


    // Used on the AllTemplates component to get a list of templates.
    // getListOfTemplates = function (limit, offset) {
    //     Config.log(3, "ApiConn: getListOfTemplates: limit:", limit, "offset:", offset);
    // getListOfTemplates = function () {
    //     const jsonObj = {
    //         route: 'get_templates',
    //         session_id: Config.sessionToken,
    //         params: {
    //             // limit: limit,
    //             // offset: offset,
    //         }
    //     }

    //     if (Config.STUB_DATA) {
    //         Config.log(5, "ApiConn: getListOfTemplates: STUB_DATA!");

    //         // this._newTemplatesReceived(Config.testData.get_templates, true);

    //         // Lazy-loading!
    //         // let returnArr = [];
    //         // for (var i = 0; i < limit && Config.testData.get_templates.length > (offset + i); i++) {  // Used var i to use after the loop.
    //         //     returnArr.push(Config.testData.get_templates[offset + i]);
    //         // }

    //         // this._newTemplatesReceived(returnArr, (offset === 0));

    //         this._newTemplatesReceived(Config.testData.get_templates);
    //     }
    //     else {
    //         this.fetchJson('damogo_cust/template', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: getListOfTemplates: result:", result);
    //                 // if (result.length > 0) this._newTemplatesReceived(result, (offset === 0));
    //                 // else Config.log(5, "ApiConn: getListOfTemplates: No new results to add.");
    //                 this._newTemplatesReceived(result);  // Notify, regardlesss if empty, since some are waiting. (Spinners)
    //             })
    //             .catch((error) => {
    //                 // if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");

    //                 // this._newTemplatesReceived(null, false);
    //                 this._newTemplatesReceived(null);
    //             });
    //     }
    // };

    // _newTemplatesReceived = function (inTemplates, listShouldReset) {
    // _newTemplatesReceived = function (inTemplates) {
    //     Config.log(3, "ApiConn: _newTemplatesReceived: inTemplates:", inTemplates);

    //     if (typeof inTemplates === 'undefined' || inTemplates === null) inTemplates = [];  // Check that inTemplates has a value.

    //     // First, empty out the existing lists.
    //     // if (listShouldReset) {
    //     Config.allPortions = [];
    //     Config.allSingles = [];
    //     // }

    //     // Then, fill in the various lists.
    //     for (let i = 0; i < inTemplates.length; i++) {
    //         if (inTemplates[i].product_type === 'P') Config.allPortions.push(inTemplates[i]);
    //         else if (inTemplates[i].product_type === 'S') Config.allSingles.push(inTemplates[i]);
    //         else Config.log(1, "ApiConn: _newTemplatesReceived: UNKNOWN PRODUCT TYPE:", inTemplates[i]);
    //     }

    //     Config.notifyTemplatesUpdatedListeners();  // Let everyone know there's new data!
    // }


    // saveTemplate = function (inObj) {
    //     Config.log(3, "ApiConn: saveTemplate: inObj:", inObj);

    //     const jsonObj = {
    //         route: 'save_template',
    //         session_id: Config.sessionToken,
    //         params: {
    //             product_id: Config.exists('product_id', inObj) ? inObj.product_id : '',
    //             product_name: Config.exists('product_name', inObj) ? inObj.product_name : '',
    //             product_type: Config.exists('product_type', inObj) ? inObj.product_type : '',
    //             product_unit: Config.exists('product_unit', inObj) ? inObj.product_unit : '',
    //             original_price: Config.exists('original_price', inObj) ? inObj.original_price : '',
    //             sale_price: Config.exists('sale_price', inObj) ? inObj.sale_price : '',
    //             discount: Config.exists('discount', inObj) ? inObj.discount : '',
    //             pickup_start_time: Config.exists('pickup_start_time', inObj) ? inObj.pickup_start_time : '',
    //             pickup_end_time: Config.exists('pickup_end_time', inObj) ? inObj.pickup_end_time : '',
    //             image_path: Config.exists('image_path', inObj) ? inObj.image_path : '',
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/template', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: saveTemplate: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // deleteTemplate = function (inTemplateId) {
    //     Config.log(3, "ApiConn: deleteTemplate: inObj:", inTemplateId);

    //     const jsonObj = {
    //         route: 'delete_template',
    //         session_id: Config.sessionToken,
    //         params: {
    //             product_id: inTemplateId,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/template', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: deleteTemplate: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // getOfferByReceipt = function (inReceipt) {
    //     Config.log(3, "ApiConn: getOfferByReceipt: inReceipt:", inReceipt);

    //     const jsonObj = {
    //         route: 'get_offer_by_receipt',
    //         session_id: Config.sessionToken,
    //         params: {
    //             receipt_code: inReceipt,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: getOfferByReceipt: result:", result);
    //                 resolve(result);
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // addOffers = function (inProductId, inQty) {
    //     Config.log(3, "ApiConn: addOffers: inProductId:", inProductId, "inQty", inQty);

    //     const jsonObj = {
    //         route: 'add_offers',
    //         session_id: Config.sessionToken,
    //         params: {
    //             product_id: inProductId,
    //             offer_qty: inQty,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: addOffers: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // editOfferNum = function (inProductId, inQty, inDate) {
    //     Config.log(3, "ApiConn: addOffers: inProductId:", inProductId, "inQty", inQty, "inDate", inDate);

    //     const jsonObj = {
    //         route: 'change_offer_qty',
    //         session_id: Config.sessionToken,
    //         params: {
    //             product_id: inProductId,
    //             offer_qty: inQty,
    //             offer_date: inDate
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: addOffers: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // cancelOffer = function (inOfferId) {
    //     Config.log(3, "ApiConn: cancelOffer: inOfferId:", inOfferId);

    //     const jsonObj = {
    //         route: 'cancel_one_offer',
    //         session_id: Config.sessionToken,
    //         params: {
    //             offer_id: inOfferId,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: cancelOffer: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // soldOffer = function (inOfferId) {
    //     Config.log(3, "ApiConn: soldOffer: inOfferId:", inOfferId);

    //     const jsonObj = {
    //         route: 'sold_one_offer',
    //         session_id: Config.sessionToken,
    //         params: {
    //             offer_id: inOfferId,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: soldOffer: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // pickupOffer = function (inOfferId) {
    //     Config.log(3, "ApiConn: pickupOffer: inOfferId:", inOfferId);

    //     const jsonObj = {
    //         route: 'pickedup_one_offer',
    //         session_id: Config.sessionToken,
    //         params: {
    //             offer_id: inOfferId,
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: pickupOffer: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // closeAllOffers = function (inDate) {
    //     Config.log(3, "ApiConn: closeAllOffers.");

    //     const jsonObj = {
    //         route: 'cancel_all_offers',
    //         session_id: Config.sessionToken,
    //         params: {
    //             offer_date: inDate
    //         }
    //     }

    //     return new Promise((resolve, reject) => {
    //         this.fetchJson('damogo_cust/offer', 'POST', jsonObj)
    //             .then((result) => {
    //                 Config.log(5, "ApiConn: closeAllOffers: result:", result);
    //                 resolve();
    //             })
    //             .catch((error) => {
    //                 if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
    //                 else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
    //                 reject(error);
    //             });
    //     });
    // }

    // To get the store profile data. Only requires the sessionToken.
    getProfile = function () {
        Config.log(3, "ApiConn: getProfile.");

        const jsonObj = {
            route: 'get_profile',
            session_id: Config.sessionToken,
            params: {}
        }

        if (Config.STUB_DATA)
            return new Promise((resolve, reject) => { resolve(Config.testData.get_storeProfile); });
        else {
            return new Promise((resolve, reject) => {
                this.fetchJson('damogo_cust/profile', 'POST', jsonObj)
                    .then((result) => {
                        Config.log(5, "ApiConn: getProfile: result:", result);
                        resolve(result);
                    })
                    .catch((error) => {
                        if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                        else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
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
                name: Config.exists('name', inObj) ? inObj.name : '',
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
                        if (Config.SHOW_ERROR_ALERTS) Alert.alert("API ERROR", error);
                        else Alert.alert("Sorry!", "We're experiencing temporary difficulty with our servers. Please try again, later!");
                        reject(error);
                    });
            });
        }
    };

    // getOrderHistory = function (order_date) {
    //     const jsonObj = {
    //         route: 'get_supply_list',
    //         session_id: Config.sessionToken,
    //         params: {
    //             order_date
    //         }
    //     }

    //     if (Config.STUB_DATA)
    //         return new Promise((resolve, reject) => { resolve(Config.testData.getOrderHistory); });
    //     else
    //         return this.fetchJson('damogo_cust/supply', 'POST', jsonObj);
    // };

    // Use to do the login. Only requires an id_token.
    loginRequest = function (id_token, device_id) {
        Config.log(3, "ApiConn: loginRequest: id_token:", id_token, " device_id", device_id);

        if (!Config.exists(device_id)) device_id = "";  // In case the device_id was not sent or null.
        const jsonObj = {
            id_token: id_token,
            device_id: device_id,
        }

        if (Config.STUB_DATA)
            // Just return a Promise that resolves right away, since this function is expected to return a Promise (from fetch).
            return new Promise((resolve, reject) => { resolve(Config.testData.loginTest); });
        else
            return this.fetchJson('damogo_cust/loginCust', 'POST', jsonObj);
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
}

export default new ApiConn();