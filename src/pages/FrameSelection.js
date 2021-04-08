import React from "react";
import { Link } from 'react-router-dom'

import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import circle from "../assets/images/circle.png"
import door5 from "../assets/images/door5.png"


const FrameSelection = () => {
  return (
    <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
      <div style={{ flex: 0.3, marginTop: 20, marginRight: 20, display: 'flex', justifyContent: 'flex-end' }}>
        <Link to="/">
          <div style={{ backgroundColor: '#219EBC', width: 40, borderRadius: 40, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={arrow} style={{ width: 25, objectFit: 'fill' }} alt="Door" />
          </div>
        </Link>
      </div>
      <div style={{ flex: 0.3 }}>
        <img src={door5} style={{ height: '100vh', objectFit: 'cover' }} alt="Door" />
      </div>
      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flex: 0.4, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ marginLeft: 30, }}>
          <div style={{ marginBottom: 30, }}>
            <img src={circle} style={{ width: 150, borderRadius: 150, objectFit: 'fill' }} alt="Door" />
          </div>
          <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700 }}>
            Nice!
          </label>
          <div style={{ textAlign: 'justify', width: 300, marginTop: 5 }}>
            <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
              Now please help us place your door properly. Pull these dots all the way to the outermost edges of your wall opening or existing door frame.
          </label>
          </div>
          <Link to="ImageVisualization" style={{textDecoration: 'none'}}>
            <div style={{ backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 20 }}>
              <label style={{ fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                Done
              </label>
            </div>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default FrameSelection;
