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
  disabled?: boolean
}
const LocateMe = ({onPress, loading, disabled = false}: iProps) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onPress()
      }}
      disabled={disabled}>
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
              shadowRadius: 8.3,
              elevation: 8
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
            backgroundColor: Styles.colors.bgCreamyWhite,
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
            elevation: 8,
            alignItems: 'center'
          }}>
          <DGText
            style={{
              color: Styles.colors.blueMed3,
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
    backgroundColor: Styles.colors.blueMed3,
    justifyContent: 'center',
    alignItems: 'center'
  },
  myLocationIcon: {
    fontFamily: Styles.fonts.awesomeSolid,
    color: Styles.colors.whiteCreamy,
    fontSize: 20
  }
})
export default LocateMe
