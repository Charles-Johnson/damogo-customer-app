import 'react-native-gesture-handler' // documentation says that it must be imported in index file otherwise ONLY released version might crash even if debug works
// Do not change this file to ts or tsx because bridge is looking specifically for index.js
import {AppRegistry} from 'react-native'
import React from 'react'
import App from './App.tsx'
import {name as appName} from './app.json'
import codePush from 'react-native-code-push'
import {ApolloProvider} from '@apollo/client'
import Config from './src/config/Config'
import cleint from './src/apollo/client'
console.log('cleint', cleint)
const codePushOptions = {
  updateDialog: {
    appendReleaseDescription: true,
    descriptionPrefix: Config.i18n('updateDescriptionPrefix'),
    mandatoryContinueButtonLabel: Config.i18n(
      'updateMandatoryContinueButtonLabel'
    ),
    mandatoryUpdateMessage: Config.i18n('updateMandatoryUpdateMessage'),
    optionalIgnoreButtonLabel: Config.i18n('updateOptionalIgnoreButtonLabel'),
    optionalInstallButtonLabel: Config.i18n('updateOptionalInstallButtonLabel'),
    optionalUpdateMessage: Config.i18n('updateOptionalUpdateMessage'),
    title: Config.i18n('updateTitle')
  },
  checkFrequency: codePush.CheckFrequency.ON_APP_START,
  installMode: codePush.InstallMode.IMMEDIATE, // Default is codePush.InstallMode.ON_NEXT_RESTART
  mandatoryInstallMode: codePush.InstallMode.IMMEDIATE // Default is codePush.InstallMode.IMMEDIATE
}

let MyApp = codePush(codePushOptions)(App)

const AppWithApollo = () => (
  <ApolloProvider client={cleint}>
    <MyApp />
  </ApolloProvider>
)
AppRegistry.registerComponent(appName, () => AppWithApollo)
