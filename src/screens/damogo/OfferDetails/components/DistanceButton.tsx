import React from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import Styles from 'src/config/Styles'
import DGText from 'src/components/DGText'

type Props = {
  onPress: () => void
  name: string
  postalAddress: string
  distance: string
}

function DistanceButton(props: Props) {
  const {onPress, name, postalAddress, distance} = props
  return (
    <TouchableOpacity
      style={[
        Styles.common.dropShadowShallow,
        styles.distanceAndAddressWrapper
      ]}
      onPress={onPress}>
      <View style={{width: '50%'}}>
        <DGText style={styles.storeNameText}>{name}</DGText>
        <DGText style={styles.postalAddressText}>{postalAddress}</DGText>
      </View>
      <View style={styles.distanceWrapper}>
        <DGText style={styles.distanceIcon}>{'\uf3c5'}</DGText>
        <DGText>{distance}</DGText>
      </View>
    </TouchableOpacity>
  )
}

export default DistanceButton

const styles = StyleSheet.create({
  distanceAndAddressWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderColor: Styles.colors.textInputBorder,
    borderWidth: 1,
    borderRadius: 10
  },
  distanceWrapper: {
    flexDirection: 'row',
    marginLeft: 20
  },
  distanceIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    marginRight: 5
  },
  storeNameText: {
    fontSize: 18
  },
  postalAddressText: {
    fontSize: 14,
    color: Styles.colors.disabledGrey,
    lineHeight: 18
  }
})
