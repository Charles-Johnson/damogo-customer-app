import React from 'react'
import {Svg, G, Path, SvgProps} from 'react-native-svg'

const Clock = (props: SvgProps) => (
  <Svg width="15" height="15" viewBox="0 0 15 15">
    <Path d="M0,0H15V15H0Z" fill="none" />
    <Path
      d="M7.5,13A5.5,5.5,0,1,1,13,7.5,5.5,5.5,0,0,1,7.5,13Zm0-1.1A4.4,4.4,0,1,0,3.1,7.5,4.4,4.4,0,0,0,7.5,11.9Zm.55-4.4h2.2V8.6H6.95V4.75h1.1Z"
      fill={props.fill ? props.fill : '#777'}
    />
  </Svg>
)
export default Clock
