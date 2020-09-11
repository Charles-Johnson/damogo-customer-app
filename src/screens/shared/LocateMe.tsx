import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Dimensions
} from 'react-native'
import DGText from 'src/components/DGText'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
let {width} = Dimensions.get('window')

interface iProps {
  loading: boolean
  onPress: () => void
}
const LocateMe = ({onPress, loading}: iProps) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onPress()
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          bottom: 10,
          right: 'auto',
          left: 'auto'
        }}>
        <View
          style={[
            styles.myLocationWrapper,
            {
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 1
              },
              shadowOpacity: 0.19,
              shadowRadius: 8.3
            }
          ]}>
          {loading ? (
            <ActivityIndicator />
          ) : (
            <DGText style={styles.myLocationIcon}>{'\uf05b'}</DGText>
          )}
        </View>
        <View
          style={{
            paddingVertical: 5,
            borderRadius: 20,
            backgroundColor: Styles.colors.textWhite,
            marginLeft: -20,
            zIndex: -99,
            width: width / 2,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: 1
            },
            shadowOpacity: 0.19,
            shadowRadius: 8.3,
            alignItems: 'center'
          }}>
          <DGText
            style={{
              color: Styles.colors.markerBlueNonTransparent,
              marginLeft: 10
            }}
            adjustsFontSizeToFit
            numberOfLines={1}>
            {Config.i18n('locateMe')}
          </DGText>
        </View>
      </View>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
  myLocationWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Styles.colors.markerBlueNonTransparent,
    justifyContent: 'center',
    alignItems: 'center'
  },
  myLocationIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.textWhite,
    fontSize: 20
  }
})
export default LocateMe
