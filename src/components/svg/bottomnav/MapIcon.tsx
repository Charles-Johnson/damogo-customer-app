import React from 'react'
import Svg, {Path, SvgProps} from 'react-native-svg'

const MapIcon = (props: SvgProps) => {
  const {fill, ...rest} = props
  return (
    <Svg width="25.625" height="25.625" viewBox="0 0 25.625 25.625" {...rest}>
      <Path d="M0,0H25.625V25.625H0Z" fill="none" />
      <Path
        d="M12.807,22.309,18.2,16.99a7.449,7.449,0,0,0,0-10.638,7.7,7.7,0,0,0-10.787,0,7.449,7.449,0,0,0,0,10.638Zm0,3.039L5.872,18.51a9.577,9.577,0,0,1,0-13.677,9.9,9.9,0,0,1,13.869,0,9.577,9.577,0,0,1,0,13.677Zm0-11.528a2.149,2.149,0,1,0-2.179-2.149A2.164,2.164,0,0,0,12.807,13.82Zm0,2.149a4.3,4.3,0,1,1,4.359-4.3A4.329,4.329,0,0,1,12.807,15.969Z"
        transform="translate(0.006 0.004)"
        fill={fill || '#bbb'}
      />
    </Svg>
  )
}
export default MapIcon
