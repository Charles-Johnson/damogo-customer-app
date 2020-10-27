import 'isomorphic-fetch'
import {
  testableGetStores,
  APIConfig,
  testableGetStoreOffers,
  testableGetOfferDetails,
  testableGetStoreById
} from '../src/services/TestableApiConn'
import {Store, StoreOffersType} from '../src/damogo-models'
import {
  envConfigLocal,
  envConfigProduction,
  envConfigStaging
} from '../src/config/envConfig'
import {server} from '../build.json'

const apiConfig: APIConfig = {
  log: (_level: number, ..._args: any[]) => {},
  lat: 0,
  lon: 0,
  apiUrl:
    server === 'production'
      ? envConfigProduction.apiUrl
      : server === 'staging'
      ? envConfigStaging.apiUrl
      : envConfigLocal.apiUrl
}

describe('Typechecking backend APIs', () => {
  let storesPromise: Promise<Store[]> = Promise.reject('No storesPromise yet')
  let storeOffersPromise: Promise<StoreOffersType[]> = Promise.reject(
    'No storeOffersPromise yet'
  )
  test('damogo_cust/store/get_stores', async () => {
    // Don't filter stores. Need to check that all stores returned are of correct type
    storesPromise = testableGetStores({}, '', apiConfig)
    await storesPromise
  })
  test('damogo_cust/store/get_store_by_id', async () => {
    jest.setTimeout(10000)
    const stores = await storesPromise
    await Promise.all(
      stores.map(store => testableGetStoreById(store.store_id, apiConfig))
    )
  })
  test('damogo_cust/store/get_store_info', async () => {
    const stores = await storesPromise
    storeOffersPromise = Promise.all(
      stores.map(store => testableGetStoreOffers(store.store_id, apiConfig))
    )
    await storeOffersPromise
  })
  test('damogo_cust/store/get_store_offer_by_id', async () => {
    const storeOffers = await storeOffersPromise
    await Promise.all(
      storeOffers.map(storeOffer =>
        Promise.all(
          storeOffer.offers.map(offer => {
            return testableGetOfferDetails(
              storeOffer.store.store_id,
              offer.product_id,
              apiConfig
            )
          })
        )
      )
    )
  })
})
