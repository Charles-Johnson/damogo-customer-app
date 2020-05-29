import React from 'react'
import {useQuery} from '@apollo/react-hooks'
import {STORE_QUERY} from './apollo/queries'
import AllStoresList from './AllStoresList'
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
