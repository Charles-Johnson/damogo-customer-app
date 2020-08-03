import {gql} from '@apollo/client'
import {PRICE_FRAGMENT} from './price'
import {PICK_UP_TIME_FRAGMENT} from './pickUpTime'
import {OFFER_FRAGMENT} from './offer'

export const STORE_MAIN_FRAGMENT = gql`
  fragment StoreMainFields on Store {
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
    availableOfferStats {
      count
      cheapestPrice {
        ...PriceFields
      }
      pickupSchedule {
        ...PickupTimeFields
      }
    }
  }
  ${PRICE_FRAGMENT}
  ${PICK_UP_TIME_FRAGMENT}
`
export const STORE_ALL_FRAGMENT = gql`
  fragment StoreAllFields on Store {
    ...StoreMainFields
    postalAddress
    phoneNumber
    websiteOrSnsUrl
    description
    availableOffers {
      ...OfferFields
    }
    soldoutOffers {
      ...OfferFields
    }
    reservedOffers {
      ...OfferFields
    }
  }
  ${STORE_MAIN_FRAGMENT}
  ${OFFER_FRAGMENT}
`
