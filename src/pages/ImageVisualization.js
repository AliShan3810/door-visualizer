import React from "react";
import { Link } from 'react-router-dom'

import "../css/ImageVisualization.css";
import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import camera from "../assets/images/camera.png"
import share from "../assets/images/share.png"
import rightArrow from "../assets/images/rightArrow.png"
import downArrow from "../assets/images/downArrow.png"
import door5 from "../assets/images/door5.png"
import door8 from "../assets/images/door8.png"
import door9 from "../assets/images/door9.png"
import door10 from "../assets/images/door10.png"
import door11 from "../assets/images/door11.png"


const FrameSelection = () => {

  const images = [
    { id: 1, image: door8 },
    { id: 2, image: door9 },
    { id: 3, image: door10 },
    { id: 4, image: door11 },
    { id: 5, image: door8 },
    { id: 6, image: door9 },
    { id: 7, image: door10 },
    { id: 8, image: door11 },
    { id: 9, image: door8 },
    { id: 10, image: door9 },
    { id: 11, image: door10 },
    { id: 12, image: door11 },
  ]

  return (
    <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>

      <div style={{ marginTop: 35, marginLeft: 90, position: 'absolute', display: 'flex', flexDirection: 'column', }}>
        <Link to="/<key>/<UUID>/FrameSelection">
          <div style={{ backgroundColor: '#219EBC', width: 40, borderRadius: 40, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={arrow} style={{ width: 20, objectFit: 'fill' }} alt="Door" />
          </div>
        </Link>
        <div class='camera' style={{ position: 'absolute', marginTop: 60, alignItems: 'center', justifyContent: 'center' }}>
          <img src={camera} style={{ width: 20, objectFit: 'fill', alignSelf: 'center' }} alt="Door" />
        </div>

      </div>
      <div style={{ flex: 0.3, height: '100%', marginTop: 30, marginLeft: 150 }}>
        <img src={door5} style={{ height: '100vh', objectFit: 'contain', }} alt="Door" />
      </div>
      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flex: 0.6, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ marginLeft: 30, marginTop: 55 }}>
          <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700 }}>
            VISUALIZE
          </label>
          <div style={{ textAlign: 'justify', width: 300, marginBottom: 25, marginTop: 5 }}>
            <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
              Scroll through our range of doors and pick one you like.
          </label>
          </div>

          <div style={{ display: 'flex' }}>
            <div style={{ marginTop: 150, position: 'absolute', display: 'flex', flexDirection: 'column', }}>
              <div class="icon1" style={{}}>
                <img src={rightArrow} style={{ width: 26, objectFit: 'fill' }} alt="Door" />
              </div>
              <div class="icon2" style={{}}>
                <img src={downArrow} style={{ width: 15, objectFit: 'fill', }} alt="Door" />
              </div>
              <div class="icon3" style={{}}>
                <img src={share} style={{ width: 20, objectFit: 'fill' }} alt="Door" />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', marginRight: 100, marginLeft: 100 }}>
              {images.map((item, index) => {
                return (
                  <div key={index} style={{}}>
                    <img src={item.image} style={{ width: 100, height: 180, marginTop: 15, marginRight: 15, objectFit: 'fill' }} alt="Door" />
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default FrameSelection;
