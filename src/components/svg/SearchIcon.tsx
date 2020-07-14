import React from 'react'
import Svg, {Path, SvgProps} from 'react-native-svg'

const SearchIcon = (props: SvgProps) => {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" {...props}>
      <Path d="M0,0H24V24H0Z" fill="none" />
      <Path
        d="M18.031,16.617,22.314,20.9,20.9,22.314l-4.282-4.283a9,9,0,1,1,1.414-1.414Zm-2.006-.742a7,7,0,1,0-.15.15l.15-.15Z"
        fill={props.fill || '#15b9ff'}
      />
    </Svg>
  )
}
export default SearchIcon
