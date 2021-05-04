
import React from 'react';
import { render } from 'react-dom';
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from, useQuery } from "@apollo/client";
import './index.css';
import App from './App';

const { REACT_APP_API_URL } = process.env
const client = new ApolloClient({
  uri: REACT_APP_API_URL,
  cache: new InMemoryCache(),
})

render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>,
  document.getElementById('root'),
);