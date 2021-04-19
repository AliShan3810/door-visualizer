
import React from 'react';
import { render } from 'react-dom';
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from, useQuery } from "@apollo/client";
import './index.css';
import App from './App';

const client = new ApolloClient({
  // uri: 'https://cors-anywhere.herokuapp.com/https://door-visualizr-backend-mock.vercel.app/api/graphql',
  uri: 'https://door-visualizr-backend-mock.vercel.app/api/graphql',
  cache: new InMemoryCache(),
  // uri: 'https://48p1r2roz4.sse.codesandbox.io',
})

render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>,
  document.getElementById('root'),
);