import "isomorphic-fetch";
import { testableGetStores, APIConfig, testableGetStoreOffers } from '../components/services/TestableApiConn';
import { Store } from "../components/models";

const apiConfig: APIConfig = {
    log: (level: number, ...args: any[]) => { },
    lat: 0,
    lon: 0,
    apiUrl: "https://damogoapi.damogo.co.kr/",
}

describe("Typechecking backend APIs", () => {
    let storesPromise: Promise<Store[]> = Promise.reject();
    beforeAll(() => {
        storesPromise = testableGetStores(true, {}, "", apiConfig);
    })
    test("damogo_cust/store/get_stores", async () => {
        // Don't filter stores. Need to check that all stores returned are of correct type
        await storesPromise;
    });
    test("damogo_cust/store/get_store_info", async () => {
        const stores = await storesPromise;
        await Promise.all(stores.map((store) => testableGetStoreOffers(store.store_id, apiConfig)));
    })
})