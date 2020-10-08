import React, {useState} from 'react'
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  StyleProp,
  ViewStyle
} from 'react-native'
import Styles from 'src/config/Styles'

type Props = {
  containerStyle?: StyleProp<ViewStyle>
} & TextInputProps

function Input(props: Props) {
  const {containerStyle, ...rest} = props
  const [focused, setFocused] = useState(false)
  return (
    <View style={containerStyle}>
      <TextInput
        {...rest}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          focused && {borderBottomColor: Styles.colors.blueMedMain}
        ]}
      />
    </View>
  )
}

export default Input

const styles = StyleSheet.create({
  input: {
    borderBottomWidth: 1,
    paddingVertical: 5,
    paddingTop: 14,
    borderBottomColor: Styles.colors.greyLight3
  }
})
