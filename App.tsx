import React from 'react'
import {YellowBox, StatusBar} from 'react-native'
import {SafeAreaProvider} from 'react-native-safe-area-context'

import Config from './src/config/Config'
import Styles from './src/config/Styles'

import RootNavigation from './src/navigation'

YellowBox.ignoreWarnings([
  'Remote debugger is in a background tab' // This one is just annoying.
])

export default () => {
  Config.log(5, 'App: render.')
  return (
    <SafeAreaProvider>
      <StatusBar
        backgroundColor={Styles.colors.blueMedMain}
        barStyle={'light-content'}
      />
      <RootNavigation />
    </SafeAreaProvider>
  )
}
