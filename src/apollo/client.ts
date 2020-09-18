import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client'
import {NearbyStoresFieldsFragment} from 'src/apollo/generated'
import {envConfig} from 'src/config/envConfig'

const client = new ApolloClient({
  link: createHttpLink({uri: envConfig.graphQLUrl, useGETForQueries: true}),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          nearbyStores: {
            keyArgs: ['parameters'],
            merge(
              existing: NearbyStoresFieldsFragment | undefined,
              incoming: NearbyStoresFieldsFragment
            ): NearbyStoresFieldsFragment {
              console.log('existing', existing)
              console.log('incoming', incoming)
              return {
                ...incoming,
                stores: [
                  ...((existing && existing.stores) || []),
                  ...incoming.stores
                ]
              }
            }
          }
        }
      }
    }
  })
})
export default client
