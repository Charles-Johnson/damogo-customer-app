import {ApolloClient, InMemoryCache, createHttpLink, from} from '@apollo/client'
import {NearbyStoresFieldsFragment} from 'src/apollo/generated'

import {onError} from '@apollo/client/link/error'
import BuildConfig from '../../build.json'
import {
  envConfigProduction,
  envConfigStaging,
  envConfigLocal
} from 'src/config/envConfig'

// TODO
// Temporary solution for script to work
// doesnt work with the button for env switch, button is disabled
const graphQLUrl =
  BuildConfig.server === 'production'
    ? envConfigProduction.graphQLUrl
    : BuildConfig.server === 'staging'
    ? envConfigStaging.graphQLUrl
    : envConfigLocal.graphQLUrl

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
  createHttpLink({uri: graphQLUrl, useGETForQueries: true})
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
                return existing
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
