import React, { useState, useEffect } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_CUSTOMER_KEY } from "../graphQL/Queries";
import { CREATE_USER_SCENERIO } from "../graphQL/Mutations";


import "../css/LandingPage.css";
import FileUpload from "../components/file-upload.component";


import door from "../assets/images/door.png"
import logo from "../assets/images/logo.png"
import thumbnail from "../assets/images/thumbnail.png"
import qrcode from "../assets/images/qrcode.png"


const LandingPage = (props) => {

  var key = props.match.params.key;
  
  const [uploadImage, setUploadImage] = useState(null);
  const [keyState, setKeyState] = useState(false);

  const [uploadData, { data }] = useMutation(CREATE_USER_SCENERIO);
  var uuid = data?.createUserScenario?.id

  var userKey = useQuery(GET_CUSTOMER_KEY, { variables: { key: key } });


  useEffect(() => {
    if (!userKey.loading) {
      if (userKey?.data?.getCustomer?.key) {
        uploadData({ variables: { customerKey: key } });
        setKeyState(true)
      }
    }
  }, [userKey.loading])

  useEffect(() => {
    if (uploadImage) {
      uploadData({ variables: { customerKey: `${key}` } });
    }
  }, [uploadImage])

  if (userKey.loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;
  if (userKey.error) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }} ><p style={{  fontSize: 100 }}>Error &#x2620;</p></div>;
  if (uploadImage && uuid) {
    props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { imageUrl: uploadImage, key: key, uuid: uuid } })
  }
  const updateUploadedFiles = (file) =>
    setUploadImage(file)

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

            <FileUpload
              accept=".jpg,.png,.jpeg"
              label="Profile Image(s)"
              multiple
              updateFilesCb={updateUploadedFiles}
            />

            <div style={{ display: 'flex', marginTop: 20, alignItems: 'center', height: 100 }}>
              <img src={qrcode} style={{ width: 94, height: 94 }} />
              <div style={{ width: 300, marginLeft: 12, marginBottom: 20, display: 'flex', height: '100%', alignItems: 'flex-end' }}>
                <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
                  Don’t have pictures on your pc? {'\n'} Scan to proceed on your mobile.
              </label>
              </div>


            </div>
              <div
              onClick={ (e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}/examples`, state: { key: key, uuid: uuid } })
              }}
                style={{
                  border: 1,
                  cursor:'pointer',
                  borderStyle: "solid",
                  borderColor: "#219EBC",
                  borderRadius: 5,
                  height: 35,
                  alignItems: 'center',
                  maxWidth: 270,
                  marginTop:20

                }}>
                <div class="row" style={{ display: 'flex', alignItems: 'center', height:35, justifyContent:'center' }}>
                  <div style={{   marginTop:5 }}>
                    <img style={{ width: 18, height: 18 }} src={thumbnail} />
                  </div>
                  <div
                    id="step1-doorbutton"
                    style={{  marginLeft: 10 }}>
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
      </div>
    );
  }

  return null;
};

export default LandingPage;