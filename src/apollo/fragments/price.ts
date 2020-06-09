import {gql} from 'apollo-boost'

export const PRICE_FRAGMENT = gql`
  fragment PriceFields on Price {
    original
    sale
  }
`
