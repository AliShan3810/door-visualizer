import React, { useEffect, useState } from "react";
import './index.css'
import { Route, BrowserRouter, Redirect } from 'react-router-dom'
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from, useQuery } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { GET_CUSTOMER_KEY, GET_USER_SCENERIO_ID } from "./graphQL/Queries";

import Landing from './pages/Landing';
import ExampleImages from './pages/Examples';
import Refine from './pages/Refine';
import ImageVisualization from './pages/ImageVisualization/index';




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
      <Route exact path="/">
        <Redirect to="/demo" />
      </Route>
      <Route path="/:key" exact component={Landing} />
      <Route path="/:key/examples" component={ExampleImages} />
      <Route path="/:key/:uuid/refine" component={Refine} />
      <Route path="/:key/:uuid/doors" component={ImageVisualization} />
    </ BrowserRouter >
  )

}

export default App;