import { ApolloClient, InMemoryCache } from '@apollo/client';
import {envConfig} from 'src/components/envConfig'

const client = new ApolloClient({
  uri: envConfig.graphQLUrl,
  cache: new InMemoryCache()
});
export default client