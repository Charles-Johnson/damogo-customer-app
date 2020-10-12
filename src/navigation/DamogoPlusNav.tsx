import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

// For DamogoPlusNav
import FreeItemsScreen from 'src/screens/damogoplus/FreeItems'
import PaidItemsScreen from 'src/screens/damogoplus/PaidItems'
import MessagesScreen from 'src/screens/damogoplus/Messages'
import ItemsListScreen from 'src/screens/damogoplus/ItemsList'
import DGPMapScreen from 'src/screens/damogoplus/DGPMap'

import MyTabBar from './components/DamogoPlusCustomNav'

export type DamogoPlusTabNavParamList = {
  FreeItemsScreen: {}
  PaidItemsScreen: {}
  MessagesScreen: {}
  ItemsListScreen: {}
  DGPMapScreen: {}
  ShareItemsIcon: {}
}

const TabNav = createBottomTabNavigator<DamogoPlusTabNavParamList>()

const DamogoPlusNav = () => (
  <TabNav.Navigator tabBar={props => <MyTabBar {...props} />}>
    <TabNav.Screen name="FreeItemsScreen" component={FreeItemsScreen} />
    <TabNav.Screen name="PaidItemsScreen" component={PaidItemsScreen} />
    <TabNav.Screen name="ShareItemsIcon" component={() => null} />
    <TabNav.Screen name="MessagesScreen" component={MessagesScreen} />
    <TabNav.Screen name="ItemsListScreen" component={ItemsListScreen} />
    <TabNav.Screen
      name="DGPMapScreen"
      component={DGPMapScreen}
      options={{
        tabBarVisible: false
      }}
    />
  </TabNav.Navigator>
)
export default DamogoPlusNav
