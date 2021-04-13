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
    <Route path="/<key>" exact component={LandingPage} />
    <Route path="/<key>/Examples" component={SelectImage} />
    <Route path="/<key>/<UUID>/FrameSelection" component={FrameSelection} />
    <Route path="/<key>/<UUID>/ImageVisualization" component={ImageVisualization} />
  </ BrowserRouter >
);

ReactDOM.render(routs, document.getElementById('root'))