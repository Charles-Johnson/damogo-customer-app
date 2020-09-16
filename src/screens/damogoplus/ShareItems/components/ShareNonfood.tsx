import React, {useState} from 'react'
import Styles from 'src/config/Styles'

import {View, StyleSheet, TouchableOpacity, ScrollView} from 'react-native'
import Header from 'src/components/Header'

import DGText from 'src/damogo-ui/DGText'
import {DamogoPlusTabScreenProps} from 'src/navigation'
import Plus from 'assets/svgs/add-icon.svg'
import FoodTitle from 'assets/svgs/food-title.svg'
import DescriptionIcon from 'assets/svgs/description-icon.svg'
import ClockIcon from 'assets/svgs/clock-icon.svg'
import AttachmentIcon from 'assets/svgs/attachment.svg'
import Cosmetic from 'assets/svgs/cat-cosmetic.svg'
import Education from 'assets/svgs/cat-education.svg'
import Electronic from 'assets/svgs/cat-electronic.svg'
import Forniture from 'assets/svgs/cat-furniture.svg'
import ToyCategory from 'assets/svgs/cat-toy.svg'
import ClothCategory from 'assets/svgs/cat-clothes.svg'
import AutoCategory from 'assets/svgs/cat-auto.svg'
import SportCategory from 'assets/svgs/cat-sport.svg'
import Category from 'assets/svgs/category.svg'

import RoundButton from 'src/components/damogoplus/RoundButton'
import ActionButton from 'src/components/damogoplus/ActionButton'
import ConfirmModal from 'src/components/damogoplus/ConfirmModal'
import Input from './Input'
import ItemsCategory, {CategoryObject} from 'src/components/ItemsCategory'

const categories: CategoryObject[] = [
  {
    name: 'Kosmetic',
    icon: Cosmetic
  },
  {
    name: 'Electronic',
    icon: Electronic
  },
  {
    name: 'Forniture',
    icon: Forniture
  },
  {
    name: 'Education',
    icon: Education
  },
  {
    name: 'Olahraga',
    icon: SportCategory
  },
  {
    name: 'Pakaian',
    icon: ClothCategory
  },
  {
    name: 'Otomotif',
    icon: AutoCategory
  },
  {
    name: 'Mainan',
    icon: ToyCategory
  }
]
type Props = {
  navigation: DamogoPlusTabScreenProps<'ShareItemsScreen'>['navigation']
}
const ShareFoods = ({navigation}: Props) => {
  const [modalVisible, setModalVisible] = useState(false)
  const [isFree, setFree] = useState(true)
  const [activeCategory, setActiveCategory] = useState(() => categories[0].name)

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
      <ScrollView style={{width: '100%'}}>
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
          <View style={[styles.textAndIconWrapper, {marginTop: 15}]}>
            <Category style={{marginRight: 10}} />
            <DGText style={styles.textStyle}>Category</DGText>
          </View>
          <ItemsCategory
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            flatListOnly={true}
          />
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
          <View style={{flexDirection: 'row'}}>
            <RoundButton
              title="Masukkan harga (Rp)"
              onPress={() => setFree(false)}
              isActive={!isFree}
              inactiveLight={true}
              containerStyle={{
                marginTop: 15,
                flexBasis: '48%'
              }}
            />
            <View style={{flexBasis: '4%'}} />
            <RoundButton
              title="Gratis"
              inactiveLight={true}
              onPress={() => setFree(true)}
              isActive={isFree}
              containerStyle={{marginTop: 15, flexBasis: '48%'}}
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
      </ScrollView>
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
  },
  itemStyle: {
    padding: 20,
    borderColor: '#D8D8D8',
    borderWidth: 1,
    borderRadius: 10,
    // marginHorizontal: 6,
    marginVertical: 10,
    alignItems: 'center',
    flexBasis: '23%',
    maxWidth: 100
  },
  itemLabel: {
    color: Styles.colors.textMedGrey,
    fontSize: 12,
    marginTop: 10,
    marginBottom: -10
  }
})
