import React from "react";
import "../css/LandingPage.css";
import door from "../assets/images/door.png"
import logo from "../assets/images/logo.png"
import thumbnail1 from "../assets/images/thumbnail1.png"
import thumbnail from "../assets/images/thumbnail.png"
import qrcode from "../assets/images/qrcode.png"


const LandingPage = () => {
  return (
    <div style={{ flexDirection: 'row' }}>
      <div style={{ height: '100%' }}>
        <img src={door} style={{ position: 'absolute', width: 600, objectFit: 'fill' }} alt="Door" />
      </div>
      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flexDirection: 'column', width: 500, marginLeft: 640, paddingTop: 100 }}>
        <div style={{}}>
          <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700 }}>
            Hello!
          </label>
        </div>
        <div style={{ textAlign: 'justify', width: 300, marginTop: 5 }}>
          <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
            Visualize doors at your place.Simply share a picture of a
            wall opening or an existing door and we’ll do the rest.
          </label>
        </div>
        <div className='step2-rbbox'>
          <div style={{ flexDirection: 'row', display: 'flex', justifyContent: 'center' }}>
            <form action="{% url 'upload' %}" method="POST" enctype="multipart/form-data">
              <input name="source" type="file" id="step2-uploadfile" hidden />
            </form>
            <div className='step2-rbbutton' style={{ flexDirection: 'row', display: 'flex', justifyContent: 'center' }} >
              <img src={thumbnail1} style={{ width: 20, height: 20, marginLeft: 15 }} />
              <div style={{ paddingLeft: 15, paddingRight: 15 }}>
                <label class="step2-rbblabel" for="step2-uploadfile">upload a picture</label>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 20, alignItems: 'center', height: 100 }}>
          <img src={qrcode} style={{ width: 94, height: 94 }} />
          <div style={{ marginLeft: 12, marginTop: 50 }}>
            <label style={{ fontFamily: 'Roboto', color: '#3A3A3A', fontStyle: 'normal', fontWeight: 400, fontSize: 15, lineHeight: 20 }}>
              Don’t have pictures on your pc?Scan to proceed on your mobile.
            </label>
          </div>
        </div>
        <div
          style={{
            display: "inline-block",
            padding: "0px 25px 0px 15px",
            margin: 5,
            border: 1,
            borderStyle: "solid",
            borderColor: "#219EBC",
            borderRadius: 5,
            height: 38,
            marginTop: 10
          }}>
          <div class="row" style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ marginLeft: 15, marginTop: 10 }}>
              <img style={{ width: 18, height: 18 }} src={thumbnail} />
            </div>
            <div
              id="step1-doorbutton"
              style={{ marginTop: 5, marginLeft: 10 }}>
              <label
                class="step2-rbblabel"
                style={{ fontFamily: 'Roboto', fontSize: 18, fontWeight: 400, color: '#2193BC' }}>
                or use one of our images
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
