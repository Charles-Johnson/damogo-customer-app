import React from 'react'
import Svg, {Line, SvgProps} from 'react-native-svg'
import Styles from 'src/config/Styles'

function CloseIcon(props: SvgProps & {fill?: string}) {
  const {fill, ...rest} = props
  return (
    <Svg width="23" height="23" viewBox="0 0 23 23" fill="none" {...rest}>
      <line
        x1="5.6573"
        y1="5.65691"
        x2="16.971"
        y2="16.9706"
        stroke={fill || Styles.colors.redOrangeBright}
        stroke-width="2"
      />
      <Line
        x1="5.65715"
        y1="16.9706"
        x2="16.9709"
        y2="5.65692"
        stroke={fill || Styles.colors.redOrangeBright}
        stroke-width="2"
      />
    </Svg>
  )
}

export default CloseIcon
