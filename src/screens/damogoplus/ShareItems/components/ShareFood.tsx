import React from 'react'
import Styles from 'src/config/Styles'

import {View, StyleSheet, TouchableOpacity} from 'react-native'
import Header from 'src/components/Header'

import DGText from 'src/damogo-ui/DGText'
import {DamogoPlusTabScreenProps} from 'src/navigation'
import Plus from 'assets/svgs/add-icon.svg'

type Props = {
  navigation: DamogoPlusTabScreenProps<'ShareItemsScreen'>['navigation']
}
const ShareFoods = ({navigation}: Props) => {
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <Header
        left="back"
        title="Detail Makanan"
        navigation={navigation}
        bgColor="#FFF"
        iconColor={Styles.colors.iconInactive}
        titleStyle={styles.titleStyle}
        containerStyle={[
          Styles.common.dropShadowShallow,
          {shadowColor: '#FFFFFF'}
        ]}
      />
      <View style={styles.content}>
        <DGText style={styles.textStyle}>Kamu harus mengunggah foto</DGText>
        <TouchableOpacity style={styles.addBtn}>
          <Plus width="20" height="20" />
          <DGText style={styles.addBtnText}>Tambah</DGText>
        </TouchableOpacity>
        <DGText style={[styles.addBtnText, {fontStyle: 'italic'}]}>
          * Wajib posting minimal 1 foto
        </DGText>
      </View>
    </View>
  )
}
export default ShareFoods

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Styles.colors.bgLightGrey
  },
  content: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 10,
    width: '100%',
    backgroundColor: '#FFF'
  },
  titleStyle: {color: '#000', fontWeight: '600', fontSize: 20},
  textStyle: {
    fontSize: 18,
    lineHeight: 21,
    width: '100%',
    color: '#000'
  },
  addBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    width: 64,
    borderWidth: 1,
    borderColor: Styles.colors.blueMedMain,
    borderStyle: 'dashed',
    marginTop: 15,
    borderRadius: 10
  },
  addBtnText: {
    color: Styles.colors.blueMedMain,
    fontSize: 12,
    marginTop: 7
  }
})
