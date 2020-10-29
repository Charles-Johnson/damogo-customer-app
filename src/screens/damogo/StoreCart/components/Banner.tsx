import React from 'react'
import {View, StyleSheet, Image} from 'react-native'
import DGText from 'src/components/DGText'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import {StoreAllFieldsFragment} from 'src/apollo/generated'
import StoreMethods from 'src/helpers/StoreMethods'

const Banner = ({store}: {store: StoreAllFieldsFragment}) => {
  const storeMethods = new StoreMethods(store)
  const source =
    store && store.images.background
      ? {uri: Config.apiUrl + store.images.background}
      : Config.images.noFoodPic

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={source} />
      <View>
        <DGText style={styles.storeTitle}>
          {storeMethods.displayOpeningTime() ||
            (Config.lang === 'en' && store.name.latin
              ? store.name.latin
              : Config.lang === 'ko' && store.name.korean
              ? store.name.korean
              : store.name.latin!)}
        </DGText>
        <View style={styles.infoContaier}>
          <DGText style={styles.imageIcon}>{'\uf3c5'}</DGText>
          <DGText style={[styles.textStyle, {fontWeight: 'bold'}]}>
            {storeMethods.getDistance(1) || ''}
            {Config.i18n('storeDistance')}
          </DGText>
          <DGText style={styles.textStyle}>
            ({(store && store.postalAddress) || ''})
          </DGText>
        </View>
      </View>
    </View>
  )
}
export default Banner

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#FFF',
    paddingHorizontal: 20
  },
  infoContaier: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  image: {
    width: 80,
    height: 80,
    backgroundColor: Styles.colors.pantone299c,
    borderRadius: 40,
    marginRight: 10
    // resizeMode: 'contain'
  },
  storeTitle: {
    color: '#000000',
    fontSize: 20,
    fontWeight: 'bold'
  },
  imageIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: '#AAAAAA'
  },
  textStyle: {
    fontSize: 15,
    marginHorizontal: 4,
    lineHeight: 24,
    color: '#AAA'
  }
})
