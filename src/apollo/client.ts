import {ApolloClient, InMemoryCache, createHttpLink, from} from '@apollo/client'
import {NearbyStoresFieldsFragment} from 'src/apollo/generated'
import {envConfig} from 'src/config/envConfig'

import {onError} from '@apollo/client/link/error'

const errorLink = onError(({graphQLErrors, networkError}) => {
  if (graphQLErrors) {
    graphQLErrors.map(({message, locations, path}) =>
      console.log(
        `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
      )
    )
  }

  if (networkError) {
    console.log(`[Network error]: ${networkError}`)
  }
})

const link = from([
  errorLink,
  createHttpLink({uri: envConfig.graphQLUrl, useGETForQueries: true})
])

const client = new ApolloClient({
  link: link,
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
              if (
                existing &&
                existing.stores.length >= incoming.pageInfo.endCursor
              ) {
                console.log('if existing', existing)
                console.log('if incoming', incoming)
                return {...existing} // create new object so that object reference changes and list re-renders
              }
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
