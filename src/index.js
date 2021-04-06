import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import LandingPage from '../src/pages/LandingPage'
import SelectImage from '../src/pages/SelectImage'
import FrameSelection from '../src/pages/FrameSelection'
import ImageVisualization from '../src/pages/ImageVisualization'
import reportWebVitals from './reportWebVitals';

ReactDOM.render(
  <React.StrictMode>
{/* Uncomment pages below App to check design */}

    <App />
    {/* <LandingPage/> */}
  </React.StrictMode>,
  document.getElementById('root')
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
