import React from 'react'
import {View, ScrollView, StyleSheet} from 'react-native'

import Header from 'src/components/Header'
import Config from 'src/config/Config'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'
import {StackNavigationProp} from '@react-navigation/stack'
import {MainStackParamList} from 'src/navigation'
import {RouteProp} from '@react-navigation/native'

export default (props: {
  navigation: StackNavigationProp<MainStackParamList, 'AboutDamogo'>
  route: RouteProp<MainStackParamList, 'AboutDamogo'>
}) => {
  Config.log(3, 'Faq: render.')
  // Config.log(5, "Faq: render: this.props:", this.props);

  // const thisName = "FAQ";
  const thisName = props.route.params.name

  return (
    <View style={Styles.common.mainContainer}>
      <Header title={thisName} left="back" navigation={props.navigation} />
      <ScrollView>
        <View style={styles.body}>
          <DGText style={styles.bodyText}>{Config.i18n('aboutDamogo')}</DGText>
          {/* <DGText style={styles.legalInfo}>
            {Config.i18n('aboutDamogoLegalInfo')}
          </DGText> */}
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  body: {
    margin: 20
  },
  bodyText: {
    marginTop: 5,
    flexWrap: 'wrap',
    lineHeight: 20
  },
  legalInfo: {
    fontSize: 14,
    marginTop: 20,
    flexWrap: 'wrap',
    lineHeight: 20
  }
})
