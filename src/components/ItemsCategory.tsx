import React from 'react'
import DGText from './DGText'
import {
  View,
  StyleSheet,
  FlatList,
  ListRenderItemInfo,
  TouchableOpacity
} from 'react-native'
import Styles from 'src/config/Styles'
import {SvgProps} from 'react-native-svg'
export type CategoryObject = {
  name: string
  icon: React.FC<SvgProps>
}
type Props = {
  categories: CategoryObject[]
  activeCategory: string
  setActiveCategory: (category: string) => void
}
const ItemsCategory = (props: Props) => {
  const {activeCategory, setActiveCategory} = props
  const renderListItem = (obj: ListRenderItemInfo<CategoryObject>) => {
    const {name, icon: Icon} = obj.item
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
      <View style={[styles.categoryBox, styles.boxWithShadow]}>
        <DGText style={styles.boxTitle}>Pilih kategori</DGText>
        <FlatList
          style={styles.flatList}
          data={props.categories}
          renderItem={obj => renderListItem(obj)}
          keyExtractor={item => item.name}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          // extraData={this.state.refreshToggle} // Have the FlatList watch this for refresh.
          // onRefresh={() => this.refreshList()} // For pull-down refreshing.
          // refreshing={this.state.refreshing}
        />
      </View>
    </View>
  )
}

export default ItemsCategory
const styles = StyleSheet.create({
  container: {
    backgroundColor: Styles.colors.medBlue1,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 5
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
    backgroundColor: Styles.colors.backgroundWhite,
    position: 'absolute',
    top: '50%',
    bottom: 0,
    left: 0,
    right: 0
  },
  categoryBox: {
    width: '92%',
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
    color: '#AAAAAA',
    fontSize: 12,
    marginTop: 10,
    marginBottom: -10
  },
  boxTitle: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24,
    marginLeft: 10
  }
})
