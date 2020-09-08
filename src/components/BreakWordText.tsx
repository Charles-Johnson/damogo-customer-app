// Customized version of https://github.com/Bang9/react-native-wrapped-text

import React, {ReactChild} from 'react'
import {
  View,
  StyleSheet,
  Text,
  StyleProp,
  ViewStyle,
  TextStyle,
  TextProps
} from 'react-native'

function getWordSpace(textLen: number, currentIndex: number) {
  return currentIndex !== textLen - 1 ? ' ' : ''
}
function getTextMatrix(text: string) {
  return text.split('\n').map(function(row) {
    return row.split(' ')
  })
}
type Props = {
  containerStyle?: StyleProp<ViewStyle>
  rowWrapperStyle?: StyleProp<ViewStyle>
  textStyle?: StyleProp<TextStyle>
  textProps?: TextProps
  children: ReactChild | ReactChild[]
  TextComponent?: typeof Text | React.FC<TextProps>
}
const BreakWordText = function(props: Props): JSX.Element | null {
  const {
    containerStyle,
    rowWrapperStyle,
    textStyle,
    textProps,
    children,
    TextComponent
  } = props

  const TextRenderer = React.useMemo(
    function() {
      return TextComponent || Text
    },
    [TextComponent]
  )
  const renderBreakWordText = React.useCallback(function(text) {
    const textMatrix = getTextMatrix(text)
    return (
      <View style={[styles.container, containerStyle]}>
        {textMatrix.map(function(rowText, rowIndex) {
          return (
            <View
              key={rowText + '-' + rowIndex}
              style={[styles.rowWrapper, rowWrapperStyle]}>
              {rowText.map(function(colText, colIndex) {
                return (
                  (colText !== '' ||
                    (rowText.length === 1 && colText === '')) && (
                    <TextRenderer
                      {...textProps}
                      key={colText + '-' + colIndex}
                      style={[textStyle]}>
                      {colText + getWordSpace(rowText.length, colIndex)}
                    </TextRenderer>
                  )
                )
              })}
            </View>
          )
        })}
      </View>
    )
  }, [])

  if (!children) {
    return null
  }
  if (typeof children === 'string') {
    return renderBreakWordText(children)
  }
  if (Array.isArray(children)) {
    return (
      <>
        {children.map(function(child) {
          if (typeof child === 'string') {
            return renderBreakWordText(child)
          } else {
            return child
          }
        })}
      </>
    )
  }
  return <>{children}</>
}
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%'
  },
  rowWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  }
})
export default BreakWordText
