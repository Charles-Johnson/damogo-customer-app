import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

// For DamogoPlusNav
import FreeItemsScreen from 'src/screens/damogoplus/FreeItems'
import PaidItemsScreen from 'src/screens/damogoplus/PaidItems'
import MessagesScreen from 'src/screens/damogoplus/Messages'
import ItemsListScreen from 'src/screens/damogoplus/ItemsList'

import MyTabBar from './components/DamogoPlusCustomNav'
import ShareItemsScreen from 'src/screens/damogoplus/ShareItems'

export type DamogoPlusTabNavParamList = {
  FreeItemsScreen: {}
  PaidItemsScreen: {}
  ShareItemsScreen: {
    itemType: 'FOOD' | 'NONFOOD'
  }
  MessagesScreen: {}
  ItemsListScreen: {}
}

const TabNav = createBottomTabNavigator<DamogoPlusTabNavParamList>()

const DamogoPlusNav = () => (
  <TabNav.Navigator tabBar={props => <MyTabBar {...props} />}>
    <TabNav.Screen name="FreeItemsScreen" component={FreeItemsScreen} />
    <TabNav.Screen name="PaidItemsScreen" component={PaidItemsScreen} />
    <TabNav.Screen name="ShareItemsScreen" component={ShareItemsScreen} />
    <TabNav.Screen name="MessagesScreen" component={MessagesScreen} />
    <TabNav.Screen name="ItemsListScreen" component={ItemsListScreen} />
  </TabNav.Navigator>
)
export default DamogoPlusNav
