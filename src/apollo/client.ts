import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client'
import {envConfig} from 'src/components/envConfig'

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: createHttpLink({uri: envConfig.graphQLUrl, useGETForQueries: true})
})
export default client
