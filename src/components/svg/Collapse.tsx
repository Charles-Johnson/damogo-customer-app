import React from 'react'
import Svg, {Rect, SvgProps} from 'react-native-svg'

const Collapse = ({fill, ...rest}: SvgProps) => {
  return (
    <Svg width="32" height="22" viewBox="0 0 32 22" fill="none" {...rest}>
      <Rect width="6" height="6" fill={fill || '#15B9FF'} />
      <Rect y="8" width="6" height="6" fill={fill || '#15B9FF'} />
      <Rect x="8" width="24" height="6" fill={fill || '#15B9FF'} />
      <Rect x="8" y="8" width="24" height="6" fill={fill || '#15B9FF'} />
      <Rect y="16" width="6" height="6" fill={fill || '#15B9FF'} />
      <Rect x="8" y="16" width="24" height="6" fill={fill || '#15B9FF'} />
    </Svg>
  )
}
export default Collapse
