import React from 'react'
import DGText from './DGText'
import {View, StyleSheet, FlatList, TouchableOpacity, Image} from 'react-native'
import {FakeDataObject} from 'src/screens/damogoplus/FreeItems/FreeItemsScreen'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import LocationIcon from './svg/Location'
import Star from 'assets/svgs/star-yellow.svg'

type Props = {
  data: FakeDataObject[]
}
const ItemsCategory = (props: Props) => {
  const renderListItem = (item: FakeDataObject) => {
    const itemPic = item.imagePath
      ? {uri: Config.apiUrl + item.imagePath}
      : Config.images.logoGreyBlue

    return (
      <TouchableOpacity style={[styles.itemBoxStyle]}>
        <Image
          style={[styles.pictureStyle]}
          source={itemPic}
          resizeMode="cover"
        />
        <View style={styles.detailsBox}>
          <DGText style={[styles.itemName]}>{item.itemName}</DGText>
          <View style={styles.itemFlex}>
            <Image style={styles.avatarPic} source={itemPic} />
            <DGText style={[styles.itemText]}>{item.uploader}</DGText>
          </View>
          <View style={styles.itemFlex}>
            <Star style={styles.miniIconStyle} width="13" height="13" />
            <DGText style={[styles.itemText]}>
              {item.ratingDetails.rate} ({item.ratingDetails.rateCount} persons)
            </DGText>
          </View>
          <View style={styles.itemFlex}>
            <LocationIcon style={styles.miniIconStyle} width="13" height="13" />
            <DGText style={[styles.itemText]}>{item.distance}</DGText>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <DGText style={styles.mainTitle}>Pilih kategori</DGText>
      <FlatList
        style={styles.flatList}
        data={props.data}
        renderItem={({item}) => renderListItem(item)}
        keyExtractor={item => item.uploader}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
}

export default ItemsCategory
const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 5
  },
  flatList: {
    width: '92%'
  },
  itemBoxStyle: {
    borderColor: '#D8D8D8',
    borderWidth: 1,
    borderRadius: 10,
    marginVertical: 10,
    // alignItems: 'center',
    flexDirection: 'row'
  },
  itemName: {
    color: '#AAAAAA',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 3
  },
  mainTitle: {
    fontWeight: '600',
    width: '92%',
    fontSize: 18,
    lineHeight: 24,
    marginLeft: 10
  },
  pictureStyle: {
    height: 90,
    width: 90,
    backgroundColor: Styles.colors.lightGrey
  },
  detailsBox: {
    marginLeft: 15,
    justifyContent: 'center'
  },
  itemText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#AAAAAA'
  },
  avatarPic: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4
    // borderWidth: 2, borderColor: Styles.colors.darkGrey,
  },
  itemFlex: {flexDirection: 'row', alignItems: 'center'},
  miniIconStyle: {
    marginRight: 4
  }
})
