import ApolloClient from 'apollo-boost'

const client = new ApolloClient({
  uri: 'https://staging.damogo.co.kr/graphql'
})
export default client
