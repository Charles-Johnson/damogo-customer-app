// Do not change this file to ts or tsx because bridge is looking specifically for index.js
import {AppRegistry} from 'react-native'
import App from './App'
import {name as appName} from './app.json'
import 'react-native-gesture-handler' // documentation says that it must be imported in index file otherwise ONLY released version might crash even if debug works
import codePush from 'react-native-code-push'

// This won't work, because Config isn't loaded from AsyncStorage, yet. Moved to Splash page.
// import Config from './components/common/Config';
// const codePushOptions = {
//     updateDialog: {
//         appendReleaseDescription: false,
//         descriptionPrefix: Config.i18n("updateDescriptionPrefix"),
//         mandatoryContinueButtonLabel: Config.i18n("updateMandatoryContinueButtonLabel"),
//         mandatoryUpdateMessage: Config.i18n("updateMandatoryUpdateMessage"),
//         optionalIgnoreButtonLabel: Config.i18n("updateOptionalIgnoreButtonLabel"),
//         optionalInstallButtonLabel: Config.i18n("updateOptionalInstallButtonLabel"),
//         optionalUpdateMessage: Config.i18n("updateOptionalUpdateMessage"),
//         title: Config.i18n("updateTitle"),
//     },
//     checkFrequency: codePush.CheckFrequency.ON_APP_START,  // Default is codePush.CheckFrequency.ON_APP_START
//     installMode: codePush.InstallMode.IMMEDIATE,  // Default is codePush.InstallMode.ON_NEXT_RESTART
//     mandatoryInstallMode: codePush.InstallMode.IMMEDIATE,  // Default is codePush.InstallMode.IMMEDIATE
// }

const codePushOptions = {checkFrequency: codePush.CheckFrequency.MANUAL}

let myApp = codePush(codePushOptions)(App)

AppRegistry.registerComponent(appName, () => myApp)
