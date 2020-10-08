import {Alert} from 'react-native'

import Config, {StoreCartType} from 'src/config/Config'
import {Store, StoreOffersType, typeCheckAPIData} from '../damogo-models'
import Notifications from './Notifications'
import {
  fetchJson,
  testableGetStores,
  testableGetAllFavorites,
  testableGetStoreOffers,
  testableGetOfferDetails,
  testableGetStoreById
} from './TestableApiConn'
import OfferDetails from '../damogo-models/OfferDetails'
import {trackEvent} from 'appcenter-analytics'
import firebase from 'react-native-firebase'

class ApiConn {
  /**
   * Parameters are address (url endpoint without host), type ('GET' or 'POST'), and body (object) when type is 'POST'. Returns a Promise from the JS fetch.
   */
  fetchJson = function(
    address: string,
    type: string,
    bodyObj: object
  ): Promise<object> {
    Config.log(
      3,
      'ApiConn: fetchJson: address:',
      Config.apiUrl + address,
      'bodyObj:',
      bodyObj
    )

    return new Promise((resolve, reject) => {
      fetch(Config.apiUrl + address, {
        method: type,
        headers: {
          Accept: 'application/json',
          'Content-type': 'application/json'
        },
        body: JSON.stringify(bodyObj)
      })
        .then(response => {
          Config.log(
            5,
            'ApiConn: fetchJson: fetch: address:',
            address,
            'response:',
            response
          )
          if (response.status === 200) {
            response.text().then(bodyText => {
              Config.log(
                5,
                'ApiConn: fetchJson: fetch: address:',
                address,
                'response: bodyText:',
                bodyText
              )
              if (bodyText !== null && bodyText !== '') {
                try {
                  let body_obj = JSON.parse(bodyText)
                  if (body_obj.status === 'OK') {
                    resolve(body_obj.result)
                  }
                  // else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                  else {
                    reject(bodyText)
                  }
                } catch (err) {
                  Config.log(
                    1,
                    'ApiConn: fetchJson: fetch: JSON ERROR: address:',
                    address,
                    'bodyText:',
                    bodyText,
                    'err:',
                    err
                  )
                  reject('Data Error: Bad format.')
                }
              } else {
                reject('Data Error: Server has problems. No body!')
              }
            })
          } else {
            Config.log(
              1,
              'ApiConn: fetchJson: fetch: BAD RESPONSE: address:',
              address,
              'response:',
              response
            )
            reject('Server Error: Bad response.')
          }
        })
        .catch(err => {
          Config.log(
            1,
            'ApiConn: fetchJson: fetch: CATCH: address:',
            address,
            'err:',
            err
          )
          reject('Server Error: Unable to complete request.')
        })
    })
  }
  /**
   * Get all the stores and notify through _newOffersReceived
   * @param route get_stores
   * @param session_id Config.sessionToken
   * @param params.filter JSON.parse(Config.storeFilters)
   * @param params.search_entry Config.filterSearch
   */
  getStores = async () => {
    Config.log(3, 'ApiConn: getStores.')

    let filterObj = {}
    if (Config.storeFilters !== '') {
      try {
        filterObj = JSON.parse(Config.storeFilters) // Converted back into an object for proper JSON format, without extra /'s
      } catch (err) {
        Config.log(
          1,
          'ApiConn: getStores: JSON.parse: CATCH: Config.storeFilters:',
          Config.storeFilters,
          'err:',
          err
        )
      }
    }
    try {
      const stores = await testableGetStores(
        filterObj,
        Config.filterSearch,
        Config,
        trackEvent
      )
      Config.log(5, 'ApiConn: getStores: result:', stores)
      this._newOffersReceived(stores)
    } catch (error) {
      if (Config.SHOW_ERROR_ALERTS) {
        Alert.alert('API ERROR', error.message)
      } else {
        Alert.alert(
          Config.i18n('alertServerErrorTitle'),
          Config.i18n('alertServerErrorText')
        )
      }

      this._newOffersReceived() // Even if no offers, need to let listeners know.
    }
  }

  getStoresById = async (store_id: number) => {
    try {
      return testableGetStoreById(store_id, Config, trackEvent)
    } catch (error) {
      if (Config.SHOW_ERROR_ALERTS) {
        Alert.alert('API ERROR', error.message)
      } else {
        Alert.alert(
          Config.i18n('alertServerErrorTitle'),
          Config.i18n('alertServerErrorText')
        )
      }
      throw new Error('getStoresById failed')
    }
  }

  customerAppVersions = () => {
    Config.log(3, 'ApiConn: customerAppVersions.')
    return fetchJson('customerAppVersions', 'POST', {}, Config)
      .then(result => {
        Config.log(5, 'ApiConn: customerAppVersions result', result)
        return result
      })
      .catch(error => {
        Config.log(5, 'ApiConn: customerAppVersions: error:', error)
        if (Config.SHOW_ERROR_ALERTS) {
          Alert.alert('API ERROR', error.message)
        } else {
          Alert.alert(
            Config.i18n('alertServerErrorTitle'),
            Config.i18n('alertServerErrorText')
          )
        }
        throw error
      })
  }
  /**
   * @Check if incoming offers are not undefined or null
   * @Determine distances for all items.
   * @Applying filters via Config.applyFilters()
   * @Notifying Listeners via Config.notifyOffersUpdatedListeners()
   */
  _newOffersReceived = function(inOffers?: Store[]): void {
    Config.log(3, 'ApiConn: _newOffersReceived: inOffers:', inOffers)

    if (typeof inOffers === 'undefined' || inOffers === null) {
      inOffers = []
    } // Check that inOffers has a value.

    Config.allOffers = inOffers
    Config.log(
      5,
      'ApiConn: _newOffersReceived: Config.allOffers:',
      Config.allOffers
    )

    Config.applyFilters() // Filter/Sort the lift before notifying everyone!
    Config.notifyOffersUpdatedListeners() // Let everyone know there's new data!
  }
  /**
   * Mark order as picked up by receipt code and store id
   * @param route pickedup_order
   * @param session_id Config.sessionToken
   * @param params.receipt_code
   * @param params.store_id
   */
  pickupOrderByReceiptCode = (inReceiptCode: string, storeId: number) => {
    Config.log(
      3,
      'ApiConn: pickupOrderByReceiptCode: inReceiptCode:',
      inReceiptCode
    )

    const jsonObj = {
      route: 'pickedup_order',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceiptCode,
        store_id: storeId
      }
    }
    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: pickupOrderByReceiptCode: result:', result)
          resolve()
        })
        .catch(error => {
          reject(error)
        })
    })
  }
  /**
   * Adding a rating to a store
   * @param route add_rating
   * @param session_id Config.sessionToken
   * @param params.store_id inStoreId
   * @param params.order_id inOrderId
   * @param params.rating_score inScore
   */
  addRating = (inStoreId: number, inOrderId: number, inScore: number) => {
    Config.log(
      3,
      'ApiConn: addRating: inStoreId:',
      inStoreId,
      'inOrderId:',
      inOrderId,
      'inScore:',
      inScore
    )

    const jsonObj = {
      route: 'add_rating',
      session_id: Config.sessionToken,
      params: {
        store_id: inStoreId,
        order_id: inOrderId,
        rating_score: inScore
      }
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/store', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: addRating: result:', result)

          resolve()
        })
        .catch(error => {
          Config.log(5, 'ApiConn: addRating: error:', error)
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }
  /**
   * Get all favs
   * @param route get_favorites
   * @param sesion_id Config.sesionToken
   */
  getAllFavorites = (): Promise<Store[]> => {
    Config.log(3, 'ApiConn: getAllFavorites.')
    return testableGetAllFavorites(Config, trackEvent).catch((error: Error) => {
      if (Config.SHOW_ERROR_ALERTS) {
        Alert.alert('API ERROR', error.message)
      } else {
        Alert.alert(
          Config.i18n('alertServerErrorTitle'),
          Config.i18n('alertServerErrorText')
        )
      }
      throw error
    })
  }
  /**
   * @param route get_favorites_ids
   * @param sesion_id Config.sesionToken
   */
  loadFavorites = (): Promise<undefined> => {
    Config.log(3, 'ApiConn: loadFavorites.')

    const jsonObj = {
      route: 'get_favorites_ids',
      session_id: Config.sessionToken,
      params: {}
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/favorite', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: loadFavorites: result:', result)
          if (Array.isArray(result)) {
            let newFaves: number[] = []
            for (let i = 0; i < result.length; i++) {
              newFaves.push(result[i].store_id)

              Notifications.subscribeToFavorites(result[i].store_id)
            }

            Config.allFavorites = newFaves

            Config.notifyFavoritesListeners()

            resolve()
          } else {
            throw new Error("Didn't recieve an Array from damogo_cust/favorite")
          }
        })
        .catch((error: Error) => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  removeFavorite = (inStoreId: number): Promise<undefined> => {
    Config.log(3, 'ApiConn: removeFavorite: inStoreId:', inStoreId)

    // For sake of responsiveness, we going to update the UI before updating the API.
    const favPos = Config.allFavorites.indexOf(inStoreId)
    Config.allFavorites.splice(favPos, 1)

    Notifications.unsubscribeFromFavorites(inStoreId) // Stop getting store messages.

    // Update database.
    const jsonObj = {
      route: 'remove_favorite',
      session_id: Config.sessionToken,
      params: {
        store_id: inStoreId
      }
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/favorite', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: removeFavorite: result:', result)
          Config.allOffers.forEach((store: Store) => {
            if (store.store_id === inStoreId) {
              store.num_favorites -= 1
            }
          })
          Config.notifyFavoritesListeners() // Let app UI know of the update.
          resolve()
        })
        .catch((error: Error) => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  addFavorite = (inStoreId: number): Promise<undefined> => {
    Config.log(3, 'ApiConn: addFavorite: inStoreId:', inStoreId)

    // For sake of responsiveness, we going to update the UI before updating the API.
    Config.allFavorites.push(inStoreId) // Add the favorite into Config.allFavorites.

    Notifications.subscribeToFavorites(inStoreId) // Start receiving store messages.

    // Update database.
    const jsonObj = {
      route: 'add_favorite',
      session_id: Config.sessionToken,
      params: {
        store_id: inStoreId
      }
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/favorite', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: addFavorite: result:', result)
          Config.allOffers.forEach((store: Store) => {
            if (store.store_id === inStoreId) {
              store.num_favorites += 1
            }
          })
          Config.notifyFavoritesListeners() // Let app UI know of the update.
          resolve()
        })
        .catch((error: Error) => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  getAllReceipts = () => {
    Config.log(3, 'ApiConn: getAllReceipts.')

    const jsonObj = {
      route: 'get_all_orders',
      session_id: Config.sessionToken,
      params: {}
    }

    return fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
      .then(result => {
        Config.log(5, 'ApiConn: getAllReceipts: result:', result)
        return typeCheckAPIData(
          'damogo_cust/order/get_all_orders',
          result,
          null,
          trackEvent,
          Config
        )
      })
      .catch(error => {
        if (Config.SHOW_ERROR_ALERTS) {
          Alert.alert('API ERROR', error.message)
        } else {
          Alert.alert(
            Config.i18n('alertServerErrorTitle'),
            Config.i18n('alertServerErrorText')
          )
        }
        throw error
      })
  }

  createOrder = (
    inStoreId: number,
    inProductId: number,
    inQty: number,
    inTotalPrice: number,
    inDistance: string,
    inSellByDate: string
  ): Promise<string> => {
    Config.log(3, 'ApiConn: createOrder: ', {
      inStoreId,
      inProductId,
      inQty,
      inTotalPrice,
      inDistance,
      inSellByDate
    })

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
      fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
        .then((result: unknown) => {
          if (typeof result !== 'string') {
            trackEvent('APIData type warning', {
              instance: JSON.stringify(result),
              className: 'string'
            })
          }
          Config.log(5, 'ApiConn: createOrder: result:', result)
          resolve(result as string)
        })
        .catch(error => {
          reject(error)
        })
    })
  }
  createOrders = (
    user_id: number,
    inStoreId: number,
    storeCart: StoreCartType
  ): Promise<string> => {
    Config.log(3, 'ApiConn: createOrder: ', {
      user_id,
      inStoreId,
      storeCart
    })

    const jsonObj = {
      route: 'create_order',
      session_id: Config.sessionToken,
      params: {
        user_id,
        qty_of_product: storeCart,
        lat: Config.lat,
        lon: Config.lon,
        store_id: inStoreId
      }
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
        .then((result: unknown) => {
          if (typeof result !== 'string') {
            trackEvent('APIData type warning', {
              instance: JSON.stringify(result),
              className: 'string'
            })
          }
          Config.log(5, 'ApiConn: createOrder: result:', result)
          resolve(result as string)
        })
        .catch(error => {
          reject(error)
        })
    })
  }

  createPayment = (
    inReceiptCode: string,
    inType: 'SKIP',
    inAmt: number,
    inTransID: '12345abcde',
    inTransDate: string,
    inAuthCode: '12345abcde',
    inResultCode: string,
    inResponse: string
  ) => {
    Config.log(3, 'ApiConn: createPayment: ', {
      inReceiptCode,
      inType,
      inAmt,
      inTransID,
      inAuthCode,
      inResultCode,
      inResponse
    })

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
      fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: createPayment: result:', result)
          resolve(result)
        })
        .catch(error => {
          reject(error)
        })
    })
  }

  checkFullPayment = (inReceiptCode?: string) => {
    Config.log(3, 'ApiConn: checkFullPayment: inReceiptCode:', inReceiptCode)

    const jsonObj = {
      route: 'check_order_paid',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceiptCode
      }
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: checkFullPayment: result:', result)
          resolve(result)
        })
        .catch(error => {
          reject(error)
        })
    })
  }

  orderCancel = (inReceiptCode?: string) => {
    Config.log(3, 'ApiConn: orderCancel: inReceiptCode:', inReceiptCode)

    const jsonObj = {
      route: 'order_cancel',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceiptCode
      }
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/order', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: orderCancel: result:', result)
          resolve(result)
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  getOfferDetails = (
    inStoreId: number,
    inProductId: number
  ): Promise<OfferDetails> => {
    Config.log(
      3,
      'ApiConn: getOfferDetails: inStoreId:',
      inStoreId,
      'inProductId',
      inProductId
    )
    return testableGetOfferDetails(
      inStoreId,
      inProductId,
      Config,
      trackEvent
    ).catch(error => {
      if (Config.SHOW_ERROR_ALERTS) {
        Alert.alert('API ERROR', error.message)
      } else {
        Alert.alert(
          Config.i18n('alertServerErrorTitle'),
          Config.i18n('alertServerErrorText')
        )
      }
      throw error
    })
  }

  getOrderDetailsByReceiptCode = (inReceiptCode: string) => {
    Config.log(
      3,
      'ApiConn: getOrderDetailsByReceiptCode: inReceiptCode:',
      inReceiptCode
    )

    const jsonObj = {
      route: 'get_store_orders_by_receipt_code',
      session_id: Config.sessionToken,
      params: {
        receipt_code: inReceiptCode
      }
    }

    return fetchJson('damogo_cust/store', 'POST', jsonObj, Config)
      .then(result => {
        Config.log(5, 'ApiConn: getOrderDetailsByReceiptCode: result:', result)
        return typeCheckAPIData(
          'damogo_cust/store/get_store_orders_by_receipt_code',
          result,
          null,
          trackEvent,
          Config
        )
      })
      .catch(error => {
        if (Config.SHOW_ERROR_ALERTS) {
          Alert.alert('API ERROR', error.message)
        } else {
          Alert.alert(
            Config.i18n('alertServerErrorTitle'),
            Config.i18n('alertServerErrorText')
          )
        }
        throw error
      })
  }

  getStoreOffers = (inStoreId: number): Promise<StoreOffersType> => {
    return testableGetStoreOffers(inStoreId, Config, trackEvent).catch(
      error => {
        if (Config.SHOW_ERROR_ALERTS) {
          Alert.alert('API ERROR', error.message)
        } else {
          Alert.alert(
            Config.i18n('alertServerErrorTitle'),
            Config.i18n('alertServerErrorText')
          )
        }
        throw error
      }
    )
  }

  getNeighborhoods = (): Promise<
    [{id: number; name_en?: string; name_ko?: string}]
  > => {
    Config.log(3, 'ApiConn: getNeighborhoods.')

    const jsonObj = {
      route: 'get_neighborhoods',
      // session_id: Config.sessionToken,
      params: {}
    }

    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/store', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: getNeighborhoods: result:', result)
          resolve(result as [{id: number; name_en?: string; name_ko?: string}])
        })
        .catch(error => {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
          reject(error)
        })
    })
  }

  // To get the store profile data. Only requires the sessionToken.
  checkinAndGetProfile = async () => {
    Config.log(3, 'ApiConn: checkinAndGetProfile.')

    try {
      if (!Config.deviceToken) {
        await Notifications.getDeviceToken()
      }
    } catch (error) {
      Config.log(
        1,
        'ApiConn: checkinAndGetProfile: getDeviceToken: ERROR:',
        error
      )
    }

    const jsonObj = {
      route: 'check_in_and_get_profile',
      session_id: Config.sessionToken,
      device_id: Config.deviceToken,
      params: {}
    }

    return fetchJson('damogo_cust/profile', 'POST', jsonObj, Config)
      .then(result => {
        Config.log(5, 'ApiConn: checkinAndGetProfile: result:', result)
        return typeCheckAPIData(
          'damogo_cust/profile/check_in_and_get_profile',
          result,
          firebase.auth().currentUser,
          trackEvent
        )
      })
      .catch(error => {
        if (error.indexOf('ERR_06') === -1) {
          if (Config.SHOW_ERROR_ALERTS) {
            Alert.alert('API ERROR', error.message)
          } else {
            Alert.alert(
              Config.i18n('alertServerErrorTitle'),
              Config.i18n('alertServerErrorText')
            )
          }
        }
        throw error
      })
  }

  updateProfile = (inObj: {
    name?: string
    phone?: string
    image_path?: string
  }) => {
    Config.log(3, 'ApiConn: updateProfile.')

    const jsonObj = {
      route: 'update_profile',
      session_id: Config.sessionToken,
      params: {
        new_name: inObj.name || '',
        phone: inObj.phone || '',
        image_path: inObj.image_path || ''
      }
    }
    return new Promise((resolve, reject) => {
      fetchJson('damogo_cust/profile', 'POST', jsonObj, Config)
        .then(result => {
          Config.log(5, 'ApiConn: updateProfile: result:', result)
          resolve()
        })
        .catch(error => {
          reject(error)
        })
    })
  }

  // Use to do the login. Only requires an id_token.
  // flag is for phone login to differentiate between email and phone login for backend
  loginRequest = async (id_token: string) => {
    Config.log(3, 'ApiConn: loginRequest: id_token:', id_token)

    try {
      await Notifications.getDeviceToken()
    } catch (error) {
      Config.log(1, 'ApiConn: loginRequest: getDeviceToken: ERRROR:', error)
    }

    const jsonObj = {
      id_token: id_token,
      device_id: Config.deviceToken,
      lang: Config.lang
    }
    return fetchJson('damogo_cust/loginCust', 'POST', jsonObj, Config)
  }
  /**
   * Takes token, checks if uid exists in the DB, if not creates the account in the DB
   */
  loginCheck = async (id_token: string) => {
    Config.log(3, 'ApiConn: loginCheck: id_token:', id_token)

    // try {
    //     await Notifications.getDeviceToken();
    // }
    // catch (error) {
    //     Config.log(1, "ApiConn: loginCheck: getDeviceToken: ERRROR:", error);
    // }

    const jsonObj = {
      id_token: id_token
      // device_id: Config.deviceToken,
      // lang: Config.lang,
    }
    return fetchJson('damogo_cust/loginCheck', 'POST', jsonObj, Config)
  }

  signUp = async (fullName: string, email: string, idToken: string) => {
    Config.log(3, 'ApiConn: signUp: fullName:', fullName, 'email:', email)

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
      // phone: phoneNum,
      email
    }

    return fetchJson('damogo_cust/signupCust', 'POST', jsonObj, Config)
  }

  // Use to do the login. Only requires an id_token.
  logout = () => {
    Config.log(3, 'ApiConn: logout: Config.sessionToken:', Config.sessionToken)

    if (Config.sessionToken) {
      // Assuming there is a session to logout of...
      const jsonObj = {
        id_token: Config.sessionToken
      }
      return fetchJson('damogo_cust/logoutCust', 'POST', jsonObj, Config)
    }
  }

  // Change Notification Permissions
  changeNotification = (notification_enable: number) => {
    Config.log(
      3,
      'ApiConn: changeNotification: notification_enable:',
      notification_enable
    )

    if (Config.sessionToken) {
      // Assuming there is a session...
      const jsonObj = {
        route: 'change_notification',
        session_id: Config.sessionToken,
        params: {
          // user_id: Config.user_id,
          notification_enable
        }
      }
      return fetchJson('damogo_cust/profile', 'POST', jsonObj, Config)
    } else {
      throw new Error('No sessionToken! Is the user logged in?')
    }
  }

  // Change language
  changeLanguage = () => {
    Config.log(3, 'ApiConn: changeLanguage: Config.lang:', Config.lang)

    if (Config.sessionToken) {
      // Assuming there is a session...
      const jsonObj = {
        route: 'change_language',
        id_token: Config.sessionToken,
        lang: Config.lang,
        params: {}
      }
      return fetchJson('damogo_cust/profile', 'POST', jsonObj, Config)
    }
  }

  // To send images to the server. Uses it's own fetch call, since it's not using JSON for server-bound transfer.
  sendPic = function(inPic: {uri: string; fileName: string}) {
    Config.log(3, 'ApiConn: sendPic: inPicUri:', inPic)
    if (!Config.sessionToken) {
      throw Error('No sessionToken to send!')
    }
    const formData = new FormData()
    formData.append('route', 'upload_pic')
    formData.append('session_id', Config.sessionToken)
    formData.append('params', {
      uri: inPic.uri,
      type: 'image/jpeg', // or photo.type
      name: inPic.fileName
    } as any) // TypeScript insists second argument needs to be a string or Blob but this works as is

    const address = 'damogo_cust/pic'

    return new Promise((resolve, reject) => {
      fetch(Config.apiUrl + address, {
        method: 'POST',
        body: formData
      })
        .then(response => {
          Config.log(
            5,
            'ApiConn: sendPic: fetch: address:',
            address,
            'response:',
            response
          )
          if (response.status === 200) {
            response.text().then(bodyText => {
              Config.log(
                5,
                'ApiConn: sendPic: fetch: address:',
                address,
                'response: bodyText:',
                bodyText
              )
              if (bodyText !== null && bodyText !== '') {
                try {
                  let bodyObj = JSON.parse(bodyText)
                  if (bodyObj.status === 'OK') {
                    resolve(bodyObj.result)
                  }
                  // else reject("Data Error: Server has problems. [" + JSON.stringify(bodyText) + "]");
                  else {
                    reject(bodyText)
                  }
                } catch (err) {
                  Config.log(
                    1,
                    'ApiConn: sendPic: fetch: JSON ERROR: address:',
                    address,
                    'bodyText:',
                    bodyText,
                    'err:',
                    err
                  )
                  reject('Data Error: Bad format.')
                }
              } else {
                reject('Data Error: Server has problems. No body!')
              }
            })
          } else {
            Config.log(
              1,
              'ApiConn: sendPic: fetch: BAD RESPONSE: address:',
              address,
              'response:',
              response
            )
            reject('Server Error: Bad response.')
          }
        })
        .catch(err => {
          Config.log(
            1,
            'ApiConn: sendPic: fetch: CATCH: address:',
            address,
            'err:',
            err
          )
          reject('Server Error: Unable to complete request.')
        })
    })
  }
}

export default new ApiConn()
