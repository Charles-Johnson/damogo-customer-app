import React from 'react'
import DGText from './DGText'
import {View, StyleSheet, FlatList, TouchableOpacity} from 'react-native'
import Styles from 'src/config/Styles'
import {SvgProps} from 'react-native-svg'
export type CategoryObject = {
  name: string
  icon: React.FC<SvgProps>
}
type Props = {
  categories: CategoryObject[]
  innerContentWidth?: string | number
  activeCategory: string
  setActiveCategory: (category: string) => void
}
const ItemsCategory = (props: Props) => {
  const {activeCategory, setActiveCategory} = props
  const renderListItem = (item: CategoryObject) => {
    const {name, icon: Icon} = item
    const isActive = activeCategory === name

    return (
      <TouchableOpacity
        style={[styles.itemStyle, isActive && {borderColor: '#15B9FE'}]}
        onPress={() => setActiveCategory(name)}>
        <Icon />
        <DGText style={[styles.itemLabel, isActive && {color: '#15B9FE'}]}>
          {name}
        </DGText>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBg} />
      <View style={styles.bottomBg} />
      <View
        style={[
          styles.categoryBox,
          styles.boxWithShadow,
          {width: props.innerContentWidth || Styles.common.innerContentWidth}
        ]}>
        <View style={styles.boxTextsWrapper}>
          <DGText style={styles.boxTitle}>Pilih kategori</DGText>
          <DGText style={styles.boxText}>Kembali</DGText>
        </View>
        <FlatList
          style={styles.flatList}
          data={props.categories}
          renderItem={({item}) => renderListItem(item)}
          keyExtractor={item => item.name}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </View>
  )
}

export default ItemsCategory
const styles = StyleSheet.create({
  container: {
    // backgroundColor: Styles.colors.medBlue1,
    width: '100%',
    alignItems: 'center'
    // paddingVertical: 5
  },
  topBg: {
    backgroundColor: Styles.colors.medBlue1,
    position: 'absolute',
    top: 0,
    bottom: '50%',
    left: 0,
    right: 0
  },
  bottomBg: {
    backgroundColor: Styles.colors.lightGreyBackground,
    position: 'absolute',
    top: '50%',
    bottom: 0,
    left: 0,
    right: 0
  },
  categoryBox: {
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 10
  },
  boxWithShadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1
  },
  flatList: {},
  itemStyle: {
    padding: 20,
    borderColor: '#D8D8D8',
    borderWidth: 1,
    borderRadius: 10,
    marginHorizontal: 6,
    marginVertical: 10,
    alignItems: 'center'
  },
  itemLabel: {
    color: Styles.colors.midGreyText,
    fontSize: 12,
    marginTop: 10,
    marginBottom: -10
  },
  boxTextsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  boxTitle: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24,
    marginLeft: 10
  },
  boxText: {
    color: Styles.colors.midGreyText,
    fontWeight: 'bold',
    fontSize: 15,
    marginRight: 5
  }
})
