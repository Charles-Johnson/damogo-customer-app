* [Project set up](#Setting-up-project)
* [Project Structure Conventions](#Project-Structure-Conventions)

App processes/ logic [here](https://drive.google.com/file/d/18OaN38da0f8wdbyBZbvUWCsYC6nlZlJs/edit)

# Setting Up Project:

- MacOS
- Node.js version 10.15.3 (recommended to install [Node Version Manager](https://www.codementor.io/@mercurial/how-to-install-node-js-on-macos-sierra-mphz41ekk))
- [Android Studio](https://developer.android.com/studio/?gclid=EAIaIQobChMIivKTiNa55gIVx6mWCh2xkwBeEAAYASAAEgKsdvD_BwE)
- Environment Variables:
~/.bash_profile ( or `~/.zshrc` if you are using zsh)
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

- Run from the project root directory e.g. `npx ts-node build.ts` will change the environment to `staging` and ask if you want to build the app(and OS).
- npx ts-node build.ts `[production|staging|localhost]` `[version]` version is only for production builds.
- To run on a localhost you will need to setup the damogo-back project and start XAMPP.

- If you didn't run the application from `npx ts-node build.ts` you can run it separately 
Run the application:
- `npm run cleaning`
- `npm run damogo`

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
> In case of appcenter error due to hermes engine, copy paste `node_modules/hermes-engine` and rename `hermes-engine copy` into `hermesvm`
If you have made changes to native dependencies, you won't be able to use CodePush, you'll have to distribute through Google Play and the App Store. You can use fastlane to automate uploading internal builds.

`cd ios && bundle exec fastlane beta`

`cd android && bundle exec fastlane internal`
# Project Structure Conventions


### A top-level folders structure

    .
    ├── src                     # Source files
    │   ├── apollo              # reusable graphql mutaions, queries and fragments
    │   ├── assets              # static files
    │   ├── components          # Reusable components
    │   ├── config              # contain config files such as Lang.ts and Config.ts
    │   ├── damogo-ui           # damogo-ui submodule
    │   ├── damogo-models       # damogo modules submodule
    │   ├── hooks               # reusable hooks
    │   ├── navigation          # Navigation stacks configurations
    │   ├── services            # Services files
    │   ├── screens             # navigation screens
    │   ├── utils               # Includes reusable utility functions
    │   ├── index.js            # Entry point
    └── README.md

> Use short lowercase names at least for the top-level files and folders except
> `LICENSE`, `README.md`

### `screens` directory inner structure

    .
    ├── screens
    │   ├── StoresList                    # Screen Folder are written in PascalCase
    │   │   ├── apollo                    # Local mutations, queries and fragments
    │   │   ├── hooks                     # Local hooks that only be used in StoresList screen
    │   │   ├── components                # View components which only receives props and renders data
    │   │   │   ├── AllStoresList.tsx     # Entry View component for AllStoresListScreen
    │   │   │   ├── StoreItem.tsx         # View component that will be used in AllStoresList.tsx component
    │   │   ├── AllStoresListScreen.tsx   # Screen (Container) component includes all data fetching and business logic
    │   │   ├── index.ts                  # to export component
    │   ├── StoreOffers
    │   ├── ...
    │   └── index.ts
    │__ ...

Often it is beneficial to include all related files like `apollo` and local `components` in each screen itself, so that if project becomes large, it will be easy to keep all files organized.

If the screen does not contain data fetching/API calls, and it consists of only one component, then there is no need to create a seperate folder for that single component. Just add `Screen` postfix to component and place it directly in the `screens` directory. 

> **_NOTE:_**
> Reusable `apollo` operations and `components` are kept in `src/apollo` and `src/components` respectively to reduce repetition (DRY)

### Container and View folder structure example

    .
    ├── StoresList
    │   ├── components
    │   │   ├── AllStoresList.tsx
    │   │   ├── StoreItem.tsx .tsx
    │   ├── AllStoresListScreen.tsx
    │   └── index.ts
    │__ ...

`AllStoresListScreen.tsx`

```javascript
import React from 'react'
import {useQuery} from '@apollo/client'
import {STORE_QUERY} from './apollo/queries'
import AllStoresList from './components/AllStoresList'
import {Store, AppVersion} from './generated/graphql'

type Variables = {version: AppVersion}

const version = {
  major: 1,
  minor: 4,
  patch: 0
}

const AllStoresListScreen = () => {
  const options = {
    variables: {version}
  }
  const {data, error, loading, refetch} = useQuery<Store[], Variables>(
    STORE_QUERY,
    options
  )

  const refetchStores = () => {
    // all the business logic here
    refetch({version})
  }

  return (
    <AllStoresList
      stores={data}
      loading={loading}
      error={error}
      refetchStores={refetchStores}
    />
  )
}

export default AllStoresListScreen
```

`components/AllStoresList.tsx`

```javascript

import React from 'react'
import {View, Text, TouchableOpacity} from 'react-native'
import {Store} from './generated/graphql'

type Prop = {
  stores: Store[] | undefined
  loading: boolean
  error: any
  refetchStores: () => void
}
const AllStoresList = (props: Prop) => {
  const {stores, refetchStores} = props
  return (
    <View>
      {stores?.map(store => (
        <Text>{store.name.latin}</Text>
      ))}
      <TouchableOpacity onPress={refetchStores}>Refetch</TouchableOpacity>
    </View>
  )
}
export default AllStoresList

```

> We fetch data and do business logic in Screen components (Containers). If presentaional component needs to trigger an action that interacts with backend, we will create a function and pass it as a prop (like refetchStores function).

---
