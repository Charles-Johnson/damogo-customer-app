import {gql} from 'apollo-boost'

const OFFER_STATS_FRAGMENT = gql`
  fragment UnsoldOfferStatsFields on OfferStats {
    unsoldOfferStats {
      cheapestPrice {
        sale
        original
      }
      count
      pickupTimeRange {
        start {
          minute
          hour
        }
        end {
          minute
          hour
        }
      }
    }
  }
`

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
    ...UnsoldOfferStatsFields
  }
  ${OFFER_STATS_FRAGMENT}
`
