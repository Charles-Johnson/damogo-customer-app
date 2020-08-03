import {gql} from '@apollo/client'

export const PRICE_FRAGMENT = gql`
  fragment PriceFields on Price {
    original
    sale
  }
`
