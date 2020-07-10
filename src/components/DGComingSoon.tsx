import React from 'react'
import {View} from 'react-native'
import DGText from './DGText'
import Styles from 'src/config/Styles'

export const ComingSoon = () => {
  return (
    <View
      style={{
        backgroundColor: '#FFFFFF96',
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
      }}>
      <DGText
        style={{
          fontFamily: Styles.fonts.awesomeRegular
        }}>
        {'\uf017 '}
      </DGText>
      <DGText
        style={{
          fontWeight: 'bold'
        }}>
        COMING SOON
      </DGText>
    </View>
  )
}
