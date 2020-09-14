import React from 'react'
import Styles from 'src/config/Styles'

import {View, StyleSheet} from 'react-native'
import Header from 'src/components/Header'

import DGText from 'src/damogo-ui/DGText'
import {DamogoPlusTabScreenProps} from 'src/navigation'

type Props = {
  navigation: DamogoPlusTabScreenProps<'ShareItemsScreen'>['navigation']
}
const ShareFoods = ({navigation}: Props) => {
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <Header
        left="back"
        title={'Share Non Food'}
        navigation={navigation}
        bgColor="#FFF"
        iconColor={Styles.colors.iconInactive}
        titleStyle={{color: '#000', fontWeight: '600', fontSize: 20}}
      />
      <DGText style={{marginTop: 10}}>Kamu harus mengunggah foto</DGText>
    </View>
  )
}
export default ShareFoods

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Styles.colors.bgLightGrey
  },
  mainTitle: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24,
    marginTop: 15,
    width: '92%'
  }
})
