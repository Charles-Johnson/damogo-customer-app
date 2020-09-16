import React, {useState} from 'react'
import Styles from 'src/config/Styles'

import {View, StyleSheet, TouchableOpacity} from 'react-native'
import Header from 'src/components/Header'

import DGText from 'src/damogo-ui/DGText'
import {DamogoPlusTabScreenProps} from 'src/navigation'
import Plus from 'assets/svgs/add-icon.svg'
import FoodTitle from 'assets/svgs/food-title.svg'
import DescriptionIcon from 'assets/svgs/description-icon.svg'
import ClockIcon from 'assets/svgs/clock-icon.svg'
import AttachmentIcon from 'assets/svgs/attachment.svg'

import Input from './Input'
import RoundButton from 'src/components/damogoplus/RoundButton'
import ActionButton from 'src/components/damogoplus/ActionButton'
import ConfirmModal from 'src/components/damogoplus/ConfirmModal'

type Props = {
  navigation: DamogoPlusTabScreenProps<'ShareItemsScreen'>['navigation']
}
const ShareFoods = ({navigation}: Props) => {
  const [modalVisible, setModalVisible] = useState(false)
  return (
    <View style={[Styles.common.mainContainer, styles.mainContainer]}>
      <View style={{width: '100%'}}>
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
        <View style={styles.content}>
          <View style={[styles.textAndIconWrapper, {marginTop: 5}]}>
            <FoodTitle style={{marginRight: 10}} />
            <DGText style={styles.textStyle}>Judul makanan</DGText>
          </View>
          <Input placeholder="Enter food title" />
          <View style={styles.textAndIconWrapper}>
            <DescriptionIcon style={{marginRight: 10}} />
            <DGText style={styles.textStyle}>Deskripsi</DGText>
          </View>
          <Input placeholder="Contoh: Saya memasak dengan porsi banyak" />
          <View style={styles.textAndIconWrapper}>
            <ClockIcon style={{marginRight: 10}} />
            <DGText style={styles.textStyle}>Waktu penjemputan</DGText>
          </View>
          <Input placeholder="Contoh: Hari ini jam 3 sore" />
        </View>
        <View style={styles.content}>
          <View style={styles.textAndIconWrapper}>
            <AttachmentIcon style={{marginRight: 10}} />
            <DGText style={styles.textStyle}>Harga</DGText>
          </View>
          <RoundButton
            title="Free"
            onPress={() => {}}
            isActive={true}
            containerStyle={{marginTop: 15}}
          />
        </View>
      </View>
      <View style={[styles.actioBtnWrapper]}>
        <ActionButton
          title="Submit"
          onPress={() => setModalVisible(true)}
          type="solid"
        />
      </View>
      <ConfirmModal
        title="Selesai"
        confirmTitle="Kembali"
        description="Makanan anda sudah tayang di DamoGO"
        visible={modalVisible}
        onConfirm={() => setModalVisible(false)}
      />
    </View>
  )
}
export default ShareFoods

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: Styles.colors.bgLightGrey,
    justifyContent: 'space-between'
  },
  content: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: 10,
    paddingBottom: 15,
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
  },
  textAndIconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15
  },
  actioBtnWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
    paddingBottom: 40
  }
})
