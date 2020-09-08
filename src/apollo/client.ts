import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client'
import {envConfig} from 'src/config/envConfig'

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: createHttpLink({uri: envConfig.graphQLUrl, useGETForQueries: true})
})
export default client
