import 'isomorphic-fetch'
import {
  testableGetStores,
  APIConfig,
  testableGetStoreOffers,
  testableGetOfferDetails,
  testableGetStoreById
} from '../components/services/TestableApiConn'
import {Store, StoreOffersType} from '../components/models'
import BuildConfig from '../build.json'

const apiConfig: APIConfig = {
  log: (_level: number, ..._args: any[]) => {},
  lat: 0,
  lon: 0,
  apiUrl: (() => {
    switch (process.env.CI_MERGE_REQUEST_TARGET_BRANCH_NAME) {
      case 'master':
        return 'https://stagingapi.damogo.co.kr/'
      case 'stable':
        return 'https://damogoapi.damogo.co.kr/'
      default:
        return BuildConfig.apiUrl
    }
  })()
}

describe('Typechecking backend APIs', () => {
  let storesPromise: Promise<Store[]> = Promise.reject('No storesPromise yet')
  let storeOffersPromise: Promise<StoreOffersType[]> = Promise.reject(
    'No storeOffersPromise yet'
  )
  test('damogo_cust/store/get_stores', async () => {
    // Don't filter stores. Need to check that all stores returned are of correct type
    storesPromise = testableGetStores(true, {}, '', apiConfig)
    await storesPromise
  })
  test('damogo_cust/store/get_store_by_id', async () => {
    const stores = await storesPromise
    await Promise.all(
      stores.map(store => testableGetStoreById(true, store.store_id, apiConfig))
    )
  })
  test('damogo_cust/store/get_store_info', async () => {
    const stores = await storesPromise
    storeOffersPromise = Promise.all(
      stores.map(store =>
        testableGetStoreOffers(true, store.store_id, apiConfig)
      )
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
              true,
              storeOffer.store.store_id,
              offer.product_id,
              undefined,
              offer.sell_by_date,
              apiConfig
            )
          })
        )
      )
    )
  })
})
