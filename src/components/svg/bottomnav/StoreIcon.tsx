import React from 'react'
import Svg, {Path, SvgProps} from 'react-native-svg'

const StoreIcon = (props: SvgProps) => {
  const {fill, ...rest} = props
  return (
    <Svg width="25.625" height="25.625" viewBox="0 0 25.625 25.625" {...rest}>
      <Path d="M0,0H25.625V25.625H0Z" fill="none" />
      <Path
        d="M23.578,21.514v2.168H2.075V21.514H3.15V14.188a4.908,4.908,0,0,1-1.47-6.554L4.6,2.542A1.074,1.074,0,0,1,5.527,2h14.6a1.074,1.074,0,0,1,.931.542l2.905,5.076a4.9,4.9,0,0,1-1.46,6.57v7.326ZM6.149,4.168,3.533,8.736a2.72,2.72,0,0,0,1.3,3.445,2.676,2.676,0,0,0,3.5-1.042,1.072,1.072,0,0,1,2,0,2.68,2.68,0,0,0,4.993,0,1.072,1.072,0,0,1,2,0,2.678,2.678,0,0,0,4.772.412,2.73,2.73,0,0,0,.02-2.832L19.5,4.168H6.15Z"
        transform="translate(-0.014 -0.029)"
        fill={fill || '#15b9ff'}
      />
    </Svg>
  )
}
export default StoreIcon
