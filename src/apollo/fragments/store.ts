import {gql} from 'apollo-boost'
import {PRICE_FRAGMENT} from './price'
import {PICK_UP_TIME_FRAGMENT} from './pickUpTime'
import {OFFER_FRAGMENT} from './offer'

export const STORE_FRAGMENT = gql`
  fragment StoreFields on Store {
    id
    category
    openDays
    neighborhoodIds
    favoriteCount
    name {
      latin
      korean
    }
    location {
      latitude
      longitude
    }
    images {
      logo
      background
    }
    country {
      id
      cca2
      pilot
    }
    unsoldOfferStats {
      count
      cheapestPrice {
        ...PriceFields
      }
      pickupTimeRange {
        ...PickupTimeFields
      }
    }
    unsoldOffers {
      ...OfferFields
    }
    soldoutOffers {
      ...OfferFields
    }
    reservedOffers {
      ...OfferFields
    }
  }
  ${PRICE_FRAGMENT}
  ${PICK_UP_TIME_FRAGMENT}
  ${OFFER_FRAGMENT}
`
