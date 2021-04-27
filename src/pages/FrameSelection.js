import React, { useEffect, useState, useRef } from "react";
import { Stage, Layer, Image, Circle, Group } from 'react-konva';
import Konva from 'konva';

import { useQuery, useMutation } from "@apollo/client";

import logo from "../assets/images/logo.png";
import arrow from "../assets/images/backArrow.png";
import doubleArrow from "../assets/images/double_arrow.png";
import BorderSelection from "../components/BorderSelection";
import { GET_USER_SCNERIO } from "../graphQL/Queries";
import { REFINE_CORNERS } from "../graphQL/Mutations";


const FrameSelection = (props) => {
  const imagePath = props.location.state?.imageUrl
  const key = props.match.params.key;
  const uuid = props.match.params.uuid;
  const layerRef = useRef(null)
  const stageRef = useRef(null)




  const x5: Konva.Stage = layerRef.current?.clone({ listening: false });
  stageRef.current?.clear();
  stageRef.current?.add(x5);
  // function updatePreview() {
  //   // we just need to update ALL nodes in the preview
  //   layerRef.current?.children.forEach((shape) => {
  //     // find cloned node
  //     const clone = x5.findOne('.' + shape.name());
  //     // update its position from the original
  //     clone.position(shape.position());
  //   });
  //   stageRef.current?.batchDraw();
  // }

  var userScenerio = useQuery(GET_USER_SCNERIO, { variables: { uuid: uuid } });
  const [refineCorners, { loading }] = useMutation(REFINE_CORNERS);
  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);
  const [pointePositionX, setPointePositionX] = useState(0);
  const [pointePositionY, setPointePositionY] = useState(0);
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [x, setx] = useState(0);
  const [y, sety] = useState(0);
  const [x2, setx2] = useState(0);
  const [y2, sety2] = useState(0);
  const [x3, setx3] = useState(0);
  const [y3, sety3] = useState(0);
  const [x4, setx4] = useState(0);
  const [y4, sety4] = useState(0);
  const [image, setImage] = useState(new window.Image());
  const imageRef = useRef();
  const borderImageRef = useRef();
  const heightCalculate = window.innerHeight - 20 - 30
  const calcImgWidth = (imageW, imageH) => {
    return heightCalculate * (imageW / imageH)
  }
  useEffect(() => {
    const img = new window.Image();
    const doubleArroww = new window.Image();
    img.crossOrigin = "";
    doubleArroww.crossOrigin = "";
    img.src = 'https://i.imgur.com/jILeB3K.jpeg'
    doubleArroww.src = doubleArrow
    setImage(img);
    setActualImageDimensions('https://i.imgur.com/jILeB3K.jpeg');
  }, []);

  const imageWidth = calcImgWidth(imgW, imgH);

  useEffect(() => {
    if (!userScenerio.loading && userScenerio.data) {
      setx(userScenerio.data.getUserScenario.corners.topLeft.x)
      sety(userScenerio.data.getUserScenario.corners.topLeft.y)
      setx2(userScenerio.data.getUserScenario.corners.bottomLeft.x)
      sety2(userScenerio.data.getUserScenario.corners.bottomLeft.y)
      setx4(userScenerio.data.getUserScenario.corners.topRight.x)
      sety4(userScenerio.data.getUserScenario.corners.topRight.y)
      setx3(userScenerio.data.getUserScenario.corners.bottomRight.x)
      sety3(userScenerio.data.getUserScenario.corners.bottomRight.y)
    }
    else {
      setx(400 * 0.2)
      sety(0 + 400 * 0.2)
      setx2(400 * 0.2)
      sety2(0 + 400 * 1.65)
      setx4(400 * 0.9)
      sety4(400 * 0.2)
      setx3(400 * 0.9)
      sety3(0 + 400 * 1.65)
    }
  }, [userScenerio.loading])

  const MagnifiedTooltip = ({ height, image, width }) => {
    const clipSize = height / 2;
    const offset = height / 30;
    const scale = 2;

    return (
      <Group
        clipFunc={ctx => {
          ctx.arc(30, 30, 30, 0, Math.PI * 2);
        }}
      >
        <Image
          image={image}
          height={height}
          offsetX={pointePositionX - offset}
          offsetY={pointePositionY - offset}
          // offsetX={pointePositionX - offset + 35}
          // offsetY={pointePositionY - offset + 40}
          width={width}
        />
      </Group>
    );
  };
  const setActualImageDimensions = (path) => {
    const img = new window.Image();
    img.src = path
    img.onload = function () {
      setImgW(this.width);
      setImgH(this.height);
    }
  }

  if (userScenerio.loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;
  if (userScenerio.error) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }} ><p style={{ fontSize: 100 }}>Error &#x2620;</p></div>;


  return (
    imageWidth > heightCalculate ?
      (
        <div style={{ flexDirection: 'row', display: 'flex', flex: 1, justifyContent: 'center' }}>
          <div style={{ position: "absolute", zIndex: 1, top: 20, left: 120 }}>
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
          <div style={{ marginTop: 20, marginBottom: 30 }}>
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
                <BorderSelection showMagnifier={setShowMagnifier} setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} borderImageRef={borderImageRef} />

              </Layer>
            </Stage>
          </div>

          <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 80, marginRight: 30, }}>
            <div style={{ marginLeft: 50, width: 100, height: 80 }}>

              {showMagnifier && <Stage ref={stageRef} x={0} y={0}

                width={80} height={80}>
                <Layer ref={layerRef}>
                  <MagnifiedTooltip
                    height={heightCalculate}
                    image={image}
                    // pointerPos={pointerPosition}
                    width={imageWidth}
                  />
                </Layer>
              </Stage>}
            </div>
            <div style={{ marginLeft: 40 }}>
              <label style={{ fontFamiy: "Roboto", marginLeft: -4, color: '#3A3A3A', fontSize: 70, fontWeight: 700 }}>
                Got it!
            </label>
              <div style={{ textAlign: 'justify', width: 345, marginTop: 20 }}>
                <label
                  style={{ fontFamily: "Roboto", color: '#3A3A3A', fontStyle: 'normal', fontSize: 20, fontWeight: 400 }}
                >
                  Let’s get down to final refinements. Pull these dots all the way to the
                  outermost edges of your wall opening
                  or existing door frame.
              </label>
              </div>
              <div onClick={async (e) => {
                e.preventDefault();
                await refineCorners({ variables: { uuid: uuid, x: Math.floor(x), y: Math.floor(y), x2: Math.floor(x2), y2: Math.floor(y2), x3: Math.floor(x3), y3: Math.floor(y3), x4: Math.floor(x4), y4: Math.floor(y4) } });

                props.history.push({ pathname: `/${key}/${uuid}/doors`, state: { imageUrl: imagePath, key: key, uuid: uuid } })
              }} style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 200, display: 'flex', justifyContent: 'center', alignItems: 'center', height: 40, borderRadius: 5, marginTop: 35 }}>
                {!loading && <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                  Done
              </label>}

                {loading && <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 30, fontWeight: 700 }}>
                  &#x25cc;
                </label>}
              </div>
            </div>
          </div>
        </div>
      ) :
      (
        <div style={{ flexDirection: 'row', display: 'flex', flex: 1, justifyContent: 'center' }}>
          <div style={{ flex: 0.3, marginTop: 18, marginRight: 5, display: 'flex', justifyContent: 'flex-end' }}>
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
          <div style={{ marginTop: 20 }}>
            <Stage x={0} y={0} width={imageWidth} height={heightCalculate}>
              <Layer ref={layerRef}>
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
                <BorderSelection showMagnifier={setShowMagnifier} setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} borderImageRef={borderImageRef} />
              </Layer>
            </Stage>
          </div>


          <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 80, marginRight: 30 }}>
            <div style={{ marginLeft: 50, width: 100, height: 80 }}>

              {showMagnifier && <Stage ref={stageRef} x={0} y={0}

                width={80} height={80}>
                <Layer ref={layerRef}>
                  <MagnifiedTooltip
                    height={heightCalculate}
                    image={image}
                    width={imageWidth}
                  />
                </Layer>
              </Stage>}
            </div>
            <div style={{ marginLeft: 40 }}>
              <label style={{ fontFamiy: "Roboto", marginLeft: -4, color: '#3A3A3A', fontSize: 70, fontWeight: 700 }}>
                Nice!
            </label>
              <div style={{ textAlign: "justify", width: 280, marginTop: 20 }}>
                <label
                  style={{ fontFamily: "Roboto", color: '#3A3A3A', fontStyle: 'normal', fontSize: 20, fontWeight: 400 }}
                >
                  Now please help us place your door properly.
                  Pull these dots all the way to the outermost
                  edges of your wall opening or existing door frame.
              </label>
              </div>
              <div onClick={async (e) => {
                e.preventDefault();
                await refineCorners({ variables: { uuid: uuid, x: Math.floor(x), y: Math.floor(y), x2: Math.floor(x2), y2: Math.floor(y2), x3: Math.floor(x3), y3: Math.floor(y3), x4: Math.floor(x4), y4: Math.floor(y4) } });

                props.history.push({ pathname: `/${key}/${uuid}/doors`, state: { imageUrl: imagePath, key: key, uuid: uuid } })
              }} style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 25 }}>
                {!loading && <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                  Done
              </label>}

                {loading && <label style={{ cursor: 'pointer', fontFamily: 'Roboto', color: '#fff', fontSize: 30, fontWeight: 700 }}>
                  &#x25cc;
                </label>}
              </div>
            </div>
          </div>
        </div>
      )
  );
};
export default FrameSelection;