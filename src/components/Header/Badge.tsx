import React from 'react'
import {StyleSheet, Text, Animated} from 'react-native'
import Styles from 'src/config/Styles'

interface iProps {
  badgeCount: number
}
const MAXSCALE_XY = 4
const ORIGINAL_SIZE = 1
const Badge = ({badgeCount}: iProps) => {
  const [xyVal] = React.useState(new Animated.Value(ORIGINAL_SIZE))
  React.useEffect(() => {
    Animated.spring(xyVal, {
      toValue: MAXSCALE_XY,
      useNativeDriver: true
    }).start(() => {
      Animated.spring(xyVal, {
        toValue: ORIGINAL_SIZE,
        useNativeDriver: true
      }).start()
    })
  }, [])
  return (
    <Animated.View
      style={[
        styles.badge,
        badgeCount > 9 && styles.badgeLarge,
        {transform: [{scaleX: xyVal}, {scaleY: xyVal}]}
      ]}>
      <Text
        style={[
          {color: Styles.colors.textWhiteCreamy},
          badgeCount > 9 && {fontSize: 12}
        ]}>
        {badgeCount}
      </Text>
    </Animated.View>
  )
}
export default Badge
const styles = StyleSheet.create({
  inIconText: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25,
    color: Styles.colors.textWhiteCreamy
  },
  iconBtn: {
    height: '100%',
    width: 60,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badge: {
    position: 'absolute',
    top: '10%',
    right: 7,
    width: 16,
    height: 16,
    borderRadius: 10,
    backgroundColor: Styles.colors.redOrangeBright,
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badgeLarge: {
    top: '5%',
    right: 7,
    width: 20,
    height: 20,
    borderRadius: 12
  }
})
