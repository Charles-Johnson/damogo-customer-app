import {gql} from 'apollo-boost'

const OFFER_FRAGMENT = gql`
  fragment OfferFields on Offer {
    storeId
    productId
    price
    count
    image
    pickupTime
    name
    unit
    description
  }
`
export default OFFER_FRAGMENT
