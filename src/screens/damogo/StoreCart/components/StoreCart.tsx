import React from 'react'
import {View} from 'react-native'
import DGText from 'src/components/DGText'
import Header from 'src/components/Header'
import {StoreCartNavigation} from '../StoreCartScreen'
import Banner from './Banner'

type Props = {
  navigation: StoreCartNavigation
}
const StoreCart = (props: Props) => {
  return (
    <View>
      <Header
        title={'Store Cart'}
        left={{icon: '\uf104', onPress: props.navigation.goBack}}
        //@ts-ignore
        navigation={props.navigation}
      />
      <Banner />
    </View>
  )
}
export default StoreCart
