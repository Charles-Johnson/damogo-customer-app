import React from 'react'
import Svg, {Path, SvgProps} from 'react-native-svg'

const HeartIcon = (props: SvgProps) => {
  const {fill, ...rest} = props
  return (
    <Svg width="25.625" height="25.625" viewBox="0 0 25.625 25.625" {...rest}>
      <Path d="M0,0H25.625V25.625H0Z" fill="none" />
      <Path
        d="M22.719,13.7l.014.015-9.9,9.968-9.9-9.968.014-.015a7.083,7.083,0,0,1,.37-9.58,6.969,6.969,0,0,1,9.518-.347,6.969,6.969,0,0,1,9.518.347A7.083,7.083,0,0,1,22.719,13.7Z"
        transform="translate(-0.018 -0.03)"
        fill={fill || '#15b9ff'}
      />
    </Svg>
  )
}
export default HeartIcon
