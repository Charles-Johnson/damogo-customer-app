import React, {ReactChild} from 'react'
import {
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  Dimensions,
  View,
  ActivityIndicator
} from 'react-native'
import Styles from 'src/config/Styles'
import {scaledSize} from 'src/damogo-ui/sizeUtils'
import DGText from 'src/damogo-ui/DGText'
const {height} = Dimensions.get('window')

interface Props {
  style?: ViewStyle
  onPress: () => void
  children: ReactChild
  title: string
  loading: boolean
}

export default function ProviderButton({
  style,
  onPress,
  children,
  title,
  loading
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        style,
        {backgroundColor: Styles.colors.backgroundWhite}
      ]}
      onPress={() => onPress()}>
      {!loading ? (
        <>
          <View style={{flex: 1, left: 10}}>{children}</View>
          <DGText style={styles.snsLoginButtonText}>{title}</DGText>
          <View style={{flex: 1}} />
        </>
      ) : (
        <View style={{justifyContent: 'center', flex: 1}}>
          <ActivityIndicator />
        </View>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: Styles.colors.backgroundWhite,
    height: scaledSize(36, {maxDiff: 5}),
    borderRadius: 3,
    width: '90%',
    borderWidth: 1,
    borderColor: Styles.colors.midGrey5,
    marginVertical: height / 180
  },
  snsLoginButtonText: {
    fontSize: scaledSize(15, {maxDiff: 2}),
    fontWeight: 'normal',
    color: Styles.colors.midGrey5,
    textAlign: 'center',
    flex: 2
  }
})
