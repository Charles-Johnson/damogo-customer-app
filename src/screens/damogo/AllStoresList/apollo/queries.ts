import {gql} from 'apollo-boost'

export const NEIGHBORHOODS_QUERY = gql`
  query neighborhoodsQuery {
    neighborhoods {
      id
      name {
        latin
        korean
      }
    }
  }
`
export const STORE_QUERY = gql`
  query storeQuery($parameters: StoresParameters!) {
    stores(parameters: $parameters) {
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
  }
`
