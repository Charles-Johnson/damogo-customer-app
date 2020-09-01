import React from 'react'
import {
  View,
  FlatList,
  Dimensions,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
  Text
} from 'react-native'
import {Store} from 'src/damogo-models'
import DraggableItem from './DraggableItem'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/damogo-ui/DGText'
const {width, height} = Dimensions.get('window')
interface iProps {
  showStores: Store[]
  showMenu: boolean
  renderMylocation: () => JSX.Element
}

const HIDDEN_MENU_VALUE = 0
const TWO_STORES_MENU = height / 5
const MORE_STORES_MENU = height / 2

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

const DGDraggableView = ({showStores, showMenu, renderMylocation}: iProps) => {
  const [menuHeight, setMenuHeight] = React.useState(
    new Animated.Value(HIDDEN_MENU_VALUE)
  )
  React.useEffect(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
  }, [showMenu])
  console.log('showStores:', showStores)
  return showMenu ? (
    <>
      <Animated.View style={{position: 'absolute', width, bottom: 0}}>
        {renderMylocation()}
        {draggableBar()}
        <View
          style={{
            flex: 1,
            height: TWO_STORES_MENU,
            backgroundColor: Styles.colors.backgroundWhite,
            backgroundColor: 'red'
          }}>
          <View>
            {/* <Text>{Config.i18n.('asd')}</Text> */}
            <DGText
              style={{
                lineHeight: 25,
                backgroundColor: 'green',
                paddingLeft: 10,
                fontWeight: '500'
              }}>
              asdqwezxc
            </DGText>
            {/* <FlatList
            data={showStores}
            renderItem={({item}) => <DraggableItem {...{item}} />}
          /> */}
          </View>
        </View>
      </Animated.View>
    </>
  ) : (
    <View style={{position: 'absolute', bottom: 0, width}}>
      {renderMylocation()}
    </View>
  )
}
export default DGDraggableView

const draggableBar = () => {
  return (
    <View
      style={{
        height: 20,
        // backgroundColor: Styles.colors.backgroundWhite,
        backgroundColor: 'blue',
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 1
        },
        shadowOpacity: 0.39,
        shadowRadius: 8.3,

        elevation: 13
      }}>
      <View
        style={{
          width: 70,
          borderColor: Styles.colors.midGrey2,
          borderWidth: 2,
          borderRadius: 10
        }}
      />
    </View>
  )
}
