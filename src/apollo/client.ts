import {ApolloClient, InMemoryCache, createHttpLink, from} from '@apollo/client'
import {NearbyStoresFieldsFragment} from 'src/apollo/generated'
import {envConfig} from 'src/config/envConfig'

import {onError} from '@apollo/client/link/error'
import Config from 'src/config/Config'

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
                Config.log(3, '1st if existing', existing)
                Config.log(3, '1st if incoming', incoming)
                return {...existing} // create new object so that object reference changes and list re-renders
              }
              if (
                existing &&
                incoming &&
                existing.stores[existing.stores.length - 1] &&
                incoming.stores[incoming.stores.length - 1]
              ) {
                const lastExisting = existing.stores[existing.stores.length - 1]
                const lastIncoming = incoming.stores[incoming.stores.length - 1]

                if (
                  (lastExisting.id &&
                    lastIncoming.id &&
                    lastExisting.id === lastIncoming.id) ||
                  //@ts-ignore
                  (lastExisting.__ref &&
                    //@ts-ignore
                    lastIncoming.__ref &&
                    //@ts-ignore
                    lastExisting.__ref === lastIncoming.__ref)
                ) {
                  return {...existing} // create new object so that object reference changes and list re-renders
                }
              }
              Config.log(3, 'existing', existing)
              Config.log(3, 'incoming', incoming)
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
