import React, {ReactElement} from 'react'
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TextStyle
} from 'react-native'

import Styles from '../config/Styles'
//@ts-ignore
import DGTextInput from './DGTextInput'
import DGText from './DGText'
import Config from '../config/Config'
import {scaledSize} from '../damogo-ui/sizeUtils'
import {useSafeArea} from 'react-native-safe-area-context'

const BottomSafeArea = () => {
  const {bottom: paddingBottom} = useSafeArea()
  return <View style={{paddingBottom}} />
}
export default BottomSafeArea
