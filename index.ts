import { AppRegistry } from 'react-native';
import App from './App';
const appName = require('./app.json').name;

declare global {
    const navigator: {
        geolocation: {
            getCurrentPosition: (
                positionCallback: (position: {
                    coords: { latitude: number; longitude: number };
                }) => void,
                errorCallback?: (error: Error) => void,
                positionOptions?: {
                    enableHighAccuracy: boolean;
                    maximumAge: number;
                    timeout: number;
                }
            ) => void;
        }
    }
}

import codePush from "react-native-code-push";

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

const codePushOptions = { checkFrequency: codePush.CheckFrequency.MANUAL };

let myApp = codePush(codePushOptions)(App);

AppRegistry.registerComponent(appName, () => myApp);
