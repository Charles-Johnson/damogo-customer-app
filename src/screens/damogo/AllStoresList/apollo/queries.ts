import {gql} from 'apollo-boost'
import {STORE_MAIN_FRAGMENT} from 'src/apollo/fragments'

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
export const STORES_QUERY = gql`
  query storesQuery($parameters: StoresParameters!) {
    stores(parameters: $parameters) {
      ...StoreMainFields
    }
  }
  ${STORE_MAIN_FRAGMENT}
`
