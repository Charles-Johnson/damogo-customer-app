import React from 'react'
import DGText from './DGText'
import {View, StyleSheet, FlatList, TouchableOpacity, Image} from 'react-native'
import {FakeDataObject} from 'src/screens/damogoplus/FreeItems/FreeItemsScreen'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import LocationIcon from './svg/Location'
import Star from 'assets/svgs/star-yellow.svg'
import Bookmark from 'assets/svgs/bookmark.svg'

type Props = {
  data: FakeDataObject[]
  innerContentWidth?: string | number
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
        <View style={styles.freeLabelStyle}>
          <DGText style={styles.freeLabelText}>Gratis</DGText>
        </View>
        <TouchableOpacity style={styles.bookmarkWrapper}>
          <Bookmark />
          <DGText style={styles.bookmarkCount}>2</DGText>
        </TouchableOpacity>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <View
        style={{
          width: props.innerContentWidth || Styles.common.innerContentWidth
        }}>
        <DGText style={styles.mainTitle}>Pilih kategori</DGText>
        <FlatList
          style={styles.flatList}
          data={props.data}
          renderItem={({item}) => renderListItem(item)}
          keyExtractor={item => item.uploader}
          showsHorizontalScrollIndicator={false}
        />
      </View>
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
  flatList: {},
  itemBoxStyle: {
    borderColor: '#D8D8D8',
    borderRadius: 10,
    marginVertical: 10,
    backgroundColor: '#FFF',
    flexDirection: 'row'
  },
  itemName: {
    color: Styles.colors.midGreyText,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 3
  },
  mainTitle: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24
  },
  pictureStyle: {
    height: 90,
    width: 90,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10
  },
  detailsBox: {
    marginLeft: 15,
    justifyContent: 'center'
  },
  itemText: {
    fontSize: 14,
    lineHeight: 18,
    color: Styles.colors.midGreyText
  },
  avatarPic: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4
  },
  itemFlex: {flexDirection: 'row', alignItems: 'center'},
  miniIconStyle: {
    marginRight: 4
  },
  freeLabelStyle: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: Styles.colors.medBlue1,
    height: 25,
    width: 80,
    borderTopEndRadius: 10,
    borderBottomLeftRadius: 10
  },
  freeLabelText: {
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '600',
    fontSize: 15,
    color: '#FFF'
  },
  bookmarkWrapper: {
    right: 10,
    position: 'absolute',
    top: '45%',
    flexDirection: 'row',
    alignItems: 'center'
  },
  bookmarkCount: {
    fontSize: 15,
    color: Styles.colors.midGreyText,
    marginLeft: 5
  }
})
