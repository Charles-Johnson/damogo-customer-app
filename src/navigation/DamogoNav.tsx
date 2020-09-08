import React from 'react'
import {Text, TextStyle} from 'react-native'

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Config from 'src/config/Config'
import Styles from 'src/config/Styles'

// For DamogoNav
import AllStoresList from 'src/screens/damogo/AllStoresList'
import StoresMap from 'src/screens/damogo/StoresMap'
import AllFavorites from 'src/screens/damogo/AllFavoritesScreen'
import AllReceipts from 'src/screens/damogo/AllReceiptsScreen'

import {ListItemIcon, HeartIcon, StoreIcon} from 'src/components/svg/bottomnav'

import {MapIcon} from 'src/components/svg/bottomnav'
export type DamogoTabNavParamList = {
  AllStoresList: {}
  StoresMap: {}
  AllFavorites: {}
  AllReceipts: {}
}
const TabNav = createBottomTabNavigator<DamogoTabNavParamList>()
const {activeIcon, inActiveIconLighter} = Styles.common.icons

const DamogoNav = () => (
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
          case 'AllStoresList':
            return (
              <>
                <ListItemIcon
                  fill={focused ? activeIcon : inActiveIconLighter}
                />
                <Text style={getStyle(color)}>{Config.i18n('listTab')}</Text>
              </>
            )
          case 'StoresMap':
            return (
              <>
                <MapIcon fill={focused ? activeIcon : inActiveIconLighter} />
                <Text style={getStyle(color)}>{Config.i18n('mapTab')}</Text>
              </>
            )
          case 'AllFavorites':
            return (
              <>
                <HeartIcon fill={focused ? activeIcon : inActiveIconLighter} />
                <Text style={getStyle(color)}>{Config.i18n('likeTab')}</Text>
              </>
            )
          case 'AllReceipts':
            return (
              <>
                <StoreIcon fill={focused ? activeIcon : inActiveIconLighter} />
                <Text style={getStyle(color)}>
                  {Config.i18n('purchaseTab')}
                </Text>
              </>
            )
        }
      }
    })}>
    <TabNav.Screen name="AllStoresList" component={AllStoresList} />
    <TabNav.Screen name="StoresMap" component={StoresMap} />
    <TabNav.Screen name="AllFavorites" component={AllFavorites} />
    <TabNav.Screen name="AllReceipts" component={AllReceipts} />
  </TabNav.Navigator>
)
export default DamogoNav

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  marginTop: 3,
  color
})
