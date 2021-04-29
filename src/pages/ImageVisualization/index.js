import React, { useEffect, useRef, useState } from "react";
import { Stage, Layer, Image } from "react-konva";

import { useQuery, useMutation } from "@apollo/client";
import { GET_USER_SCNERIO, GET_VISUAL_DOORS, GET_VISUALIZED_DOOR } from "../../graphQL/Queries";

import "./ImageVisualization.css";
import './style.css';

import UserScenario from "../../components/lightingImage/UserScenario";
import DoorParameters from "../../components/lightingImage/DoorParameters"
import LightingEngine from "../../components/lightingImage/LightingEngine";
import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/backArrow.png";
import cameraImage from "../../assets/images/camera.png";
import share from "../../assets/images/share.png";
import rightArrow from "../../assets/images/rightArrow.png";
import downArrow from "../../assets/images/downArrow.png";
import doorCanvasImage from "../../assets/images/canvasImage.png";

import dummyData from './dummyData';

import './style.css';

const ImageVisualization = (props) => {

  const [selectedDoorId, setSelectedDoorId] = useState(null);

  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);
  
  const [image, setImage] = useState(new window.Image());
  const [doorImg, setDoorImg] = useState();

  const heightCalculate = window.innerHeight - 30;

  const doorFitImage = new window.Image();

  const calcImgWidth = (imageW, imageH) => {
    return heightCalculate * (imageW / imageH);
  };
  const visualizedImageRef = useRef();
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
  // const uploadImage = useQuery(GET_VISUALIZED_DOOR, {
  //   variables: {
  //     uuid: uuid,
  //     visualDoorId: selectedDoorId,
  //     shadowImage: shadowImg,
  //   }
  // })
  // var visualizedDoors = useQuery(GET_VISUALIZED_DOOR, { variables: { uuid: uuid, doorId: selectedDoorId } });

  const imageWidth = calcImgWidth(imgW, imgH);

  useEffect(() => {

    if (!loading) {
      
      

      
      image.onload = () => {
        setImgW(image.width);
        setImgH(image.height);
        // feedDoorToEngine();
        // fitDoorImage();
      };
      image.src = imagePath;
      setImage(image);
     
      // const fitDoorImage = () => {
      //   doorFitImage.src = doorCanvasImage;
      // };

      
      // doorFitImage.addEventListener("load", () => {
      //   // ctxCanvasThree.clearRect(0, 0, doorImageWidth(doorImage.width, doorImage.height), heightCalculate);
      //   const ctxCanvasThree = canvasThree.getContext("2d");

      //   ctxCanvasThree?.drawImage(
      //     doorFitImage,
      //     0,
      //     0,
      //     calcImgWidth(doorFitImage.width, doorFitImage.height),
      //     heightCalculate
      //   );
      // });

    }
  }, [loading, doorImg]);


  useEffect(() => {
    const canvasThree = visualizedImageRef.current;

    if (canvasThree) {
      console.log(canvasThree);
      const scenario = new UserScenario(image, dummyData.points, dummyData.lightSources, dummyData.lightSources);
      const lighting_engine = new LightingEngine(canvasThree, scenario);
      const doorParameters = new DoorParameters(
        'src\assets\images\own_flat_ahorn_01eiche_vintage_cross_01.png', //URL
        'single', //String
        false, //Bool
        'src\assets\shadows_new\own_flat_shadow-left1.png' //(Explained below)
      );
      
      const feedDoorToEngine = () => {
        console.log('ligting data',lighting_engine.isReady());
        if (lighting_engine.isReady()) {
          lighting_engine.updateDoor(doorParameters);
          setTimeout(outputHandler, 5000);
        } else {
          setTimeout(feedDoorToEngine, 1000);
        }
      }
      const outputHandler = () => {
        console.log('data',lighting_engine.isReady());
      if (lighting_engine.isReady()) {
        var data = lighting_engine.getCurrentRender();
        console.log('data',data);
        //Output format is
        // data = {
        // b_64: source, //base64encoded image
        // c_w: this.displayCanvas.width, //size of userscenario
        // c_h: this.displayCanvas.height, //size of userscenario
        // pts: newFrame, //final frame selection by user
        // name: this.doorParameters.fileUrl, //url to door image
        // flip: this.doorParameters.flipped ? "1" : "0", //flip or not
        // variant: this.doorParameters.type, //single or double door
        // };
        // Sample Request:
        // var request = new XMLHttpRequest();
        // request.open("POST", step4.getAttribute("data-target"));
        // request.setRequestHeader("X-CSRFToken", csrf);
        // request.responseType = "json";
        // request.addEventListener("load", handleDoorDown);
        // request.send(JSON.stringify(data));
        //Send request to backend for fitting and attach an appropriate handler
        } else {
          setTimeout(outputHandler, 1000);
        }
      }
    }


  }, [visualizedImageRef]);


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
    images = dummyData.images;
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
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <div className="camera" style={{ marginLeft: 30, marginTop: 10 }}>
                <img
                  src={cameraImage}
                  style={{ width: 20, objectFit: "fill" }}
                  alt="Door"
                />
              </div>
            </div>
            <div style={{ display: "flex" }}>
              <div className="icon1">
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

              }} className="icon2" style={{ marginLeft: 20 }}>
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
                  className="icon3"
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
          {/* <canvas ref={visualizedImageRef} /> */}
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
            <div className="camera" style={{ position: "absolute", marginTop: 50 }}>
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
                ref={visualizedImageRef}
                width={imageWidth}
                height={heightCalculate}
              />
            </Layer>
          </Stage>
        </div>
        {/* <div style={{ flex: 0.4, marginTop: 15}}> */}
        {/* <img src={door5} style={{ height: '100vh', objectFit: 'contain' }} alt="Door" /> */}
        {/* <canvas ref={visualizedImageRef} /> */}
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
                <div className="icon1">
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

                }} className="icon2">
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
                  <div className="icon3">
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
