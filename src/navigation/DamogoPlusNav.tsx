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

import FreeItemsIcon from 'src/components/svg/FreeItemsIcon'
import PaidItemsIcon from 'src/components/svg/PaidItemIcon'
import MessageIcon from 'src/components/svg/MessageIcon'
import ListItemIcon from 'src/components/svg/ListItemIcon'
import ShareItemsIcon from 'src/components/svg/ShareItemsIcon'

export type DamogoPlusTabNavParamList = {
  FreeItemsScreen: {}
  PaidItemsScreen: {}
  ShareItemsScreen: {}
  MessagesScreen: {}
  ItemsListScreen: {}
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
                <FreeItemsIcon fill={focused ? '' : '#AAA'} />
                <Text style={getStyle(color)}>Gratis</Text>
              </>
            )
          case 'PaidItemsScreen':
            return (
              <>
                <PaidItemsIcon fill={focused ? '' : '#AAA'} />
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
                <MessageIcon fill={focused ? '' : '#AAA'} />
                <Text style={getStyle(color)}>Obrolan</Text>
              </>
            )
          case 'ItemsListScreen':
            return (
              <>
                <ListItemIcon fill={focused ? '' : '#AAA'} />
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
    transform: [{translateY: -17}]
    // backgroundColor: ''
  }
})
