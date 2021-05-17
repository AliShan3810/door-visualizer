import React from "react";
import { Stage, Layer, Image, Text } from "react-konva";
import { useHistory } from "react-router-dom";
import styles from "./styles.module.css";
import commonStyles from "../../css/global.module.css";

import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/backArrow.png";
import cameraImage from "../../assets/images/camera.png";
import share from "../../assets/images/share.png";
import rightArrow from "../../assets/images/rightArrow.png";
import downArrow from "../../assets/images/downArrow.png";

const VerticalView = (props: any) => {
  let history= useHistory()
  let images: any = [];
  if (!props.visualDoorsLoading && props.visualDoors) {
    images = props.visualDoors.getVisualDoors;
  }

  const sendDoorId = (selectedDoorId) => {
    props.getDoorId(selectedDoorId);
  };

  return (
    <div className={commonStyles.container}>
      {props.loading ? (
        <div className={commonStyles.fitDoorLoading}>
          <label style={{fontSize: 100, color: '#fff'}}>
            &#9676;
          </label>
        </div>
      ) : null}
      <div className={styles.icons_container}>
        <div className={styles.camera_arrow_icon_container}>
          <div onClick={props.onPress} className={commonStyles.arrow_container}>
            <img src={arrow} className={commonStyles.arrow} alt="Door" />
          </div>
          <div
          style={{
            textDecoration: "none",
            position: "absolute",
            zIndex: 2,
            top: 90,
          }}
              onClick={(e) => {
                // e.preventDefault();
                // handleOnSubmit()
                if(props.selectedDoor){props.setIsShare(true);
                history.push({
                  pathname: `/${props.keyValue}`,
                  search: `?door=${props.selectedDoor}`,
                  state: { fromDashboard: false },
                })}
                else{
                  alert("Please select a door")
                }
              }}
              className={commonStyles.camera}
            >
              <img
                src={cameraImage}
                className={commonStyles.down_share_arrow}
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
            <Image
              x={0}
              y={0}
              image={props.doorFitImage}
              ref={props.visualizedImageRef}
              width={props.imageWidth}
              height={props.heightCalculate}
            />
          </Layer>
        </Stage>
      
      </div>
      <img src={logo} className={commonStyles.logo_style} alt="Door" />
      <div className={styles.second_container}>
        <div style={{ marginLeft: 10, marginTop: 90 }}>
          <div style={{ marginLeft: 35, marginBottom: 30, marginRight:50 }}>
            <label className={commonStyles.heading}>VISUALIZE</label>
            <div style={{ textAlign: "justify", width: 300 }}>
              <label className={commonStyles.description}>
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
              <div className={commonStyles.icon1}>
                <img
                  src={rightArrow}
                  className={commonStyles.arrow}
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
                className={commonStyles.icon2}
              >
                <img
                  src={downArrow}
                  className={commonStyles.down_share_arrow}
                  alt="Door"
                />
              </div>
              <a
                style={{ textDecoration: "none" }}
                target="blank"
                href={`whatsapp://send?text=https://door-visulizr.demo02.zetrasoft.com/demo/20ebb19f-3da3-4e8c-8384-e68d17758222/doors/${props.selectedDoor}`}
                data-original-title="whatsapp"
                rel="tooltip"
                data-placement="left"
                data-action="share/whatsapp/share"
              >
                <div
                  onClick={(e) => {
                    // e.preventDefault();
                    // handleOnSubmit()
                    props.setIsShare(true);
                  }}
                  className={commonStyles.icon3}
                >
                  <img
                    src={share}
                    className={commonStyles.down_share_arrow}
                    alt="Door"
                  />
                </div>
              </a>
            </div>
              <div
                id="scrollBar"
                className={
                  images.length < 8
                    ? styles.visual_doors_without_scroll
                    : styles.visual_doors_container
                }
              >
                {images.map((item, index) => {
                  return (
                    <div key={index}>
                      <img
                        src={item.thumbnail.url}
                        onClick={() => {
                          props.setIsShare(false);
                          sendDoorId(item.id);
                          if (props.selectedDoor == item.id) {
                            props.setLoading(false)
                          }
                          else {
                            props.setLoading(true)
  
                          }
                        }}
                        className={commonStyles.visual_doors}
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
export default VerticalView;
