import React from 'react'
import DGTextInput from './DGTextInput'

const DGTextInputRef = React.forwardRef((props, ref) => (
  <DGTextInput {...props} innerRef={ref} />
))

export default DGTextInputRef
