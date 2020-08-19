import React from 'react'
import {MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'
import {RouteProp} from '@react-navigation/native'
import OfferDetailsScreenGL from './OfferDetailsScreenGL'
import {View, Text} from 'react-native'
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
      <OfferDetailsScreenGL {...props} navigationParams={props.route.params} />
    )
  } else {
    return (
      <View>
        <Text>Reciept</Text>
      </View>
    )
  }
}

export default OfferDetailsOrReceiptScreen
