import React from 'react'
import {View} from 'react-native'
// import Analytics from 'appcenter-analytics'
// import Config from './common/Config'
// import Styles from './common/Styles'
// import ApiConn from './services/ApiConn'
import {TouchableOpacity} from 'react-native-gesture-handler'
import DGText from './components/DGText'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from '../App'
// import Header from '../components/common/Header'
import {useSafeArea} from 'react-native-safe-area-context'
type HomeScreenNavProp = StackNavigationProp<MainStackParamList, 'HomeScreen'>

type Props = {
  navigation: HomeScreenNavProp
}

export default (props: Props) => {
  const {top: paddingTop} = useSafeArea()

  return (
    <View
      style={{
        flex: 1,
        paddingTop,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate('DamogoPlusNav')
        }}>
        <DGText>Damogo Plus</DGText>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          props.navigation.navigate('DamogoNav')
        }}>
        <DGText>Damogo</DGText>
      </TouchableOpacity>
    </View>
  )
}
