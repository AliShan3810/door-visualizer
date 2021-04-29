import React, { useEffect, useRef, useState } from "react";
import { Stage, Layer, Image } from "react-konva";
import { Link } from "react-router-dom";

import { useQuery, useMutation } from "@apollo/client";
import { GET_USER_SCNERIO, GET_VISUAL_DOORS, GET_VISUALIZED_DOOR } from "../../graphQL/Queries";

import "./ImageVisualization.css";
import './style.css';

import UserScenario from "../../components/lightingImage/UserScenario";
import LightingEngine from "../../components/lightingImage/LightingEngine";
import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/backArrow.png";
import cameraImage from "../../assets/images/camera.png";
import share from "../../assets/images/share.png";
import rightArrow from "../../assets/images/rightArrow.png";
import downArrow from "../../assets/images/downArrow.png";
import canvasImg from "../../assets/images/canvasImage.png";
import door8 from "../../assets/images/door8.png";
import door9 from "../../assets/images/door9.png";
import door10 from "../../assets/images/door10.png";
import door11 from "../../assets/images/door11.png";

const ImageVisualization = (props) => {

  const [selectedDoorId, setSelectedDoorId] = useState(null);
  const [shareFile, setShareFile] = useState(null);
  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);
  const [image, setImage] = useState(new window.Image());
  const [doorImg, setDoorImg] = useState();
  const heightCalculate = window.innerHeight - 30
  const points = {
    points: [
      [65.25654260889564, 264.02515279798337],
      [429, 244],
      [443, 875],
      [108, 895],
    ],
  };

  const lightSources = [
    [587, 545, 0.803285962703124, 26114],
    [610, 329, 0.8238704177323103, 21148],
    [608, 1159, 0.7888235294117647, 7162],
    [735, 873, 0.8056093323405311, 2074],
    [739, 1044, 0.796078431372549, 6000],
    [1189, 370, 0.8111026228673288, 269794],
    [1030, 1159, 0.8387543252595155, 4838],
    [1124, 1143, 0.872829131652661, 8080],
    [1215, 1128, 0.8869565217391304, 8690],
    [1379, 1044, 0.8351902350344111, 7907],
    [1340, 1156, 0.8658263305322128, 3985],
    [1524, 661, 0.8063916475681182, 10283],
    [1509, 473, 0.8339803921568627, 33012],
  ];

  const calcImgWidth = (imageW, imageH) => {
    return heightCalculate * (imageW / imageH);
  };
  const canvasRef = useRef();
  const stageRef = useRef(null);

  const imagePath = props.location.state.imageUrl;
  const key = props.match.params.key;
  const uuid = props.match.params.uuid;

  const { data, loading, error } = useQuery(GET_USER_SCNERIO, {
    variables: { uuid: uuid },
  });
  var visualDoors = useQuery(GET_VISUAL_DOORS, {
    variables: { key: key },
  });
  // var visualizedDoors = useQuery(GET_VISUALIZED_DOOR, { variables: { uuid: uuid, doorId: selectedDoorId } });

  const imageWidth = calcImgWidth(imgW, imgH);
  let ctxCanvasThree;
  useEffect(() => {
    if (!loading) {
      const canvasThree = canvasRef.current;
      ctxCanvasThree = canvasThree.getContext("2d");
      const scenario = new UserScenario(image, points, lightSources);
      const lighting = new LightingEngine(canvasThree, scenario);

      image.onload = () => {
        setImgW(image.width);
        setImgH(image.height);
        drawScene();
      };
      image.src = imagePath;
      setImage(image);
      const doorImage = new window.Image();

      const drawScene = () => {
        doorImage.src = canvasImg;
      };

      //ANCHOR Door Image Load Event Handle
      doorImage.addEventListener("load", () => {
        // ctxCanvasThree.clearRect(0, 0, doorImageWidth(doorImage.width, doorImage.height), heightCalculate);
        ctxCanvasThree.drawImage(
          doorImage,
          0,
          0,
          calcImgWidth(doorImage.width, doorImage.height),
          heightCalculate
        );
      });
    }
  }, [loading, doorImg]);

  var fixedWidth = window.innerWidth * 0.75;

  const handleOnSubmit = async () => {
    const response = await fetch(imagePath);
    // here image is url/location of image
    const blob = await response.blob();
    const file = new File([blob], "share.jpg", { type: blob.type });
    if (navigator.share) {
      await navigator
        .share({
          title: "title",
          text: "your text",
          url: "https://web.whatsapp.com/",
          files: [file],
        })
        .then(() => console.log("Successful share"))
        .catch((error) => console.log("Error in sharing", error));
    } else {
      console.log(`system does not support sharing files.`);
    }
  };


  var link = { x: null };
  const downloadURI = (uri, name) => {
    link.x = document.createElement('a');
    link.x.download = name;
    link.x.href = uri;
    document.body.appendChild(link.x);
    link.x.click();
    document.body.removeChild(link.x);
    delete link.x;
  }

  let images = []
  if (!visualDoors.loading && visualDoors) {
    images = [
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
      { id: 13, image: door11 },
      { id: 14, image: door8 },
      { id: 15, image: door9 },
      { id: 16, image: door10 },
      { id: 17, image: door11 },
    ]
  };

  if (loading && visualDoors.loading)
    return (
      <div
        style={{
          display: "flex",
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}>
        <p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p>
      </div>
    );
  if (error)
    return (
      <div
        style={{
          display: "flex",
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}>
        <p style={{ fontSize: 100 }}>Error &#x2620;</p>
      </div>
    );
  return (imageWidth > heightCalculate ?
    (
      <div style={{ flexDirection: "row", display: "flex", flex: 1 }}>
        <div style={{ position: "absolute", zIndex: 1, top: 15, left: 30 }}>
          <div
            onClick={(e) => {
              e.preventDefault();
              props.history.push({
                pathname: `/${key}/${uuid}/refine`,
                state: { imageUrl: imagePath },
              });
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
            }}>
            <img
              src={arrow}
              style={{ width: 22, objectFit: "fill" }}
              alt="Door"
            />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ marginTop: 40 }}>
            <Stage ref={stageRef} x={0} y={0} width={imageWidth > fixedWidth ? imageWidth - window.innerWidth * 0.25 : imageWidth} height={heightCalculate - 65}>
              <Layer>
                <Image
                  x={0}
                  y={0}
                  image={image}
                  ref={canvasRef}
                  width={imageWidth > fixedWidth ? imageWidth - window.innerWidth * 0.25 : imageWidth}
                  height={heightCalculate - 65}
                />
              </Layer>
            </Stage>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", }}>
            <div>
              <div class="camera" style={{ marginLeft: 30, marginTop: 10 }}>
                <img
                  src={cameraImage}
                  style={{ width: 20, objectFit: "fill" }}
                  alt="Door"
                />
              </div>
            </div>
            <div style={{ display: "flex" }}>
              <div class="icon1">
                <img
                  src={rightArrow}
                  style={{ width: 20, objectFit: "fill" }}
                  alt="Door"
                />
              </div>
              {/* <Link
                to={`${images[0]?.image}`}
                target="_blank"
                style={{ textDecoration: "none" }}
                download> */}
              <div onClick={() => {
                var dataURL = stageRef.current?.toDataURL({ pixelRatio: 3 });
                downloadURI(dataURL, 'stage.png');

              }} class="icon2" style={{ marginLeft: 20 }}>
                <img
                  src={downArrow}
                  style={{ width: 13, objectFit: "fill" }}
                  alt="Door"
                />
              </div>
              {/* </Link> */}
              <a
                style={{ textDecoration: "none" }}
                target="blank"
                href={`whatsapp://send?text=${imagePath}`}
                data-original-title="whatsapp"
                rel="tooltip"
                data-placement="left"
                data-action="share/whatsapp/share"
              >
                <div
                  onClick={(e) => {
                    // e.preventDefault();
                    // handleOnSubmit()
                  }}
                  class="icon3"
                  style={{ cursor: "pointer", marginLeft: 20 }}
                >
                  <img
                    src={share}
                    style={{ width: 15, objectFit: "fill" }}
                    alt="Door"
                  />
                </div>
              </a>
            </div>
          </div>
          {/* <div style={{ flex: 0.4, marginTop: 15}}> */}
          {/* <img src={door5} style={{ height: '100vh', objectFit: 'contain' }} alt="Door" /> */}
          {/* <canvas ref={canvasRef} /> */}
          {/* </div> */}
        </div>
        <img
          src={logo}
          style={{ position: "absolute", height: 70, top: 20, right: 20 }}
          alt="Door" />
        <div
          style={{
            flex: 0.6,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            marginRight: 150,
          }}>
          <div style={{ marginLeft: 40, marginTop: 25 }}>
            <div style={{ marginBottom: 30 }}>
              <label
                style={{
                  fontFamily: "Roboto",
                  color: "#3A3A3A",
                  fontSize: 60,
                  fontWeight: 700,
                }}>
                VISUALIZE
            </label>
              <div style={{ textAlign: "justify", width: 300 }}>
                <label
                  style={{
                    fontFamily: "Roboto",
                    color: "#3A3A3A",
                    fontSize: 20,
                    fontWeight: 400,
                  }}>
                  Scroll through our range of doors and pick one you like.
              </label>
              </div>
            </div>
            <div style={{}}>
              <div id='scrollBar'
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  overflowY: "scroll",
                  height: '62vh',
                  marginRight: 50,
                }}>
                {images.map((item, index) => {
                  return (
                    <div
                      key={index}

                    >
                      <img
                        onClick={() => {
                          setDoorImg(item.image);

                          setSelectedDoorId(item.id)
                        }}
                        src={item.image}
                        style={{
                          cursor: 'pointer',
                          width: 100,
                          height: 180,
                          marginRight: 15,
                          objectFit: "fill",
                        }}
                        alt="Door"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    ) : (
      <div style={{ flexDirection: "row", display: "flex", flex: 1, }}>

        <div style={{
          marginTop: 15, marginBottom: 15, display: "flex",
          flexDirection: "row",
        }}>
          <div
            style={{
              flex: 0.15,
              marginRight: 10,
              display: "flex",
              flexDirection: "column",
              zIndex: 200,
              marginRight: 10,
              marginLeft: 80

            }}>

            <div
              onClick={(e) => {
                e.preventDefault();
                props.history.push({
                  pathname: `/${key}/${uuid}/refine`,
                  state: { uuid: uuid, imageUrl: imagePath, key: key },
                });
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
              }}>
              <img
                src={arrow}
                style={{ width: 22, objectFit: "fill" }}
                alt="Door"
              />
            </div>
            <div class="camera" style={{ position: "absolute", marginTop: 50 }}>
              <img
                src={cameraImage}
                style={{ width: 20, objectFit: "fill" }}
                alt="Door"
              />
            </div>
          </div>
          <Stage ref={stageRef} x={0} y={0} width={imageWidth} height={heightCalculate}>
            <Layer>
              <Image
                x={0}
                y={0}
                image={image}
                ref={canvasRef}
                width={imageWidth}
                height={heightCalculate}
              />
            </Layer>
          </Stage>
        </div>
        {/* <div style={{ flex: 0.4, marginTop: 15}}> */}
        {/* <img src={door5} style={{ height: '100vh', objectFit: 'contain' }} alt="Door" /> */}
        {/* <canvas ref={canvasRef} /> */}
        {/* </div> */}
        <img
          src={logo}
          style={{ position: "absolute", height: 70, top: 20, right: 20 }}
          alt="Door"
        />
        <div
          style={{
            flex: 0.8,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}>
          <div style={{ marginLeft: 10 }}>
            <div style={{ marginLeft: 35, marginBottom: 30 }}>
              <label
                style={{
                  fontFamily: "Roboto",
                  color: "#3A3A3A",
                  fontSize: 60,
                  fontWeight: 700,
                }}>
                VISUALIZE
            </label>
              <div style={{ textAlign: "justify", width: 300 }}>
                <label
                  style={{
                    fontFamily: "Roboto",
                    color: "#3A3A3A",
                    fontSize: 20,
                    fontWeight: 400,
                  }}>
                  Scroll through our range of doors and pick one you like.
              </label>
              </div>
            </div>
            <div style={{}}>
              <div
                style={{
                  position: "absolute",
                  display: "flex",
                  flexDirection: "column",
                  marginTop: 40,
                }}>
                <div class="icon1">
                  <img
                    src={rightArrow}
                    style={{ width: 20, objectFit: "fill" }}
                    alt="Door"
                  />
                </div>
                {/* <Link
                  to={`${images[0]?.image}`}
                  target="_blank"
                  style={{ textDecoration: "none" }}
                  download> */}

                <div onClick={() => {
                  var dataURL = stageRef.current?.toDataURL({ pixelRatio: 3 });
                  downloadURI(dataURL, 'stage.png');

                }} class="icon2">
                  <img
                    src={downArrow}
                    style={{ width: 13, objectFit: "fill" }}
                    alt="Door"
                  />
                </div>
                {/* </Link> */}
                <a
                  style={{ textDecoration: "none" }}
                  target="blank"
                  href={`whatsapp://send?text=${image.src}`}
                  data-original-title="whatsapp"
                  rel="tooltip"
                  data-placement="left"
                  data-action="share/whatsapp/share"
                >
                  <div class="icon3">
                    <img
                      src={share}
                      style={{ width: 15, objectFit: "fill" }}
                      alt="Door"
                    />
                  </div>
                </a>
              </div>
              <div>
                <div id='scrollBar'
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    marginRight: 50,
                    marginLeft: 170,
                    overflowY: "scroll",
                    height: '74vh',

                  }}>
                  {images.map((item, index) => {
                    return (
                      <div
                        key={index}
                      // style={{ cursor: "pointer" }}
                      >
                        <img
                          src={item.image}
                          onClick={() => {
                            setDoorImg(item.image);
                            setSelectedDoorId(item.id)
                          }}
                          style={{
                            cursor: 'pointer',
                            width: 100,
                            height: 180,
                            marginRight: 15,
                            objectFit: "fill",
                          }}
                          alt="Door"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* <div id='scollBar'
              style={{
                display: "flex",
                flexWrap: "wrap",
                marginRight: 100,
                marginLeft: 100,
                overflowY: "scroll",
                height: 350,
              }}>
              {images.map((item, index) => {
                return (
                  <div
                    key={index}
                    style={{ cursor: "pointer" }}
                    onClick={() => setDoorImg(item.image)}>
                    <img
                      src={item.image}
                      style={{
                        width: 100,
                        height: 180,
                        marginRight: 15,
                        objectFit: "fill",
                      }}
                      alt="Door"
                    />
                  </div>
                );
              })}
            </div> */}
            </div>
          </div>
        </div>
      </div>
    )
  );
};
export default ImageVisualization;
