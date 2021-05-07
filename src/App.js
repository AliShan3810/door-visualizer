import React from "react";
import './index.css'
import { Route, BrowserRouter, Redirect } from 'react-router-dom'


import Landing from './pages/Landing';
import ExampleImages from './pages/Examples';
import Refine from './pages/Refine';
import ImageVisualization from './pages/ImageVisualization/index';




const App = () => {

  return (
    <BrowserRouter>
      <Route exact path="/">
        <Redirect to="/demo" />
      </Route>
      <Route path="/:key" exact component={Landing} />
      <Route path="/:key/examples" component={ExampleImages} />
      <Route path="/:key/:uuid/refine" component={Refine} />
      <Route path="/:key/:uuid/doors/:doorId?" component={ImageVisualization} />
    </ BrowserRouter >
  )

}

export default App;