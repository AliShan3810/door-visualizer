import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom'
import { useQuery, gql, useMutation } from "@apollo/client";
import { GET_CUSTOMER_KEY } from "../graphQL/Queries";
import { CREATE_USER_SCENERIO } from "../graphQL/Mutations";


import "../css/LandingPage.css";
import door from "../assets/images/door.png"
import logo from "../assets/images/logo.png"
import thumbnail1 from "../assets/images/thumbnail1.png"
import thumbnail from "../assets/images/thumbnail.png"
import qrcode from "../assets/images/qrcode.png"


const LandingPage = (props) => {
  const [uploadImage, setUploadImage] = useState(null);
  const [keyState, setKeyState] = useState(false);
  var key = props.match.params.key;

  const [uploadData, { data }] = useMutation(CREATE_USER_SCENERIO);

  //   const uploadFile=()=>{

  // uploadData({
  //   variables:{
  //     fileUpload: uploadImage
  //   }
  // })
  //   }
  var uuid = data?.createUserScenario?.id
  var userKey = useQuery(GET_CUSTOMER_KEY, { variables: { key: `${key}` } });
  useEffect(() => {
    if (!userKey.loading) {
      if (userKey.data.getCustomer.key) {
        setKeyState(true)
      }
    }
  }, [userKey.loading])

  useEffect(() => {
    if (!userKey.loading) {

    }
  }, [uploadImage])

  if (userKey.loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;
  if (userKey.error) return <p>Error :(</p>;

  if (uploadImage && uuid) {
    props.history.push({pathname:`/${key}/${key}/frameselection`, state:{imageUrl: uploadImage, key: key}})
  }
  if (keyState) {
    return (
      <div style={{ display: 'flex', flex: 1, justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flex: 0.4 }}>
          <img src={door} style={{ height: '100vh', objectFit: 'cover' }} alt="Door" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', flex: 0.6, justifyContent: 'center' }}>
          <img src={logo} style={{ height: 70, marginRight: 20, marginTop: 20, position: 'absolute', right: 0, top: 0 }} alt="Door" />

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginLeft: 100 }}>
            <div style={{}}>
              <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700, color: '#3A3A3A' }}>
                Hello!
            </label>
            </div>
            <div style={{ textAlign: 'justify', width: 320, marginTop: 5 }}>
              <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
                Visualize doors at your place.Simply share a picture of a
                wall opening or an existing door and we’ll do the rest.
            </label>
            </div>
            {/* <Link to="FrameSelection" style={{textDecoration: 'none'}}> */}
            <div className='step2-rbbox'>
              <div style={{ flexDirection: 'row', display: 'flex', justifyContent: 'center' }}>
                <form action="#" method="POST" enctype="multipart/form-data">
                  <input type="file" onChange={(img) => {setUploadImage(URL.createObjectURL(img.target.files[0]))
                uploadData({ variables: { customerKey: "asdadas" } });  
                }}
                    id="step2-uploadfile" hidden />
                </form>
                <div className='step2-rbbutton' style={{ flexDirection: 'row', display: 'flex', justifyContent: 'space-between', width: 150, height: 38, paddingRight: 25, paddingLeft: 20 }} >
                  <img src={thumbnail1} style={{ width: 20, height: 20, }} />
                  <div>
                    <label class="step2-rbblabel" for="step2-uploadfile">upload a picture</label>
                  </div>
                </div>
              </div>
            </div>
            {/* </Link> */}
            <div style={{ display: 'flex', marginTop: 20, alignItems: 'center', height: 100 }}>
              <img src={qrcode} style={{ width: 94, height: 94 }} />
              <div style={{ width: 300, marginLeft: 12, marginBottom: 20, display: 'flex', height: '100%', alignItems: 'flex-end' }}>
                <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
                  Don’t have pictures on your pc? {'\n'} Scan to proceed on your mobile.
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
                marginTop: 20,
                maxWidth: 260,
                alignItems: 'center',
                // flex:1

              }}>
              <Link  to={{ pathname: `/${key}/examples`, state: {key : key, uuid: uuid} }} style={{ textDecoration: 'none' }} >
                <div class="row" style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ marginLeft: 25, marginTop: 10 }}>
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
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <p></p>;
};

export default LandingPage;