import React from 'react'
import {Svg, Path} from 'react-native-svg'
type Props = {
  fill?: string
  height?: number
  width?: number
}
const FollowFill = (props: Props) => (
  <Svg
    id="heart-line"
    width={props.width || 15}
    height={props.height || 15}
    viewBox="0 0 15 15">
    <Path id="Path_1144" data-name="Path 1144" d="M0,0H15V15H0Z" fill="none" />
    <Path
      id="Path_1145"
      data-name="Path 1145"
      d="M7.5,12.992,2.157,7.953a3.435,3.435,0,0,1,.205-4.846A3.943,3.943,0,0,1,7.5,2.927a3.943,3.943,0,0,1,5.133.175,3.418,3.418,0,0,1,.2,4.843Zm4.451-5.761a2.367,2.367,0,0,0-.139-3.353,2.73,2.73,0,0,0-3.554-.121L7.5,4.376l-.759-.618a2.73,2.73,0,0,0-3.554.121,2.367,2.367,0,0,0-.139,3.353l.066.072L7.5,11.442,11.883,7.3Z"
      transform="translate(0.002 0.004)"
      fill={props.fill || '#f72c2c'}
    />
  </Svg>
)
export default FollowFill
