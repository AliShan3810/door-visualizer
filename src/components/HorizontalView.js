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

const HorizontalView = (props) => {
  let images = [];
  if (!props.visualDoors.loading && props.visualDoors) {
    images = dummyData.images;
  }

  return (
    <div style={{ flexDirection: "row", display: "flex", flex: 1 }}>
      <div style={{ position: "absolute", zIndex: 1, top: 15, left: 30 }}>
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
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ marginTop: 40 }}>
          <Stage
            ref={props.stageRef}
            x={0}
            y={0}
            width={
              props.imageWidth > props.fixedWidth
                ? props.imageWidth * 0.75
                : props.imageWidth
            }
            height={props.heightCalculate - 65}
          >
            <Layer>
              <Image
                x={0}
                y={0}
                image={props.image}
                ref={props.visualizedImageRef}
                width={
                  props.imageWidth > props.fixedWidth
                    ? props.imageWidth * 0.75
                    : props.imageWidth
                }
                height={props.heightCalculate - 65}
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
            <div
              onClick={() => {
                var dataURL = props.stageRef.current?.toDataURL({
                  pixelRatio: 3,
                });
                props.downloadURI(dataURL, "stage.png");
              }}
              className="icon2"
              style={{ marginLeft: 20 }}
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
              href={`whatsapp://send?text=${props.imagePath}`}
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
        alt="Door"
      />
      <div
        style={{
          flex: 0.6,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          marginRight: 150,
        }}
      >
        <div style={{ marginLeft: 40, marginTop: 25 }}>
          <div style={{ marginBottom: 30 }}>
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
              id="scrollBar"
              style={{
                display: "flex",
                flexWrap: "wrap",
                overflowY: "scroll",
                height: "62vh",
                width: 500
              }}
            >
              {images.map((item, index) => {
                return (
                  <div key={index}>
                    <img
                      onClick={() => {
                        // setSelectedDoorId(item.id);
                      }}
                      src={item.image}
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
  );
};
export default HorizontalView;
