import React from 'react'
import {View, StyleSheet} from 'react-native'
import {TouchableOpacity} from 'react-native-gesture-handler'
import DGText from 'src/components/DGText'
import {StackNavigationProp} from '@react-navigation/stack'

import {useSafeArea} from 'react-native-safe-area-context'
import {MainStackParamList} from 'src/navigation'

type HomeScreenNavProp = StackNavigationProp<MainStackParamList, 'HomeScreen'>

type Props = {
  navigation: HomeScreenNavProp
}

export default (props: Props) => {
  const {top: paddingTop} = useSafeArea()

  return (
    <View style={[styles.wrapper, {paddingTop}]}>
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate('DamogoPlusNav')
        }}>
        <DGText>Damogo Plus</DGText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate('DamogoNav', {screen: 'AllFavorites'})
          // props.navigation.navigate('DamogoNav')
        }}>
        <DGText>Damogo</DGText>
      </TouchableOpacity>
    </View>
  )
}
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
