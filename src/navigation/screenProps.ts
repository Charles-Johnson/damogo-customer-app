import {CompositeNavigationProp, RouteProp} from '@react-navigation/native'
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs'
import {StackNavigationProp} from '@react-navigation/stack'
import {
  MainStackParamList,
  DamogoPlusTabNavParamList,
  DamogoTabNavParamList
} from './index'

export interface MainStackScreenProps<R extends MainStackRoute> {
  navigation: StackNavigationProp<MainStackParamList, R>
  route: RouteProp<MainStackParamList, R>
}
export interface DamogoPlusTabScreenProps<R extends DamogoPlusRoute> {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<DamogoPlusTabNavParamList, R>,
    StackNavigationProp<MainStackParamList>
  >
  route: RouteProp<DamogoPlusTabNavParamList, R>
}
export interface DamogoTabScreenProps<R extends DamogoRoute> {
  navigation: CompositeNavigationProp<
    BottomTabNavigationProp<DamogoTabNavParamList, R>,
    StackNavigationProp<MainStackParamList>
  >
  route: RouteProp<DamogoTabNavParamList, R>
}

export type MainStackRoute =
  | 'Splash'
  | 'Carousel'
  | 'Login'
  | 'Signup'
  | 'DamogoNav'
  | 'HomeScreen'
  | 'StoreOffers'
  | 'StoreCartScreen'
  | 'OfferDetail'
  | 'DGFirstData'
  | 'LocationDistance'
  | 'LinkPhone'
  | 'Profile'
  | 'ShareItemsScreen'

export type DamogoPlusRoute =
  | 'FreeItemsScreen'
  | 'PaidItemsScreen'
  | 'ShareItemsIcon'
  | 'MessagesScreen'
  | 'ItemsListScreen'

export type DamogoRoute =
  | 'AllStoresList'
  | 'StoresMap'
  | 'AllFavorites'
  | 'AllReceipts'
