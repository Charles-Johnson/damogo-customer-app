import React from 'react'
import Svg, {Path, SvgProps} from 'react-native-svg'
import {View, StyleSheet} from 'react-native'

const ShareItemsIcon = (props: SvgProps) => {
  const {fill, ...rest} = props
  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...rest}>
          <Path
            d="M3.81818 0L3.47727 0.443182L0.204545 4.80682L0 5.07955V5.45455V22.9091V24H1.09091H22.9091H24V22.9091V5.45455V5.07955L23.7955 4.80682L20.5227 0.443182L20.1818 0H19.6364H4.36364H3.81818ZM4.90909 2.18182H10.9091V4.36364H3.27273L4.90909 2.18182ZM13.0909 2.18182H19.0909L20.7273 4.36364H13.0909V2.18182ZM2.18182 6.54545H21.8182V21.8182H2.18182V6.54545ZM8.52273 8.72727C8.37947 8.7407 8.24026 8.78222 8.11304 8.84945C7.98582 8.91668 7.8731 9.00831 7.78129 9.11911C7.68949 9.22991 7.62041 9.3577 7.57799 9.4952C7.53558 9.63269 7.52066 9.77719 7.53409 9.92045C7.54752 10.0637 7.58904 10.2029 7.65627 10.3301C7.7235 10.4574 7.81513 10.5701 7.92593 10.6619C8.14969 10.8473 8.43795 10.9362 8.72727 10.9091H15.2727C15.4173 10.9111 15.5608 10.8844 15.695 10.8305C15.8291 10.7766 15.9512 10.6966 16.0541 10.5951C16.1571 10.4936 16.2388 10.3726 16.2946 10.2393C16.3504 10.1059 16.3792 9.96276 16.3792 9.81818C16.3792 9.67361 16.3504 9.53048 16.2946 9.39711C16.2388 9.26373 16.1571 9.14278 16.0541 9.04128C15.9512 8.93978 15.8291 8.85975 15.695 8.80584C15.5608 8.75194 15.4173 8.72523 15.2727 8.72727H8.72727C8.6932 8.72567 8.65907 8.72567 8.625 8.72727C8.59093 8.72568 8.5568 8.72568 8.52273 8.72727Z"
            fill={fill || 'white'}
          />
        </Svg>
      </View>
    </View>
  )
}
export default ShareItemsIcon

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    width: 56,
    borderRadius: 28
    // marginBottom: -6
    // ...Styles.common.dropShadowShallow
  },
  background: {
    backgroundColor: '#15B9FF',
    borderRadius: 22,
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center'
    // transform: [{translateY: -10}],
  }
})
