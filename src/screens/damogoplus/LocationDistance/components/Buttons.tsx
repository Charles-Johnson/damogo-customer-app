import React from 'react'
import {View, TouchableOpacity, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import Styles from 'src/config/Styles'
import {FilterButtonType} from './LocationDistance'

type Props = {
  activeBtn: FilterButtonType
  setActiveBtn: (filter: FilterButtonType) => void
}
const Buttons = (props: Props) => {
  const {activeBtn, setActiveBtn} = props

  const renderBtn = (btn: FilterButtonType) => (
    <TouchableOpacity
      style={[styles.actionBtn, btn === activeBtn && styles.actionBtnActive]}
      onPress={() => setActiveBtn(btn)}>
      <DGText
        style={[
          styles.actionBtnText,
          btn === activeBtn && styles.actionBtnTextActive
        ]}>
        Terbaru
      </DGText>
    </TouchableOpacity>
  )
  return (
    <View style={styles.container}>
      <DGText style={styles.buttonGroupTitle}>Urutkan berdasarkan</DGText>
      <View style={styles.flexRow}>
        {renderBtn('Terbaru')}
        {renderBtn('Terdekat')}
        {renderBtn('Termurah')}
        {renderBtn('Terfavorit')}
      </View>
    </View>
  )
}
export default Buttons

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 20
  },
  buttonGroupTitle: {
    marginBottom: 12
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
    // marginHorizontal: 15
  },
  actionBtn: {
    backgroundColor: Styles.colors.lightGreyBackground,
    width: 84,
    height: 40,
    borderRadius: 100
  },
  actionBtnActive: {
    backgroundColor: '#E4F7FF'
  },
  actionBtnText: {
    lineHeight: 40,
    textAlign: 'center',
    fontSize: 14,
    color: Styles.colors.midGreyText
  },
  actionBtnTextActive: {
    color: '#15B9FF'
  }
})
