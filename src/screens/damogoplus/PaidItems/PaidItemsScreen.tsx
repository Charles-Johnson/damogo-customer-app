import React from 'react'
import PaidItems from './components/PaidItems'
import {CompositeNavigationProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {DamogoPlusTabNavParamList, MainStackParamList} from 'src/navigation'
import {StackNavigationProp} from '@react-navigation/stack'

export type FakeDataObject = {
  uploader: string
  ratingDetails: {
    rate: number
    rateCount: number
  }
  distance: string
  price: string
  favCount: number
  imagePath: string
  itemName: string
}
const data: FakeDataObject[] = [
  {
    uploader: 'Lin Hwang',
    itemName: 'Kipas Angin',
    ratingDetails: {
      rate: 4,
      rateCount: 3
    },
    distance: '1.2km',
    imagePath:
      'images/damogo_store/bba8dee043243c7afd6178b4e247001dda4fcbca.jpg',
    price: '10.000',
    favCount: 2
  },
  {
    uploader: 'François MERCADAL',
    itemName: 'Kipas Angin',
    ratingDetails: {
      rate: 4,
      rateCount: 3
    },
    distance: '1.2km',
    imagePath:
      'images/damogo_store/a02a0683a92a6f5c7796178fd10e923305f85cea.jpg',
    price: '10.000',
    favCount: 2
  },
  {
    uploader: 'Muhammad Farras',
    itemName: 'Kipas Angin',
    ratingDetails: {
      rate: 4,
      rateCount: 3
    },
    distance: '1.2km',
    imagePath:
      'images/damogo_store/a1eae0371d0513ca1d611f2455dfe4260145ada8.jpg',
    price: '10.000',
    favCount: 2
  },
  {
    uploader: 'Charles Johnson',
    itemName: 'Kipas Angin',
    ratingDetails: {
      rate: 4,
      rateCount: 3
    },
    distance: '1.2km',
    imagePath:
      'images/damogo_store/ef7167d3c1d29146dbfbc7a7ab14039729bb3efc.jpg',
    price: '10.000',
    favCount: 2
  },
  {
    uploader: 'Ilya Kim',
    itemName: 'Kipas Angin',
    ratingDetails: {
      rate: 4,
      rateCount: 3
    },
    distance: '1.2km',
    imagePath:
      'images/damogo_store/74fb31c67be092da326f5398f1104135f8af0826.jpg',
    price: '10.000',
    favCount: 2
  },
  {
    uploader: 'Vladimir Kim',
    itemName: 'Kipas Angin',
    ratingDetails: {
      rate: 4,
      rateCount: 3
    },
    distance: '1.2km',
    imagePath:
      'images/damogo_store/93015922562576f2cd709658fd960c64796ea4ab.jpg',
    price: '10.000',
    favCount: 2
  }
]
export type FreeItemsScreenNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<DamogoPlusTabNavParamList, 'PaidItemsScreen'>,
  StackNavigationProp<MainStackParamList>
>
type Props = {
  navigation: FreeItemsScreenNavigation
}
const PaidItemsScreen = ({navigation}: Props) => {
  // API fetching is done in this component and result data is passed to presentation component

  return <PaidItems data={data} navigation={navigation} />
}

export default PaidItemsScreen
