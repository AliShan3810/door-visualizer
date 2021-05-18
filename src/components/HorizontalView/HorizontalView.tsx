import React, {useRef} from 'react';
import { Stage, Layer, Image } from "react-konva";
import { useHistory } from "react-router-dom";
import Konva from "konva";

import styles from "./styles.module.css";
import commonStyles from "../../css/global.module.css";

import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/backArrow.png";
import cameraImage from "../../assets/images/camera.png";
import share from "../../assets/images/share.png";
import rightArrow from "../../assets/images/rightArrow.png";
import downArrow from "../../assets/images/downArrow.png";

const HorizontalView = (props: any) => {

  const stageRef = useRef<Konva.Stage>(null);

  let history = useHistory()
  let images: any = [];
  if (!props.visualDoorsLoading && props.visualDoors) {
    images = props.visualDoors.getVisualDoors;
  }

  return (
    <div className={commonStyles.container}>
      {props.loading ? (
        <div className={commonStyles.fitDoorLoading}>
          <label style={{ fontSize: 100, color: '#fff' }}>
            &#9676;
          </label>
        </div>
      ) : null}
      <div className={styles.back_arrow_container}>
        <div onClick={props.backButtonOnClick} className={commonStyles.arrow_container}>
          <img src={arrow} className={commonStyles.arrow} alt="Door" />
        </div>
      </div>

      <div className={styles.stage_container}>
        <div style={{ marginTop: 40 }}>
          <Stage
            ref={stageRef}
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
        <div className={styles.icons_container}>
          <div
            onClick={(e) => {
              // e.preventDefault();
              // handleOnSubmit()
              if (props.selectedDoor) {
                props.setIsShare(true);
                history.push({
                  pathname: `/${props.keyValue}`,
                  search: `?door=${props.selectedDoor}`,
                  state: { fromDashboard: false },
                })
              }
              else {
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
          <div style={{ display: "flex" }}>
            <div className={commonStyles.icon1}>
              <img src={rightArrow} className={commonStyles.arrow} alt="Door" />
            </div>
            <div
              onClick={() => {
                var dataURL = stageRef.current?.toDataURL({
                  pixelRatio: 3,
                });
                props.downloadURI(dataURL, "stage.png");
              }}
              className={commonStyles.icon2}
              style={{ marginLeft: 20, marginRight: 20 }}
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
              href={`whatsapp://send?text=https://door-visulizr.demo02.zetrasoft.com/${props.keyValue}/${props.uuid}/doors/${props.selectedDoor}`}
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
        </div>
        {/* <div style={{ flex: 0.4, marginTop: 15}}> */}
        {/* <img src={door5} style={{ height: '100vh', objectFit: 'contain' }} alt="Door" /> */}
        {/* <canvas ref={visualizedImageRef} /> */}
        {/* </div> */}
      </div>
      <img src={logo} className={commonStyles.logo_style} alt="Door" />
      <div className={styles.second_container}>
        <div style={{ marginLeft: 40, marginTop: 50 }}>
          <div style={{ marginBottom: 30 }}>
            <label className={commonStyles.heading}>VISUALIZE</label>
            <div>
              <label className={commonStyles.description}>
                Scroll through our range of doors and pick one you like.
              </label>
            </div>
          </div>
          <div>
            <div
              // id="scrollBar"
              className={
                images.length < 4
                  ? styles.visual_doors_container
                  : styles.visual_doors_without_scroll
              }
            >
              {images.map((item, index) => {
                return (
                  <div key={index}>
                    <img
                      onClick={() => {
                        props.setIsShare(false);
                        props.setSelectedDoorId(item.id);
                        if (props.selectedDoor == item.id) {
                          props.setLoading(false)
                        }
                        else {
                          props.setLoading(true)

                        }
                      }}
                      src={item.thumbnail.url}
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

export default HorizontalView;
