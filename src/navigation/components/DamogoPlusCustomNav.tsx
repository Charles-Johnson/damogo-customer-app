import React, {useState} from 'react'
import {View, Text, TouchableOpacity, TextStyle, StyleSheet} from 'react-native'
import {BottomTabBarProps} from '@react-navigation/bottom-tabs'
import {useSafeArea} from 'react-native-safe-area-context'

import {
  FreeItemsIcon,
  PaidItemsIcon,
  MessageIcon,
  ListItemIcon,
  ShareItemsIcon
} from 'src/components/svg/bottomnav'
import Styles from 'src/config/Styles'
import {NavigationState, PartialState, Route} from '@react-navigation/native'
import ShareItemsModal from './ShareItemsModal'
import {DamogoPlusRoute} from '../screenProps'

const {iconActive, iconInactive} = Styles.colors

function MyTabBar({state, descriptors, navigation}: BottomTabBarProps) {
  const {bottom} = useSafeArea()
  const [showModal, setShowModal] = useState(false)
  return (
    <View
      style={[
        styles.bottomNavigatior,
        {paddingBottom: bottom / 2, position: 'relative'}
      ]}>
      {showModal && (
        <ShareItemsModal
          onClose={() => setShowModal(false)}
          navigation={navigation}
        />
      )}
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key]
        const isFocused = state.index === index

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true
          })

          if ((route.name as DamogoPlusRoute) === 'ShareItemsIcon') {
            setShowModal(s => !s)
          } else if (!isFocused && !event.defaultPrevented) {
            setShowModal(false)
            navigation.navigate(route.name)
          }
        }

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key
          })
        }

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityStates={isFocused ? ['selected'] : []}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}>
            {getTabBarIcon({
              focused: isFocused,
              color: isFocused
                ? Styles.colors.blueMedMain
                : Styles.colors.greyMed3,
              route: route
            })}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
export default MyTabBar

const getTabBarIcon = ({
  focused,
  color,
  route
}: {
  focused: boolean
  color: string
  route: Route<string> & {
    state?: NavigationState | PartialState<NavigationState> | undefined
  }
}): JSX.Element => {
  switch (route.name as DamogoPlusRoute) {
    case 'FreeItemsScreen':
      return (
        <View style={styles.tabIconWrapper}>
          <FreeItemsIcon fill={focused ? iconActive : iconInactive} />
          <Text style={getStyle(color)}>Gratis</Text>
        </View>
      )
    case 'PaidItemsScreen':
      return (
        <View style={styles.tabIconWrapper}>
          <PaidItemsIcon fill={focused ? iconActive : iconInactive} />
          <Text style={getStyle(color)}>Berbayar</Text>
        </View>
      )
    case 'ShareItemsIcon':
      return (
        <View style={styles.shareItemContainer}>
          <ShareItemsIcon />
          <Text style={[getStyle(color)]}>Bagikan</Text>
        </View>
      )
    case 'MessagesScreen':
      return (
        <View style={styles.tabIconWrapper}>
          <MessageIcon fill={focused ? iconActive : iconInactive} />
          <Text style={getStyle(color)}>Obrolan</Text>
        </View>
      )
    case 'ItemsListScreen':
      return (
        <View style={styles.tabIconWrapper}>
          <ListItemIcon fill={focused ? iconActive : iconInactive} />
          <Text style={getStyle(color)}>Daftar</Text>
        </View>
      )
    default:
      return <View />
  }
}

const getStyle = (color: string): TextStyle => ({
  fontWeight: 'bold',
  fontSize: 10,
  color,
  marginTop: 3
})

const styles = StyleSheet.create({
  shareItemContainer: {
    alignItems: 'center',
    transform: [{translateY: -12}],
    marginTop: -12
  },
  tabIconWrapper: {
    alignItems: 'center'
  },
  bottomNavigatior: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    ...Styles.common.dropShadowShallow
  }
})
