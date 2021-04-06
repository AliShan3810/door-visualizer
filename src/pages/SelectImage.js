import React from "react";
import "../css/LandingPage.css";
import door from "../assets/images/door.png"
import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import door1 from "../assets/images/door1.png"
import door2 from "../assets/images/door2.png"
import door3 from "../assets/images/door3.png"
import door4 from "../assets/images/door4.png"
import door5 from "../assets/images/door5.png"
import door6 from "../assets/images/door6.png"
import door7 from "../assets/images/door7.png"


const SelectImage = () => {
  return (
    <div style={{ flexDirection: 'row', display: 'flex' }}>
      <div style={{ height: '100%' }}>
        <img src={door} style={{ height: '100vh', objectFit: 'cover' }} alt="Door" />
      </div>
      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flexDirection: 'column', width: 750, marginLeft: 50, paddingTop: 130 }}>
        <div style={{ marginBottom: 50, }}>
          <img src={arrow} style={{ width: 50, objectFit: 'fill' }} alt="Door" />
        </div>
        <div style={{ width: 300, }}>
          <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700 }}>
            Choose an image
          </label>
        </div>

        <div style={{ display: 'flex', marginTop: 30 }}>
          <div style={{ width: 350, }}>
            <label style={{ fontFamily: 'Roboto', marginLeft: 15, fontSize: 15, fontWeight: 500 }}>
              Horizontals
            </label>
            <div style={{ display: 'flex', padding: 15 }}>
              <div style={{ marginBottom: 0, }}>
                <img src={door1} style={{ width: 150, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door2} style={{ width: 150, objectFit: 'fill' }} alt="Door" />
              </div>
            </div>
            <div style={{ display: 'flex', paddingRight: 15, paddingLeft: 15, paddingBottom: 15 }}>
              <div style={{}}>
                <img src={door3} style={{ width: 150, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door4} style={{ width: 150, objectFit: 'fill' }} alt="Door" />
              </div>
            </div>
          </div>
          <div style={{ width: 350, }}>
            <label style={{ fontFamily: 'Roboto-Ragular', fontSize: 15,marginLeft: 15, fontWeight: 500 }}>
              Verticals
            </label>
            <div style={{ display: 'flex', padding: 15 }}>
              <div style={{ marginBottom: 0, }}>
                <img src={door5} style={{ width: 100, height: 120, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door6} style={{ width: 100, height: 120, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door6} style={{ width: 100, height: 120, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door7} style={{ width: 100, height: 120, objectFit: 'fill' }} alt="Door" />
              </div>
            </div>
            <div style={{ display: 'flex', paddingRight: 15, paddingLeft: 15, paddingBottom: 15 }}>
              <div style={{ marginBottom: 50, }}>
                <img src={door5} style={{ width: 100, height: 120, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door6} style={{ width: 100, height: 120, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door6} style={{ width: 100, height: 120, marginRight: 15, objectFit: 'fill' }} alt="Door" />
              </div>
              <div style={{}}>
                <img src={door6} style={{ width: 100, height: 120, objectFit: 'fill' }} alt="Door" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SelectImage;
