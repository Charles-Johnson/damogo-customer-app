import { Store } from '../components/models';
import lang, { SimpleKey, ArrayKey } from '../components/common/Lang';

const i18nConfig = {
    i18n: (key: SimpleKey) => lang.en[key],
    i18nArray: (key: ArrayKey) => lang.en[key],
}

describe('Store', () => {
    let store: Store;
    beforeAll(() => {
        store = new Store({
            image_path: 'https://some.image.com',
            open_hours: '0-2,17-24',
            open_days: '12356',
            num_favorites: 0,
            phone_num: '0123456789',
            offer_qty: 0,
            lat: 0,
            lon: 0,
            store_id: 0,
            postal_address: "Postal Address",
            store_name: "Store Name"
        }, { lat: 0, lon: 0 }, true);
    });
    test('Before store opens that day', () => {
        expect(store.displayOpeningTime(i18nConfig, new Date(0, 0, 1, 12, 30))).toBe('Today 5pm - 2am');
    })
});