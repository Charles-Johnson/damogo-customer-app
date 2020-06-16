import React, {ReactElement} from 'react'
import {View, StyleSheet} from 'react-native'
import Styles from 'src/config/Styles'
type Props = {
  children: ReactElement | ReactElement[]
  innerContentWidth?: string | number
  topBgColor: string
  bottomBgColor: string
}
const SplitBackground = (props: Props) => {
  const {children, innerContentWidth, topBgColor, bottomBgColor} = props
  return (
    <View style={styles.container}>
      <View style={[styles.topBg, {backgroundColor: topBgColor}]} />
      <View style={[styles.bottomBg, {backgroundColor: bottomBgColor}]} />
      <View
        style={{
          width: innerContentWidth || Styles.common.innerContentWidth
        }}>
        {children}
      </View>
    </View>
  )
}
export default SplitBackground

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center'
  },
  topBg: {
    backgroundColor: Styles.colors.medBlue1,
    position: 'absolute',
    top: 0,
    bottom: '50%',
    left: 0,
    right: 0
  },
  bottomBg: {
    backgroundColor: Styles.colors.lightGreyBackground,
    position: 'absolute',
    top: '50%',
    bottom: 0,
    left: 0,
    right: 0
  }
})
