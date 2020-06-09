import {gql} from 'apollo-boost'
import {STORE_ALL_FRAGMENT} from 'src/apollo/fragments'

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
  query storeQuery($id: Int!) {
    stores(id: $id) {
      ...StoreAllFields
    }
  }
  ${STORE_ALL_FRAGMENT}
`
