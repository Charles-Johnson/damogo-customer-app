import React from 'react'
import Svg, {Rect, SvgProps} from 'react-native-svg'

const CollapseEven = ({fill, ...rest}: SvgProps) => {
  return (
    <Svg width="22" height="22" viewBox="0 0 22 22" fill="none" {...rest}>
      <Rect x="12" y="12" width="10" height="10" fill={fill || '#D8D8D8'} />
      <Rect opacity="0.8" width="10" height="10" fill={fill || '#D8D8D8'} />
      <Rect y="12" width="10" height="10" fill={fill || '#D8D8D8'} />
    </Svg>
  )
}
export default CollapseEven
