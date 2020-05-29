import React from 'react'
import {View, Text} from 'react-native'
import {Store, AppVersion} from './generated/graphql'
import { ApolloQueryResult } from 'apollo-boost'
import { TouchableOpacity } from 'react-native-gesture-handler'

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
