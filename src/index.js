import React from 'react'
import ReactDOM from 'react-dom'
import './index.css'
import { Route, BrowserRouter } from 'react-router-dom'
import App from './App'
import LandingPage from './pages/LandingPage';
import SelectImage from './pages/SelectImage';
import FrameSelection from './pages/FrameSelection';
import ImageVisualization from './pages/ImageVisualization';


const routs = (
  < BrowserRouter >
    {/* <Route exact path="/" component={App} /> */}
    <Route path="/" exact component={LandingPage} />
    <Route path="/SelectImage" component={SelectImage} />
    <Route path="/FrameSelection" component={FrameSelection} />
    <Route path="/ImageVisualization" component={ImageVisualization} />
  </ BrowserRouter >
);

ReactDOM.render(routs, document.getElementById('root'))