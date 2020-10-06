/* eslint-disable react-native/no-inline-styles */
import React, {Children} from 'react'
import {
  View,
  FlatList,
  Dimensions,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
  Keyboard,
  KeyboardEvent
} from 'react-native'
import {Store} from 'src/damogo-models'
import Styles from 'src/config/Styles'
import Config from 'src/config/Config'
import DGText from 'src/damogo-ui/DGText'
const {width, height} = Dimensions.get('window')
import {useSafeArea} from 'react-native-safe-area-context'

interface iProps {
  showMenu: boolean
  renderMylocation: () => JSX.Element
  children: JSX.Element
}

const HIDDEN_MENU_VALUE = 0
const FEW_STORES_MENU = height / 4
const MORE_STORES_MENU = height / 2

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

const DGDraggableView = ({showMenu, renderMylocation, children}: iProps) => {
  const [menuHeight] = React.useState(new Animated.Value(HIDDEN_MENU_VALUE))
  const [keyboardHeight, setKeyboardHeight] = React.useState(0)
  const {bottom: paddingBottom} = useSafeArea()
  const majorVersion = parseInt(Platform.Version.toString(), 10)
  const isIos = Platform.OS === 'ios'
  const isIOS11 = majorVersion >= 11 && isIos

  const keyboardWillShow = (e: KeyboardEvent) => {
    setKeyboardHeight(
      e.endCoordinates.height - (isIOS11 ? 49 : 29) - paddingBottom
    )
  }

  const keyboardWillHide = () => {
    setKeyboardHeight(0)
  }

  React.useEffect(() => {
    let didShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      keyboardWillShow
    )
    return () => {
      didShowListener.remove()
    }
  }, [])

  React.useEffect(() => {
    let keyboardDidHide = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      keyboardWillHide
    )
    return () => {
      keyboardDidHide.remove()
    }
  }, [])

  React.useEffect(
    () => LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut),
    [showMenu]
  )

  return showMenu ? (
    <>
      <View
        style={{
          position: 'absolute',
          bottom: keyboardHeight || FEW_STORES_MENU + 20,
          left: 'auto',
          right: 'auto'
        }}>
        {renderMylocation()}
      </View>
      <View
        style={{
          position: 'absolute',
          width,
          bottom: 0,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1
          },
          shadowOpacity: 0.39,
          shadowRadius: 8.3,

          elevation: 15
        }}>
        {draggableBar()}
        <View
          style={{
            flex: 1,
            height: FEW_STORES_MENU,
            backgroundColor: Styles.colors.bgCreamyWhite
          }}>
          {children}
        </View>
      </View>
    </>
  ) : (
    <View
      style={{
        position: 'absolute',
        bottom: keyboardHeight,
        left: 'auto',
        right: 'auto'
      }}>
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
        backgroundColor: Styles.colors.bgCreamyWhite,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
      <View
        style={{
          width: 70,
          borderColor: Styles.colors.greyMed1,
          borderWidth: 2,
          borderRadius: 10
        }}
      />
    </View>
  )
}
