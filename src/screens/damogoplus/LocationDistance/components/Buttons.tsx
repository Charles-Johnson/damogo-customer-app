import React from 'react'
import {View, TouchableOpacity, StyleSheet} from 'react-native'
import DGText from 'src/components/DGText'
import Styles from 'src/config/Styles'
import {FilterButtonType} from './LocationDistance'
import CollapseEven from 'src/components/svg/CollapseEven'
import Collapse from 'src/components/svg/Collapse'

type Props = {
  activeBtn: FilterButtonType
  setActiveBtn: (filter: FilterButtonType) => void
  searchOption: 1 | 2
  setSearchOption: (filter: 1 | 2) => void
}
const Buttons = (props: Props) => {
  const {activeBtn, setActiveBtn, searchOption, setSearchOption} = props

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
      <DGText style={[styles.buttonGroupTitle, {marginTop: 15}]}>
        Gaya pencarian
      </DGText>
      <View style={[styles.flexRow]}>
        <TouchableOpacity
          style={[
            styles.searchOptionBtn,
            searchOption === 1 && styles.searchOptionBtnActive
          ]}
          onPress={() => setSearchOption(1)}>
          <Collapse fill={searchOption === 1 ? '#15B9FF' : '#D8D8D8'} />
        </TouchableOpacity>
        <View style={{width: 20}} />
        <TouchableOpacity
          style={[
            styles.searchOptionBtn,
            searchOption === 2 && styles.searchOptionBtnActive
          ]}
          onPress={() => setSearchOption(2)}>
          <CollapseEven fill={searchOption === 2 ? '#15B9FF' : '#D8D8D8'} />
        </TouchableOpacity>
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
    backgroundColor: Styles.colors.background.lightGreyBackground,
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
    color: Styles.colors.text.midGreyText
  },
  actionBtnTextActive: {
    color: '#15B9FF'
  },
  searchOptionBtn: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 10,
    backgroundColor: '#F4F4F4',
    borderColor: '#D8D8D8'
  },
  searchOptionBtnActive: {
    backgroundColor: '#E4F7FF',
    borderColor: '#15B9FF'
  }
})
