import React from 'react'
import {View, StyleSheet, Image} from 'react-native'
import DGText from 'src/components/DGText'
import Styles from 'src/config/Styles'
import {Store} from 'src/damogo-models'

const Banner = ({store}: {store?: Store}) => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={require('./banner-logo.png')} />
      <View>
        <DGText style={styles.storeTitle}>
          {(store && store.store_name) || ''}
        </DGText>
        <View style={styles.infoContaier}>
          <DGText style={styles.imageIcon}>{'\uf3c5'}</DGText>
          <DGText style={[styles.textStyle, {fontWeight: 'bold'}]}>5Km</DGText>
          <DGText style={styles.textStyle}>(Jalan Gejayan, Yogyakarta)</DGText>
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
    backgroundColor: 'red',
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
