import React from 'react'
import {Text, TextStyle} from 'react-native'

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'

import Config from 'src/config/Config'
import Styles from 'src/config/Styles'

// For MainStack
import {SideDrawer} from 'src/screens/shared/SideDrawerScreen' // MainDrawer

// For DamogoNav
import AllStoresList from 'src/screens/damogo/AllStoresList'
import StoresMap from 'src/screens/damogo/StoresMap'
import AllFavorites from 'src/screens/damogo/AllFavoritesScreen'
import AllReceipts from 'src/screens/damogo/AllReceiptsScreen'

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

export type DamogoTabNavParamList = {
  AllStoresList: {}
  StoresMap: {}
  AllFavorites: {}
  AllReceipts: {}
  More: {}
}
const TabNav = createBottomTabNavigator<DamogoTabNavParamList>()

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
      tabBarIcon: ({focused, color}): JSX.Element => {
        switch (route.name) {
          case 'AllStoresList':
            return (
              <>
                {focused ? <StoreListActive /> : <StoreListInactive />}
                <Text style={getStyle(color)}>{Config.i18n('listTab')}</Text>
              </>
            )
          case 'StoresMap':
            return (
              <>
                {focused ? <MapActive /> : <MapInactive />}
                <Text style={getStyle(color)}>{Config.i18n('mapTab')}</Text>
              </>
            )
          case 'AllFavorites':
            return (
              <>
                {focused ? <FavouriteActive /> : <FavouriteInactive />}
                <Text style={getStyle(color)}>{Config.i18n('likeTab')}</Text>
              </>
            )
          case 'AllReceipts':
            return (
              <>
                {focused ? <StoreActive /> : <StoreInactive />}
                <Text style={getStyle(color)}>
                  {Config.i18n('purchaseTab')}
                </Text>
              </>
            )
          case 'More':
            return (
              <>
                <MoreIcon />
                <Text style={getStyle(color)}>{Config.i18n('moreTitle')}</Text>
              </>
            )
        }
      }
    })}>
    <TabNav.Screen name="AllStoresList" component={AllStoresList} />
    <TabNav.Screen name="StoresMap" component={StoresMap} />
    <TabNav.Screen name="AllFavorites" component={AllFavorites} />
    <TabNav.Screen name="AllReceipts" component={AllReceipts} />
    <TabNav.Screen name="More" component={SideDrawer} />
  </TabNav.Navigator>
)
export default DamogoNav

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color
})
