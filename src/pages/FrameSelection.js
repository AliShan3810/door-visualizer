import React, { useEffect, useState, useRef } from "react";
import { Stage, Layer, Image } from 'react-konva';
import { useQuery, useMutation } from "@apollo/client";

import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import circle from "../assets/images/circle.png"
import doubleArrow from "../assets/images/double_arrow.png"
import BorderSelection from "../components/BorderSelection";
import AreaSelection from "../components/AreaSelection";
import { GET_USER_SCENERIO_ID } from "../graphQL/Queries";
import { UPLOAD_START_END_LOCATION, REFINE_CORNERS } from "../graphQL/Mutations";


const FrameSelection = (props) => {
  const imagePath = props.location.state?.imageUrl
  const key = props.location.state?.key
  const uuid = props.location.state?.uuid
  const { loading, error } = useQuery(GET_USER_SCENERIO_ID, { variables: { uuid: uuid } });
  const [uploadStartEndPoints] = useMutation(UPLOAD_START_END_LOCATION);
  const [refineCorners,] = useMutation(REFINE_CORNERS);

  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);

  const [centerRectangleX, setCenterRectangleX] = useState(null);
  const [centerRectangleY, setCenterRectangleY] = useState(null);
  const [selectionState, setSelectionState] = useState(null);
  const [x, setx] = useState(0);
  const [y, sety] = useState(0);
  const [x2, setx2] = useState(0);
  const [y2, sety2] = useState(0);
  const [x3, setx3] = useState(0);
  const [y3, sety3] = useState(0);
  const [x4, setx4] = useState(0);
  const [y4, sety4] = useState(0);
  const [image, setImage] = useState(new window.Image());
  const [borderImage, setBorderImage] = useState(new window.Image());
  const [doubleArrowPath, setDoubleArrowPath] = useState(new window.Image());
  const imageRef = useRef();
  const borderImageRef = useRef();
  const doubleArrowImageRef = useRef();
  const heightCalculate = window.innerHeight - 10 - 30
  const calcImgWidth = (imageW, imageH) => {
    return heightCalculate * (imageW / imageH)
  }
  useEffect(() => {
    const img = new window.Image();
    const doubleArroww = new window.Image();
    img.crossOrigin = "Anonymous";
    doubleArroww.crossOrigin = "Anonymous";
    img.src = imagePath
    doubleArroww.src = doubleArrow
    setImage(img);
    setDoubleArrowPath(doubleArroww)
    setActualImageDimensions(imagePath);
  }, []);

  const imageWidth = calcImgWidth(imgW, imgH);

  useEffect(() => {
    if (imageWidth < heightCalculate) {
      setx(selectionWidth * 0.2)
      sety(centerRectangleY + selectionWidth * 0.2)
      setx2(selectionWidth * 0.2)
      sety2(centerRectangleY + selectionWidth * 1.65)
      setx4(selectionWidth * 0.9)
      sety4(selectionWidth * 0.2)
      setx3(selectionWidth * 0.9)
      sety3(centerRectangleY + selectionWidth * 1.65)
      setSelectionState(false)

    }
    else {

      setSelectionState(true)
    }
    setCenterRectangleX(imageWidth / 2 - selectionWidth / 2)

  }, [imageWidth, heightCalculate])



  console.log('data', selectionState, imageWidth, heightCalculate);

  const setActualImageDimensions = (path) => {
    const img = new window.Image();
    img.src = path
    img.onload = function () {
      setImgW(this.width);
      setImgH(this.height);
    }
  }
  const selectionWidth = 400;

  if (loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;
  if (error) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }} ><p style={{ fontSize: 100 }}>Error &#x2620;</p></div>;

  return (
    imageWidth > heightCalculate ?
      (
        <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
          <div style={{ position: "absolute", zIndex: 1, top: 10, left: 10 }}>
            <div
              onClick={(e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}` })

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
            <Stage x={0} y={0} width={imageWidth} height={heightCalculate}>
              <Layer>
                <Image
                  x={0}
                  y={0}
                  image={image}
                  ref={imageRef}
                  width={imageWidth}
                  height={heightCalculate}
                  fillEnabled={false}
                  opacity={1}
                />
                {selectionState
                  ?
                  <AreaSelection x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} centerRectangleX={centerRectangleX} centerRectangleY={centerRectangleY} setCenterRectangleX={setCenterRectangleX} setCenterRectangleY={setCenterRectangleY} selectionWidth={selectionWidth} doubleArrowPath={doubleArrowPath} doubleArrowImageRef={doubleArrowImageRef} />
                  :
                  <BorderSelection x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} borderImageRef={borderImageRef} />
                }
              </Layer>
            </Stage>
          </div>
          <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />

          { selectionState
            ?
            (<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 80 }}>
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
                  setSelectionState(false)
                  await uploadStartEndPoints({ variables: { customerKey: key, value: 5, startPoint: Math.floor(centerRectangleX), endPoint: Math.floor(centerRectangleY) } });
                }} style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 45 }}>
                  <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                    Done
              </label>
                </div>
              </div>
            </div>)
            :
            (<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 80 }}>
              <div style={{ marginLeft: 40 }}>
                <label style={{ fontFamiy: "Roboto", marginLeft: -4, color: '#3A3A3A', fontSize: 70, fontWeight: 700 }}>
                  Got it!
          </label>
                <div style={{ textAlign: "justify", width: 280, marginTop: 20 }}>
                  <label
                    style={{ fontFamily: "Roboto", color: '#3A3A3A', fontStyle: 'normal', fontSize: 20, fontWeight: 400 }}
                  >
                    Let’s get down to final refinements. Pull these dots all the way to the outermost edges of your wall opening or existing door frame.
            </label>
                </div>
                <div onClick={async (e) => {
                  e.preventDefault();
                  await refineCorners({ variables: { uuid: uuid, x: Math.floor(x), y: Math.floor(y), x2: Math.floor(x2), y2: Math.floor(y2), x3: Math.floor(x3), y3: Math.floor(y3), x4: Math.floor(x4), y4: Math.floor(y4) } });

                  props.history.push({ pathname: `/${key}/${uuid}/doors`, state: { imageUrl: imagePath, key: key, uuid: uuid } })
                }} style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 45 }}>
                  <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                    Done
              </label>
                </div>
              </div>
            </div>)}
        </div>)
      : (
        <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
          <div style={{ flex: 0.3, marginTop: 15, marginRight: 5, display: 'flex', justifyContent: 'flex-end' }}>
            <div
              onClick={(e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}` })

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
          <div style={{ flex: 0.3, marginTop: 15, marginBottom: 15 }}>
            <Stage x={0} y={0} width={imageWidth} height={heightCalculate}>
              <Layer>
                <Image
                  x={0}
                  y={0}
                  image={image}
                  ref={imageRef}
                  width={imageWidth}
                  height={heightCalculate}
                  fillEnabled={false}
                  opacity={1}
                />
                {(imgW > imgH) && (y == 0)
                  ?
                  <AreaSelection x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} centerRectangleX={centerRectangleX} centerRectangleY={centerRectangleY} setCenterRectangleX={setCenterRectangleX} setCenterRectangleY={setCenterRectangleY} selectionWidth={selectionWidth} doubleArrowPath={doubleArrowPath} doubleArrowImageRef={doubleArrowImageRef} />
                  :
                  <BorderSelection x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} borderImage={borderImage} borderImageRef={borderImageRef} />
                }
              </Layer>
            </Stage>
          </div>
          <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
          <div style={{ flex: 0.3, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginLeft: 40, marginTop: 30 }}>
              <div style={{ marginLeft: -15 }}>
                <img src={circle} style={{ width: 150, borderRadius: 150, objectFit: 'fill' }} alt="Door" />
              </div>
              <label style={{ fontFamily: "Roboto", marginLeft: -4, color: '#3A3A3A', fontSize: 70, fontWeight: 700 }}>
                Got it!
          </label>
              <div style={{ textAlign: "justify", width: 300, marginTop: 15 }}>
                <label style={{ fontFamily: "Roboto", color: '#3A3A3A', fontStyle: 'normal', fontSize: 20, fontWeight: 400 }}>
                  Let’s get down to final refinements. Pull these dots all the way to the outermost edges of your wall opening or existing door frame.
            </label>
              </div>
              <div onClick={async (e) => {
                e.preventDefault();
                await refineCorners({ variables: { uuid: uuid, x: Math.floor(x), y: Math.floor(y), x2: Math.floor(x2), y2: Math.floor(y2), x3: Math.floor(x3), y3: Math.floor(y3), x4: Math.floor(x4), y4: Math.floor(y4) } });
                props.history.push({ pathname: `/${key}/${uuid}/doors`, state: { imageUrl: imagePath, key: key, uuid: uuid } })
              }} style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 45 }}>
                <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                  Done
        </label>
              </div>
            </div>
          </div>
        </div>
      )
  );
};
export default FrameSelection;