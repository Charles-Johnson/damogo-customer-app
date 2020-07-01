import React from 'react'
import {Svg, Path} from 'react-native-svg'
type Props = {
  fill: string
}
const FilterIcon = (props: Props) => (
  <Svg
    // xmlns="http://www.w3.org/2000/svg"
    width="27"
    height="24"
    viewBox="0 0 27 24">
    <Path d="M0,0H24V24H0Z" transform="translate(3)" fill="none" />
    <Path
      d="M6.17,18a3,3,0,0,1,5.66,0H22v2H11.83a3,3,0,0,1-5.66,0H2V18Zm6-7a3,3,0,0,1,5.66,0H22v2H17.83a3,3,0,0,1-5.66,0H2V11Zm-6-7a3,3,0,0,1,5.66,0H22V6H11.83A3,3,0,0,1,6.17,6H2V4ZM9,6A1,1,0,1,0,8,5,1,1,0,0,0,9,6Zm6,7a1,1,0,1,0-1-1A1,1,0,0,0,15,13ZM9,20a1,1,0,1,0-1-1A1,1,0,0,0,9,20Z"
      transform="translate(-2)"
      fill={props.fill || '#15b9ff'}
    />
  </Svg>
)
export default FilterIcon
