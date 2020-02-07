import "isomorphic-fetch";
import { testableGetStores, APIConfig } from '../components/services/TestableApiConn';

const apiConfig: APIConfig = {
    log: (level: number, ...args: any[]) => { },
    lat: 0,
    lon: 0,
    apiUrl: "https://damogoapi.damogo.co.kr/",
}

describe("Typechecking backend APIs", () => {
    test("damogo_cust/store/get_stores", async () => {
        // Don't filter stores. Need to check that all stores returned are of correct type
        await testableGetStores(true, {}, "", apiConfig)
    });
})