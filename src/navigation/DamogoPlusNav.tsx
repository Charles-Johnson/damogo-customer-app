import React from 'react'
import {Text, TextStyle} from 'react-native'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Styles from 'src/config/Styles'

// For DamogoPlusNav
import FreeItemsScreen from 'src/screens/damogoplus/FreeItems'
import PaidItemsScreen from 'src/screens/damogoplus/PaidItems'
import ShareItemsScreen from 'src/screens/damogoplus/ShareItems'
import MessagesScreen from 'src/screens/damogoplus/Messages'
import ItemsListScreen from 'src/screens/damogoplus/ItemsList'
import DGPMapScreen from 'src/screens/damogoplus/DGPMap'

// import codePush from 'react-native-code-push'
import StoreListActive from 'assets/svgs/stores-list-fill.svg'
import StoreListInactive from 'assets/svgs/stores-list-line.svg'
import FavouriteActive from 'assets/svgs/heart-fill.svg'
import FavouriteInactive from 'assets/svgs/heart-line.svg'
import MapActive from 'assets/svgs//map-pin-fill.svg'
import MapInactive from 'assets/svgs/map-pin-line.svg'
import StoreActive from 'assets/svgs/store-fill.svg'
import StoreInactive from 'assets/svgs/store-line.svg'
import MoreIcon from 'assets/svgs/more-fill.svg'

export type DamogoPlusTabNavParamList = {
  FreeItemsScreen: {}
  PaidItemsScreen: {}
  ShareItemsScreen: {}
  MessagesScreen: {}
  ItemsListScreen: {}
  DGPMapScreen: {}
}
const TabNav = createBottomTabNavigator<DamogoPlusTabNavParamList>()

const DamogoPlusNav = () => (
  <TabNav.Navigator
    tabBarOptions={{
      activeTintColor: Styles.colors.medBlue1,
      inactiveTintColor: Styles.colors.midGrey4,
      showLabel: false,
      tabStyle: {
        justifyContent: 'center',
        alignItems: 'center'
      }
    }}
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color}): JSX.Element => {
        switch (route.name) {
          case 'FreeItemsScreen':
            return (
              <>
                {focused ? <StoreListActive /> : <StoreListInactive />}
                <Text style={getStyle(color)}>Gratis</Text>
              </>
            )
          case 'PaidItemsScreen':
            return (
              <>
                {focused ? <MapActive /> : <MapInactive />}
                <Text style={getStyle(color)}>Berbayar</Text>
              </>
            )
          case 'ShareItemsScreen':
            return (
              <>
                {focused ? <FavouriteActive /> : <FavouriteInactive />}
                <Text style={getStyle(color)}>Bagikan</Text>
              </>
            )
          case 'MessagesScreen':
            return (
              <>
                {focused ? <StoreActive /> : <StoreInactive />}
                <Text style={getStyle(color)}>Obrolan</Text>
              </>
            )
          case 'ItemsListScreen':
            return (
              <>
                <MoreIcon />
                <Text style={getStyle(color)}>Daftar</Text>
              </>
            )
          case 'DGPMapScreen':
            return (
              <>
                <MoreIcon />
                <Text style={getStyle(color)}>Map</Text>
              </>
            )
        }
      }
    })}>
    <TabNav.Screen name="FreeItemsScreen" component={FreeItemsScreen} />
    <TabNav.Screen name="PaidItemsScreen" component={PaidItemsScreen} />
    <TabNav.Screen name="ShareItemsScreen" component={ShareItemsScreen} />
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

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
