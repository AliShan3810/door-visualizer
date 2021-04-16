import React from 'react'
import ReactDOM from 'react-dom'
import './index.css'
import { Route, BrowserRouter } from 'react-router-dom'
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from, useQuery } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import  {GET_CUSTOMER_KEY}  from "./graphQL/Queries";

import GetExampleImages from './components/GetExampleImages';

import App from './App'
import LandingPage from './pages/LandingPage';
import SelectImage from './pages/SelectImage';
import FrameSelection from './pages/FrameSelection';
import ImageVisualization from './pages/ImageVisualization';




const client = new ApolloClient({
  uri: 'https://cors-anywhere.herokuapp.com/https://door-visualizr-backend-mock.vercel.app/api/graphql',
  cache: new InMemoryCache()
})



const routs = (
  <ApolloProvider client={client}>
  <BrowserRouter>
    {/* <Route exact path="/" component={App} /> */}
    <Route path="/:key" exact component={LandingPage} />
    <Route path="/:key/examples" component={SelectImage} />
    <Route path="/:key/:uuid/frameselection" component={FrameSelection} />
    <Route path="/:key/:uuid/imagevisualization" component={ImageVisualization} />
  </ BrowserRouter >
  </ApolloProvider>

);

ReactDOM.render(routs, document.getElementById('root'))