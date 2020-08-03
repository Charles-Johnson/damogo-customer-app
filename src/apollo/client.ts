import ApolloClient from 'apollo-boost'
import {envConfig} from 'src/components/envConfig'

const client = new ApolloClient({
  uri: envConfig.graphQLUrl
})
export default client
