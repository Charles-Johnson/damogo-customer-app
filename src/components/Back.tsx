import React from 'react'
import {TouchableOpacity, StyleSheet, View, ViewStyle} from 'react-native'
///@ts-ignore
import BackIcon from '../../assets/svgs/arrow-left.svg'

import Styles from '../config/Styles'
type Props = {
  navigation: {
    goBack: () => void
  }
  containerStyles?: ViewStyle
}
const Back = (props: Props) => {
  const {containerStyles, navigation} = props

  return (
    <View style={[styles.container, containerStyles]}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <BackIcon />
      </TouchableOpacity>
    </View>
  )
}
export default Back

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    margin: 20,
    marginBottom: 0
  },
  textCreamyWhite: {
    fontFamily: Styles.fonts.awesomeSolid,
    fontSize: 25,
    color: Styles.colors.medBlue1,
    alignSelf: 'flex-start'
  }
})
