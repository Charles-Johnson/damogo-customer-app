import {gql} from '@apollo/client'
import {PRICE_FRAGMENT} from './price'
import {PICK_UP_TIME_FRAGMENT} from './pickUpTime'

export const OFFER_FRAGMENT = gql`
  fragment OfferFields on Offer {
    storeId
    productId
    count
    image
    name
    unit
    description
    count
    price {
      ...PriceFields
    }
    pickupTime {
      ...PickupTimeFields
    }
  }
  ${PRICE_FRAGMENT}
  ${PICK_UP_TIME_FRAGMENT}
`
