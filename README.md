Software requirement for development:

- MacOS
- Node.js version 10.15.3 (recommended to install [Node Version Manager](https://www.codementor.io/@mercurial/how-to-install-node-js-on-macos-sierra-mphz41ekk))
- [Android Studio](https://developer.android.com/studio/?gclid=EAIaIQobChMIivKTiNa55gIVx6mWCh2xkwBeEAAYASAAEgKsdvD_BwE)
- Environment Variables:
~/.bash_profile
```bash
export ANDROID_HOME=/Users/$USER/Library/Android/sdk
export PATH=${PATH}:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator
```
- Create a virtual device from Android Studio in order to use the Android Emulator
- Java 8 with Hopspot JVM (recommended to install [OpenJDK](https://adoptopenjdk.net))
- XCode from App Store
> Uninstall other versions of pod if you had before. Having multiple versions can break the build in certain cases
`for i in $( gem list --local --no-version | grep cocoapods ); do sudo gem uninstall $i; done`
- Then remove pod cache `rm -rf ~/.cocoapods/`
- CocoaPods (`sudo gem install cocoapods -v 1.8.4`)
- React Native CLI: (`npm install -g react-native-cli`)

To install project dependencies: 

- NPM modules: `npm install`
- CocoaPods: `cd ios && pod install && cd ..`

To switch between production, staging or localhost environment:

- Run from the project root directory e.g. `node build.js` will change the environment to `staging` and ask if you want to build the app(and OS).
- node build.js `[production|staging|localhost]` `[version]` version is only for production builds.
- To run on a localhost you will need to setup the damogo-back project and start XAMPP.

- If you didn't run the application from `node build.js` you can run it separately 

To run the iOS simulator:

- react-native run-ios

To run Android emulator:

- react-native run-android

Before commiting please read [this](https://gist.github.com/digitaljhelms/4287848)

To be short:
- `master` is the latest branch
- `stable` is the latest released branch
- Check out releases for more info
- New features should be added to master
- bugfixes should be merged to master
- Only hotfixes should be merged to stable and master
![687474703a2f2f662e636c2e6c792f6974656d732f3369315a336e3154316b3339327231413351306d2f676974666c6f772d6d6f64656c2e3030312e706e67](/uploads/b0f69a58534cffd811d045848ae7a844/687474703a2f2f662e636c2e6c792f6974656d732f3369315a336e3154316b3339327231413351306d2f676974666c6f772d6d6f64656c2e3030312e706e67.png)

## CodePush

Upload maintenance versions via CodePush:

Install appcenter-cli

```
npm install -g appcenter-cli
```

Login to appcenter through your browser

```
appcenter login
```

Make sure `build.json` includes the intended version number (X.Y.Z) and `android/app/build.gradle` 
has `versionName "X.Y"` and `MARKETING_VERSION = X.Y` in `ios/damogoStore.xcodeproj/project.pbxproj`

Release a new Android version X.Y

```
appcenter codepush release-react -a wcoding.damogo/damogo-cust -t "X.Y" -d Production
```

Release a new iOS version X.Y

```
appcenter codepush release-react -a wcoding.damogo/damogo-cust-1 -t "X.Y" -d Production
```

If you have made changes to native dependencies, you won't be able to use CodePush, you'll have to distribute through Google Play and the App Store. You can use fastlane to automate uploading internal builds.

`cd ios && bundle exec fastlane beta`

`cd android && bundle exec fastlane internal`