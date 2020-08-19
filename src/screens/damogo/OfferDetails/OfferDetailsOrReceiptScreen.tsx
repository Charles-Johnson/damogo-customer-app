import React from 'react'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {RouteProp} from '@react-navigation/native'
import OfferDetailsContainerGL from './OfferDetailsContainerGL'
import OfferReceiptContainer from './OfferReceiptContainer'

type Props = {
  navigation: OfferDetailNavigation
  route: OfferDetailRoute
}

export type OfferDetailRoute = RouteProp<MainStackParamList, 'OfferDetail'>

export type OfferDetailNavigation = StackNavigationProp<
  MainStackParamList,
  'OfferDetail'
>
function OfferDetailsOrReceiptScreen(props: Props) {
  if (props.route.params.type === 'BROWSE') {
    return (
      <OfferDetailsContainerGL
        {...props}
        navigationParams={props.route.params}
      />
    )
  }
  return (
    <OfferReceiptContainer {...props} navigationParams={props.route.params} />
  )
}

export default OfferDetailsOrReceiptScreen
