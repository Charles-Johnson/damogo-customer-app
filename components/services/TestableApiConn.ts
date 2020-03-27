import {Store, arrayCheck, StoreOffersType} from '../models'
import OfferDetails from '../models/OfferDetails'
import {TrackEvent} from '../models/utils'

/**
 * Parameters are address (url endpoint without host), type ('GET' or 'POST'), and body (object) when type is 'POST'. Returns a Promise from the JS fetch.
 */
export function fetchJson(
  address: string,
  type: string,
  bodyObj: object,
  config: {log: (level: number, ...args: any[]) => void; apiUrl: string}
): Promise<{
  [s: string]: any
}> {
  config.log(
    3,
    'ApiConn: fetchJson: address:',
    config.apiUrl + address,
    'bodyObj:',
    bodyObj
  )

  return new Promise((resolve, reject) => {
    fetch(config.apiUrl + address, {
      method: type,
      headers: {
        Accept: 'application/json',
        'Content-type': 'application/json'
      },
      body: JSON.stringify(bodyObj)
    })
      .then(response => {
        config.log(
          5,
          'ApiConn: fetchJson: fetch: address:',
          address,
          'response:',
          response
        )
        if (response.status === 200) {
          response.text().then(bodyText => {
            if (bodyText !== null && bodyText !== '') {
              try {
                let body_obj = JSON.parse(bodyText)
                if (body_obj.status === 'OK') {
                  resolve(body_obj.result)
                } else {
                  reject(bodyText)
                }
              } catch (err) {
                config.log(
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
          config.log(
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
        config.log(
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

export const testableGetStores = async (
  filter: object,
  search_entry: string,
  config: APIConfig,
  trackEvent?: TrackEvent
): Promise<Store[]> => {
  const jsonObj = {
    route: 'get_stores',
    session_id: config.sessionToken,
    params: {
      filter,
      search_entry
    }
  }
  const result = await fetchJson('damogo_cust/store', 'POST', jsonObj, config)
  config.log(5, 'ApiConn: getStores: result:', result)
  const checkedResult = arrayCheck<{[s: string]: any}>(
    result,
    e => typeof e === 'object',
    trackEvent
  )
  return checkedResult.map(
    (r: {[s: string]: any}) => new Store(r, config, trackEvent)
  ) // Notify, regardlesss if empty, since some are waiting. (Spinners)
}

export const testableGetStoreById = async (
  store_id: number,
  config: APIConfig,
  trackEvent?: TrackEvent
): Promise<Store> => {
  const jsonObj = {
    route: 'get_store_by_id',
    params: {
      store_id
    }
  }
  const result = await fetchJson('damogo_cust/store', 'POST', jsonObj, config)
  config.log(5, 'ApiConn: getStoresById: result:', result)
  return new Store(result, config, trackEvent)
}

export const testableGetAllFavorites = async (
  config: APIConfig,
  trackEvent?: TrackEvent
): Promise<Store[]> => {
  const jsonObj = {
    route: 'get_favorites',
    session_id: config.sessionToken,
    params: {}
  }

  const result = await fetchJson(
    'damogo_cust/favorite',
    'POST',
    jsonObj,
    config
  )
  config.log(5, 'ApiConn: getAllFavorites: result:', result)
  const checkedResult = arrayCheck<{[s: string]: any}>(
    result,
    el => typeof el === 'object',
    trackEvent
  )
  return checkedResult.map(store => new Store(store, config, trackEvent))
}

export const testableGetStoreOffers = async (
  inStoreId: number,
  config: APIConfig,
  trackEvent?: TrackEvent
): Promise<StoreOffersType> => {
  config.log(3, 'ApiConn: getStoreoffers.')

  const jsonObj = {
    route: 'get_store_info',
    // session_id: Config.sessionToken,
    params: {
      store_id: inStoreId,
      lat: config.lat,
      long: config.lon
    }
  }
  const result = await fetchJson('damogo_cust/store', 'POST', jsonObj, config)
  config.log(5, 'ApiConn: getStoreoffers: result:', result)
  return new StoreOffersType(result, config, trackEvent)
}

export const testableGetOfferDetails = async (
  inStoreId: number,
  inProductId: number,
  inOrderId: number | undefined,
  inSellByDate: string,
  config: APIConfig,
  trackEvent?: TrackEvent
): Promise<OfferDetails> => {
  const jsonObj = {
    route: 'get_store_offer_by_id',
    session_id: config.sessionToken,
    params: {
      store_id: inStoreId,
      product_id: inProductId,
      order_id: inOrderId,
      sell_by_date: inSellByDate
    }
  }

  const result = await fetchJson('damogo_cust/store', 'POST', jsonObj, config)
  config.log(5, 'ApiConn: getOfferDetails: result:', result)
  return new OfferDetails(result, config, trackEvent)
}

export interface APIConfig {
  sessionToken?: string
  lat: number
  lon: number
  log: (level: number, ...args: any[]) => void
  apiUrl: string
}
