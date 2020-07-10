import {Store} from '../src/damogo-models'
import {displayScheduledTime} from '../src/damogo-models/Store'
import lang, {SimpleKey, ArrayKey} from '../src/config/Lang'

const i18nConfig = {
  i18n: (key: SimpleKey) => lang.en[key],
  i18nArray: (key: ArrayKey) => lang.en[key]
}

const testData = {
  image_path: 'https://example.com/image.jpg',
  open_hours: '17-2',
  open_days: '1256',
  num_favorites: 0,
  phone_num: '0123456789',
  offer_qty: 0,
  lat: 0,
  lon: 0,
  store_id: 0,
  postal_address: 'Postal Address',
  store_name: 'Store Name',
  cca2: 'KR',
  pilot: 'false',
  logo_path: 'https://example.com/logo.jpg',
  store_type: 'BAKE',
  damogo_commission: 0.15
}

const storeByHour = new Store(testData, {lat: 0, lon: 0})

const storeByHourAndMinute = new Store(
  {
    ...testData,
    open_hours: '10:05-18:30',
    open_days: '0234'
  },
  {lat: 0, lon: 0}
)

const storeWithOffer = new Store(
  {
    ...testData,
    discount: 50,
    original_price: 5000,
    sale_price: 2500,
    offer_qty: 1,
    pickup_start_time: '00:00:00',
    pickup_end_time: '12:00:00'
  },
  {lat: 0, lon: 0}
)

const farmStoreWithOffer = new Store(
  {
    ...testData,
    discount: 50,
    original_price: 5000,
    sale_price: 2500,
    offer_qty: 1,
    pickup_start_time: '00:00:00',
    pickup_end_time: '12:00:00',
    last_order_time: '11:45',
    store_type: 'FARM'
  },
  {lat: 0, lon: 0}
)

const farmStoreWithDifferentPickupTime = new Store(
  {
    ...testData,
    discount: 50,
    original_price: 5000,
    sale_price: 2500,
    offer_qty: 1,
    pickup_start_time: '11:00:00',
    pickup_end_time: '01:00:00',
    last_order_time: '11:45',
    store_type: 'FARM'
  },
  {lat: 0, lon: 0}
)

describe('Store', () => {
  test('Before store opens that day', () => {
    expect(
      storeByHour.displayOpeningTime(i18nConfig, new Date(0, 0, 1, 12, 30)) // Monday 12:30pm
    ).toBe('Today 5pm - 2am')
  })
  test('When store next opens tomorrow', () => {
    expect(
      storeByHour.displayOpeningTime(i18nConfig, new Date(0, 0, 4, 10, 15)) // Thursday 10:15am
    ).toBe('Tomorrow 5pm - 2am')
  })
  test('When store next opens on Friday', () => {
    expect(
      storeByHour.displayOpeningTime(i18nConfig, new Date(0, 0, 3, 18, 55)) // Wednesday 6:55 pm
    ).toBe('Fri 5pm - 2am')
  })
  test('When store in currently open', () => {
    expect(
      storeByHour.displayOpeningTime(i18nConfig, new Date(0, 0, 3, 1)) // Wednesday 1am
    ).toBe('Now - 2am')
  })
  test('Displays minutes if open times not on the hour', () => {
    expect(
      storeByHourAndMinute.displayOpeningTime(
        i18nConfig,
        new Date(0, 0, 0, 9, 30) // Sunday 9:30am
      )
    ).toBe('Today 10:05am - 6:30pm')
  })
  test('Ignores open hours if offers are available and goes by pickup time', () => {
    expect(
      storeWithOffer.displayOpeningTime(i18nConfig, new Date(0, 0, 1, 12, 30)) // Monday 12:30pm
    ).toBe('Tomorrow 12am - 12pm')
  })
  test('Displays next day to pickup after last order time', () => {
    const weeklySchedule = farmStoreWithOffer.pickupSchedule(
      farmStoreWithOffer.offerInfo.cheapestOffer
    )
    expect(
      displayScheduledTime(
        weeklySchedule,
        i18nConfig,
        farmStoreWithOffer.last_order_time,
        new Date(0, 0, 0, 12, 30)
      )
    ).toBe('Tue 12am - 12pm')
  })
  test('Displays next day to pickup before last order time', () => {
    const weeklySchedule = farmStoreWithDifferentPickupTime.pickupSchedule(
      farmStoreWithDifferentPickupTime.offerInfo.cheapestOffer
    )
    expect(
      displayScheduledTime(
        weeklySchedule,
        i18nConfig,
        farmStoreWithDifferentPickupTime.last_order_time,
        new Date(0, 0, 0, 11, 30)
      )
    ).toBe('Tomorrow 11am - 1am')
  })
})
