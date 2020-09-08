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
}

const {activeIcon, inActiveIcon} = Styles.common.icons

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
      tabBarIcon: ({focused, color}): JSX.Element | undefined => {
        switch (route.name) {
          case 'FreeItemsScreen':
            return (
              <>
                <FreeItemsIcon fill={focused ? activeIcon : inActiveIcon} />
                <Text style={getStyle(color)}>Gratis</Text>
              </>
            )
          case 'PaidItemsScreen':
            return (
              <>
                <PaidItemsIcon fill={focused ? activeIcon : inActiveIcon} />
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
                <MessageIcon fill={focused ? activeIcon : inActiveIcon} />
                <Text style={getStyle(color)}>Obrolan</Text>
              </>
            )
          case 'ItemsListScreen':
            return (
              <>
                <ListItemIcon fill={focused ? activeIcon : inActiveIcon} />
                <Text style={getStyle(color)}>Daftar</Text>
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
