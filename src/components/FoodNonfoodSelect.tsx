import React from 'react'
import DGText from './DGText'
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  StyleProp,
  ViewStyle
} from 'react-native'
import Styles from 'src/config/Styles'
import {SvgProps} from 'react-native-svg'
import Config from 'src/config/Config'

export type CategoryObject = {
  name: string
  icon: React.FC<SvgProps>
}
type Props = {
  isFoodCategory: boolean
  setFoodCategory: (state: boolean) => void
  containerStyle?: StyleProp<ViewStyle>
}

const FoodNonfoodSelect = (props: Props) => {
  const {isFoodCategory, setFoodCategory} = props

  return (
    <View
      style={[styles.categoryBox, styles.boxWithShadow, props.containerStyle]}>
      <View style={styles.boxTextsWrapper}>
        <DGText style={styles.boxTitle}>Pilih kategori</DGText>
        <DGText style={styles.boxText}>Kembali</DGText>
      </View>
      <View style={styles.buttonsWrapper}>
        <TouchableOpacity
          style={[
            styles.itemStyle,
            {backgroundColor: Styles.colors.blueMedMain}
          ]}
          onPress={() => setFoodCategory(true)}>
          <Image
            source={Config.images.foodCategory}
            resizeMode="contain"
            style={styles.imageStyle}
          />
          <DGText style={[styles.itemLabel]}>Food</DGText>
          {isFoodCategory && <View style={styles.horizontalLine} />}
        </TouchableOpacity>
        <View style={{width: 10}} />
        <TouchableOpacity
          style={[
            styles.itemStyle,
            {backgroundColor: Styles.colors.redYellowOrange}
          ]}
          onPress={() => setFoodCategory(false)}>
          <Image
            source={Config.images.nonfoodCategory}
            style={styles.imageStyle}
          />
          <DGText style={[styles.itemLabel]}>Non Food</DGText>
          {!isFoodCategory && <View style={styles.horizontalLine} />}
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default FoodNonfoodSelect
const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center'
  },
  topBg: {
    backgroundColor: Styles.colors.blueMedMain,
    position: 'absolute',
    top: 0,
    bottom: '50%',
    left: 0,
    right: 0
  },
  bottomBg: {
    backgroundColor: Styles.colors.lightGreyBG,
    position: 'absolute',
    top: '50%',
    bottom: 0,
    left: 0,
    right: 0
  },
  categoryBox: {
    padding: 10,
    backgroundColor: '#FFF',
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
    borderRadius: 10,
    flex: 1,
    backgroundColor: 'blue',
    flexDirection: 'row',
    marginBottom: 10
  },
  itemLabel: {
    fontSize: 15,
    lineHeight: 50,
    position: 'absolute',
    left: '55%',
    marginTop: 5,
    color: '#FFFFFF'
  },
  boxTextsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  boxTitle: {
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24
  },
  boxText: {
    color: Styles.colors.textMidGrey,
    fontWeight: 'bold',
    fontSize: 15,
    marginRight: 5
  },
  buttonsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 10
  },
  imageStyle: {
    borderTopLeftRadius: 10
  },
  horizontalLine: {
    height: 2,
    left: 15,
    right: 15,
    backgroundColor: Styles.colors.blueMedMain,
    position: 'absolute',
    bottom: -10
  }
})
