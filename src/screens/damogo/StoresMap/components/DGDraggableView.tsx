import React from 'react'
import {
  View,
  FlatList,
  Dimensions,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager
} from 'react-native'
import {Store} from 'src/damogo-models'
import DraggableItem from './DraggableItem'
const {width} = Dimensions.get('window')
interface iProps {
  showStores: Store[]
  showMenu: boolean
  renderMylocation: () => void
}

const HIDDEN_MENU_VALUE = 0
const ONE_STORE_MENU = 100
const TWO_STORES_MENU = 200

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

const DGDraggableView = ({showStores, showMenu}: iProps) => {
  const [menuHeight, setMenuHeight] = React.useState(
    new Animated.Value(HIDDEN_MENU_VALUE)
  )
  React.useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
  }, [showMenu])

  return showMenu ? (
    <Animated.View style={{position: 'absolute', width, bottom: 0}}>
      <View
        style={{
          height: 20,
          backgroundColor: 'blue',
          borderTopRightRadius: 15,
          borderTopLeftRadius: 15
        }}
      />
      <View
        style={{
          flex: 1,
          height: 100,
          backgroundColor: 'red'
        }}
      />

      {/* <FlatList
        data={showStores}
        renderItem={({item}) => <DraggableItem {...{item}} />}
      /> */}
    </Animated.View>
  ) : null
}
export default DGDraggableView

// import React, {useState} from 'react'
// import {
//   LayoutAnimation,
//   Platform,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   UIManager,
//   View
// } from 'react-native'

// if (
//   Platform.OS === 'android' &&
//   UIManager.setLayoutAnimationEnabledExperimental
// ) {
//   UIManager.setLayoutAnimationEnabledExperimental(true)
// }
// const DGDraggableView = () => {
//   const [expanded, setExpanded] = useState(false)

//   return (
//     <View style={style.container}>
//       <TouchableOpacity
//         onPress={() => {
//           LayoutAnimation.configureNext(LayoutAnimation.Presets.linear)
//           setExpanded(!expanded)
//         }}>
//         <Text>Press me to {expanded ? 'collapse' : 'expand'}!</Text>
//       </TouchableOpacity>
//       {expanded && (
//         <View style={style.tile}>
//           <Text>I disappear sometimes!</Text>
//         </View>
//       )}
//     </View>
//   )
// }

// const style = StyleSheet.create({
//   tile: {
//     backgroundColor: 'red',
//     borderWidth: 0.5,
//     borderColor: '#d6d7da'
//   },
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     overflow: 'hidden'
//   }
// })

// export default DGDraggableView
