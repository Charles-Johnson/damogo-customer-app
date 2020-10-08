import {toNumber} from 'src/utils/numberUtils'
import {version} from 'src/../build.json'
import Config, {StorageFilters} from 'src/config/Config'
import {NearbyStoresQueryVariables} from 'src/apollo/generated'

function getStoreParameters() {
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

export default getStoreParameters
