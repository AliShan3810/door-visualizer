import React, { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { Stage, Layer, Image } from 'react-konva';

import { GET_CUSTOMER_KEY } from "../graphQL/Queries";
import { CREATE_USER_SCENERIO } from "../graphQL/Mutations";


import "../css/LandingPage.css";
import FileUpload from "../components/file-upload.component";

import logo from "../assets/images/logo.png";
import arrow from "../assets/images/backArrow.png";
import doubleArrow from "../assets/images/double_arrow.png";
import AreaSelection from "../components/AreaSelection";
import door from "../assets/images/door.png"
import thumbnail from "../assets/images/thumbnail.png"
import qrcode from "../assets/images/qrcode.png"


const LandingPage = (props) => {

  var key = props.match.params.key;

  const [uploadImage, setUploadImage] = useState(null);
  const [keyValue, setKeyValue] = useState(null);
  const [selectionArea, setSelectionArea] = useState(false);

  const [uploadData, { data, loading }] = useMutation(CREATE_USER_SCENERIO);
  var uuid = data?.createUserScenario?.id

  var userKey = useQuery(GET_CUSTOMER_KEY, { variables: { key: key } });




  useEffect(() => {
    if (!loading && uuid) {
      props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { imageUrl: uploadImage } })
    }
  }, [loading])


  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);

  const [centerRectangleX, setCenterRectangleX] = useState(null);
  const [centerRectangleY, setCenterRectangleY] = useState(null);

  const [image, setImage] = useState(new window.Image());
  const [doubleArrowPath, setDoubleArrowPath] = useState(new window.Image());

  const imageRef = useRef();
  const doubleArrowImageRef = useRef();

  const heightCalculate = window.innerHeight - 10 - 30

  const calcImgWidth = (imageW, imageH) => {
    return heightCalculate * (imageW / imageH)
  }

  useEffect(() => {
    if (uploadImage) {
      const img = new window.Image();
      const doubleArroww = new window.Image();
      img.crossOrigin = "Anonymous";
      doubleArroww.crossOrigin = "Anonymous";
      img.src = uploadImage
      doubleArroww.src = doubleArrow
      setImage(img);
      setDoubleArrowPath(doubleArroww)
      setActualImageDimensions(uploadImage);
    }
  }, [uploadImage]);

  const imageWidth = calcImgWidth(imgW, imgH);

  useEffect(() => {

    setCenterRectangleX(imageWidth / 2 - selectionWidth / 2)

  }, [imageWidth, heightCalculate])


  useEffect(() => {
    if (!userKey.loading) {
      if (userKey?.data?.getCustomer?.key) {
        setKeyValue(userKey?.data?.getCustomer?.key)
      }
    }
  }, [userKey.loading])


  useEffect(() => {
    if (!loading && uuid) {
      props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { imageUrl: uploadImage } })
    }
  }, [loading])

  if (selectionArea) {
    uploadData({ variables: { customerKey: key, doorLocationStart: Math.floor(centerRectangleX), doorLocationEnd: Math.floor(centerRectangleY) } });
  }
  useEffect(() => {
    if (imageWidth < heightCalculate) {
    uploadData({ variables: { customerKey: key, doorLocationStart: Math.floor(centerRectangleX), doorLocationEnd: Math.floor(centerRectangleY) } });
    setSelectionArea(true)
    }
  }, [imageWidth])

  var subWidth = window.innerWidth - imageWidth;
  
  const setActualImageDimensions = (path) => {
    const img = new window.Image();
    img.src = path
    img.onload = function () {
      setImgW(this.width);
      setImgH(this.height);
    }
  }
  const selectionWidth = 400;

  if (userKey.loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;
  if (userKey.error) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }} ><p style={{ fontSize: 100 }}>Error &#x2620;</p></div>;

  if (uploadImage && (imageWidth < heightCalculate) && uuid) {
    props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { imageUrl: uploadImage } })
  }

  const updateUploadedFiles = (file) => {

    setUploadImage(file)

  }

  if (keyValue && !uploadImage) {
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
              onClick={(e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}/examples` })
              }}
              style={{
                border: 1,
                cursor: 'pointer',
                borderStyle: "solid",
                borderColor: "#219EBC",
                borderRadius: 5,
                height: 35,
                alignItems: 'center',
                maxWidth: 270,
                marginTop: 20

              }}>
              <div class="row" style={{ display: 'flex', alignItems: 'center', height: 35, justifyContent: 'center' }}>
                <div style={{ marginTop: 5 }}>
                  <img style={{ width: 18, height: 18 }} src={thumbnail} />
                </div>
                <div
                  id="step1-doorbutton"
                  style={{ marginLeft: 10 }}>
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

  if (imageWidth > heightCalculate) {
    return (
      <div style={{ flexDirection: 'row', display: 'flex', flex:1, justifyContent: 'center' }}>
        <div style={{ position: "absolute", zIndex: 1, top: 10, left: 135 }}>
          <div
            onClick={(e) => {
              e.preventDefault();
              setUploadImage(null)
            }}
            style={{
              cursor: 'pointer',
              backgroundColor: "#219EBC",
              width: 35,
              borderRadius: 40,
              height: 35,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={arrow}
              style={{ width: 25, objectFit: "fill" }}
              alt="Door"
            />
          </div>
        </div>
        <div style={{ marginTop: 10, marginBottom: 30 }}>
          <Stage x={0} y={0} width={imgW > imageWidth ? imageWidth - subWidth : imageWidth} height={heightCalculate}>
            <Layer>
              <Image
                x={0}
                y={0}
                image={image}
                ref={imageRef}
                width={imgW > imageWidth ? imageWidth - subWidth : imageWidth}
                height={heightCalculate}
                fillEnabled={false}
                opacity={1}
              />

              <AreaSelection centerRectangleX={centerRectangleX} centerRectangleY={centerRectangleY} setCenterRectangleX={setCenterRectangleX} setCenterRectangleY={setCenterRectangleY} selectionWidth={selectionWidth} doubleArrowPath={doubleArrowPath} doubleArrowImageRef={doubleArrowImageRef} />

            </Layer>
          </Stage>
        </div>
        <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 80, marginRight:30 }}>
          <div style={{ marginLeft: 40 }}>
            <label style={{ fontFamiy: "Roboto", marginLeft: -4, color: '#3A3A3A', fontSize: 70, fontWeight: 700 }}>
              Nice!
            </label>
            <div style={{ textAlign: "justify", width: 280, marginTop: 20 }}>
              <label
                style={{ fontFamily: "Roboto", color: '#3A3A3A', fontStyle: 'normal', fontSize: 20, fontWeight: 400 }}
              >
                Now please help us place your door properly.
                Drag this window to the center of your existing door or wall opening.
              </label>
            </div>
            <div onClick={async (e) => {
              e.preventDefault();
              await uploadData({ variables: { customerKey: key, doorLocationStart: Math.floor(centerRectangleX), doorLocationEnd: Math.floor(centerRectangleY) } });

            }} style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 35 }}>
              {!loading && <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize:20, fontWeight: 700 }}>
                Done
                </label>}
              {loading && <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 30, fontWeight: 'bolder' }}>
                 &#x25cc;
                </label>}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null;
};

export default LandingPage;