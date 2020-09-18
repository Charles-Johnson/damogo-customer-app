import React from 'react'
import {Text, TextStyle, View, StyleSheet} from 'react-native'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Styles from 'src/config/Styles'

// For DamogoPlusNav
import FreeItemsScreen from 'src/screens/damogoplus/FreeItems'
import PaidItemsScreen from 'src/screens/damogoplus/PaidItems'
import ShareItemsScreen from 'src/screens/damogoplus/ShareItems'
import MessagesScreen from 'src/screens/damogoplus/Messages'
import ItemsListScreen from 'src/screens/damogoplus/ItemsList'
import DGPMapScreen from 'src/screens/damogoplus/DGPMap'

import {
  FreeItemsIcon,
  PaidItemsIcon,
  MessageIcon,
  ListItemIcon,
  ShareItemsIcon
} from 'src/components/svg/bottomnav'

export type DamogoPlusTabNavParamList = {
  FreeItemsScreen: {}
  PaidItemsScreen: {}
  ShareItemsScreen: {}
  MessagesScreen: {}
  ItemsListScreen: {}
  DGPMapScreen: {}
}

const {iconActive, iconInactive} = Styles.colors

const TabNav = createBottomTabNavigator<DamogoPlusTabNavParamList>()

const DamogoPlusNav = () => (
  <TabNav.Navigator
    tabBarOptions={{
      activeTintColor: Styles.colors.blueMedMain,
      inactiveTintColor: Styles.colors.greyMed3,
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
                <FreeItemsIcon fill={focused ? iconActive : iconInactive} />
                <Text style={getStyle(color)}>Gratis</Text>
              </>
            )
          case 'PaidItemsScreen':
            return (
              <>
                <PaidItemsIcon fill={focused ? iconActive : iconInactive} />
                <Text style={getStyle(color)}>Berbayar</Text>
              </>
            )
          case 'ShareItemsScreen':
            return (
              <View style={styles.shareItemContainer}>
                <ShareItemsIcon />
                <Text style={[getStyle(color)]}>Bagikan</Text>
              </View>
            )
          case 'MessagesScreen':
            return (
              <>
                <MessageIcon fill={focused ? iconActive : iconInactive} />
                <Text style={getStyle(color)}>Obrolan</Text>
              </>
            )
          case 'ItemsListScreen':
            return (
              <>
                <ListItemIcon fill={focused ? iconActive : iconInactive} />
                <Text style={getStyle(color)}>Daftar</Text>
              </>
            )
          case 'DGPMapScreen':
            return (
              <>
                {/* <MoreIcon /> */}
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

const styles = StyleSheet.create({
  shareItemContainer: {
    alignItems: 'center',
    transform: [{translateY: -16}]
  }
})
