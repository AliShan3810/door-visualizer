import logo from './logo.svg';
import './App.css';
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import GetExampleImages from './components/GetExampleImages';


// const errorLink = (({ graphqlErrors, networkErrors }) => {

//   if (graphqlErrors) {
//     graphqlErrors.map(({ message, location, path }) => {

//       alert(`GraphQl errors ${message}`)

//     })
//   }
// })

// const link = from([
//   errorLink,
//   new HttpLink({ uri: 'https://cors-anywhere.herokuapp.com/https://door-visualizr-backend-mock.vercel.app/api/graphql' })
// ])

const client = new ApolloClient({
  uri: 'https://cors-anywhere.herokuapp.com/https://door-visualizr-backend-mock.vercel.app/api/graphql',
  cache: new InMemoryCache()
})

function App() {
  return (
    <ApolloProvider client={client}>
      <GetExampleImages />
    </ApolloProvider>
  );
}

export default App;
