import {NextPickupTime, Store} from 'src/apollo/generated'
import moment from 'moment-timezone'
require('moment/locale/ko.js') // `import`ing doesn't work
require('moment/locale/id.js')
import {toNumber} from 'src/utils/numberUtils'
import {version} from 'src/../build.json'
import Config, {StorageFilters} from 'src/config/Config'
import {NearbyStoresQueryVariables} from 'src/apollo/generated'
import {toArray} from 'src/utils'

export const getStoreParameters = () => {
  const storeFilters = JSON.parse(Config.storeFilters) as StorageFilters

  const parameters: NearbyStoresQueryVariables['parameters'] = {
    appVersion: {
      major: toNumber(version.major),
      minor: toNumber(version.minor),
      patch: toNumber(version.maintenance)
    },
    storeCategories: storeFilters.storesEnabled,
    location: {
      longitude: Config.lon,
      latitude: Config.lat
    },
    onlyWithOffers: storeFilters.showAvailableOnly
  }
  return parameters
}

export const displayOpeningTime = (
  nextPickupTime: NextPickupTime | undefined | null,
  category: Store['category']
) => {
  const timeRange = nextPickupTime
    ? (() => {
        moment.locale(Config.lang)
        const {start, end} = nextPickupTime
        const startDate = moment(start)
        const endDate = moment(end)
        const now = moment()
        const addEndTimeAndCustomise = (s: string) =>
          (s + Config.i18n('timeIntervalSeparator') + endDate.format('LT'))
            .replace(/:00/g, Config.lang === 'ko' ? '시' : '')
            .replace(/:/g, Config.lang === 'ko' ? '시' : ':')
        return now < startDate
          ? addEndTimeAndCustomise(startDate.calendar())
          : now < endDate
          ? addEndTimeAndCustomise(Config.i18n('now'))
          : Config.i18n('justMissedPickup')
      })()
    : ''

  return category === 'SHARER' ? Config.i18n('whatsappSharer') : timeRange
}

export const displayStoreName = (name: Store['name']): string => {
  if (Config.lang === 'ko') {
    return name.korean || name.latin || ''
  } else {
    return name.latin || name.korean || ''
  }
}

export const filterStores = (stores: Store[] | []): Store[] | [] => {
  const storeArr = toArray(stores)
  const storesWithOffers = []
  const storesWithoutOffers = []

  for (let index = 0; index < storeArr.length; index++) {
    const element: Store = storeArr[index]
    if (element.availableOfferStats && element.availableOfferStats.count > 0) {
      storesWithOffers.push(element)
    } else {
      storesWithoutOffers.push(element)
    }
  }

  const storesFiltered = [...storesWithOffers, ...storesWithoutOffers]

  return storesFiltered
}

const storeUtils = {
  getStoreParameters,
  displayOpeningTime,
  displayStoreName,
  filterStores
}

export default storeUtils
