import React, { useEffect, useState } from "react";
import './index.css'
import { Route, BrowserRouter } from 'react-router-dom'
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from, useQuery } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { GET_CUSTOMER_KEY, GET_USER_SCENERIO_ID } from "./graphQL/Queries";

import GetExampleImages from './components/GetExampleImages';

import LandingPage from './pages/LandingPage';
import SelectImage from './pages/SelectImage';
import FrameSelection from './pages/FrameSelection';
import ImageVisualization from './pages/ImageVisualization';




const App = () => {

  // const [uuid, setUuid] = useState('')
  // const [key, setKey] = useState('')

  // var userUuid = useQuery(GET_USER_SCENERIO_ID)

  // var userKey = useQuery(GET_CUSTOMER_KEY)


  // useEffect(() => {

  //   if (!userUuid.loading && !userKey.loading) {
  //     setUuid(userUuid.data.getUserScenario.id)
  //     setKey(userKey.data.getCustomer.key)
  //   }

  // }, [userUuid.loading, userKey.loading])

  // if (userUuid.loading && userKey.loading) return <p>Loading...</p>;
  // if (userUuid.error && userKey.error) return <p>Error :(</p>;

  return (
    <BrowserRouter>
      {/* <Route exact path="/" component={App} /> */}

      <Route path="/:key" exact component={LandingPage} />
      <Route path="/:key/examples" component={SelectImage} />
      <Route path="/:key/:uuid/frameselection" component={FrameSelection} />
      <Route path="/:key/:uuid/imagevisualization" component={ImageVisualization} />
    </ BrowserRouter >
  )

}

export default App;