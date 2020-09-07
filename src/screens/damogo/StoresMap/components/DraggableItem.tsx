import React from 'react'
import {Store} from 'src/damogo-models'
import {View} from 'react-native'
import DGText from 'src/components/DGText'
interface iProps {
  item: Store
}
const DraggableItem = (props: iProps) => {
  console.log(props)
  return (
    <View>
      <DGText />
    </View>
  )
}

export default DraggableItem
