import React from "react";
import { Stage, Layer, Image } from "react-konva";

import "../pages/ImageVisualization/ImageVisualization.css";
import "../pages/ImageVisualization/style.css";
import logo from "../assets/images/logo.png";
import arrow from "../assets/images/backArrow.png";
import cameraImage from "../assets/images/camera.png";
import share from "..//assets/images/share.png";
import rightArrow from "../assets/images/rightArrow.png";
import downArrow from "../assets/images/downArrow.png";

import dummyData from "../pages/ImageVisualization/dummyData";

const VerticalView = (props) => {
  let images = [];
  if (!props.visualDoors.loading && props.visualDoors) {
    images = dummyData.images;
  }

  return (
    <div style={{ flexDirection: "row", display: "flex", flex: 1 }}>
      <div
        style={{
          marginTop: 15,
          marginBottom: 15,
          display: "flex",
          flexDirection: "row",
        }}
      >
        <div
          style={{
            flex: 0.15,
            marginRight: 10,
            display: "flex",
            flexDirection: "column",
            zIndex: 200,
            marginRight: 10,
            marginLeft: 80,
          }}
        >
          <div
            onClick={props.onPress}
            style={{
              cursor: "pointer",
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
              style={{ width: 22, objectFit: "fill" }}
              alt="Door"
            />
          </div>
          <div
            className="camera"
            style={{ position: "absolute", marginTop: 50 }}
          >
            <img
              src={cameraImage}
              style={{ width: 20, objectFit: "fill" }}
              alt="Door"
            />
          </div>
        </div>
        <Stage
          ref={props.stageRef}
          x={0}
          y={0}
          width={props.imageWidth}
          height={props.heightCalculate}
        >
          <Layer>
            <Image
              x={0}
              y={0}
              image={props.image}
              ref={props.visualizedImageRef}
              width={props.imageWidth}
              height={props.heightCalculate}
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
        }}
      >
        <div style={{ marginLeft: 10 }}>
          <div style={{ marginLeft: 35, marginBottom: 30 }}>
            <label
              style={{
                fontFamily: "Roboto",
                color: "#3A3A3A",
                fontSize: 60,
                fontWeight: 700,
              }}
            >
              VISUALIZE
            </label>
            <div style={{ textAlign: "justify", width: 300 }}>
              <label
                style={{
                  fontFamily: "Roboto",
                  color: "#3A3A3A",
                  fontSize: 20,
                  fontWeight: 400,
                }}
              >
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
              }}
            >
              <div className="icon1">
                <img
                  src={rightArrow}
                  style={{ width: 20, objectFit: "fill" }}
                  alt="Door"
                />
              </div>

              <div
                onClick={() => {
                  var dataURL = props.stageRef.current?.toDataURL({
                    pixelRatio: 3,
                  });
                  props.downloadURI(dataURL, "stage.png");
                }}
                className="icon2"
              >
                <img
                  src={downArrow}
                  style={{ width: 13, objectFit: "fill" }}
                  alt="Door"
                />
              </div>
              <a
                style={{ textDecoration: "none" }}
                target="blank"
                href={`whatsapp://send?text=${props.image.src}`}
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
              <div
                id="scrollBar"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  marginRight: 50,
                  marginLeft: 170,
                  overflowY: "scroll",
                  height: "74vh",
                }}
              >
                {images.map((item, index) => {
                  return (
                    <div key={index}>
                      <img
                        src={item.image}
                        onClick={() => {
                          //   setDoorImg(item.image);
                          //   setSelectedDoorId(item.id);
                        }}
                        style={{
                          cursor: "pointer",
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
    </div>
  );
};
export default VerticalView;
