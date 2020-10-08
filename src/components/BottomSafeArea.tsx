import React from 'react'
import {View} from 'react-native'
import {useSafeArea} from 'react-native-safe-area-context'

const BottomSafeArea = () => {
  const {bottom: paddingBottom} = useSafeArea()
  return <View style={{paddingBottom}} />
}
export default BottomSafeArea
