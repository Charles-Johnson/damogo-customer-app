# Folder Structure Proposal

> Folder structure options and naming conventions project

### A typical top-level directory layout

    .
    ├── app                     # Source files
    │   ├── apollo              # reusable graphql mutaions, queries and fragments
    │   ├── assets              # static files
    │   ├── components          # Reusable components
    │   ├── config              # contain config files such as Lang.ts and Config.ts
    │   ├── damogo-ui           # damogo-ui submodule
    │   ├── damogo-models       # damogo modules submodule
    │   ├── hooks               # reusable hooks
    │   ├── services            # Services files
    │   ├── screens             # navigation screens
    │   ├── utils               # Includes reusable utility functions
    │   ├── index.js            # Entry point
    └── README.md

> Use short lowercase names at least for the top-level files and folders except
> `LICENSE`, `README.md`

### Screens Folder structure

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

> **_NOTE:_**
> Reusable `apollo` operations and `components` are kept in `app/apollo` and `app/components` respectively to reduce repetition (DRY)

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
import {useQuery} from '@apollo/react-hooks'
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
