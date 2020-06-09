import {gql} from 'apollo-boost'

export const PICK_UP_TIME_FRAGMENT = gql`
  fragment PickupTimeFields on PickupTime {
    start {
      hour
      minute
    }
    end {
      hour
      minute
    }
  }
`
