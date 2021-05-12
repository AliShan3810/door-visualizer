import React, { useEffect, useState, useRef } from "react";
import { Stage, Layer, Image, Circle, Group } from 'react-konva';
import Konva from 'konva';

import { useQuery, useMutation } from "@apollo/client";
import {
  useLocation
} from "react-router-dom";
import { GET_USER_SCENERIO } from "../../graphQL/Queries";
import { REFINE_CORNERS } from "../../graphQL/Mutations";

import styles from './styles.module.css';
import commonStyles from '../../css/global.module.css';

import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/backArrow.png";
import doubleArrow from "../../assets/images/double_arrow.png";
import BorderSelection from "../../components/BorderSelection";

function useURLQuery() : URLSearchParams {
  return new URLSearchParams(useLocation().search);
}
const Refine = (props: any) => {
  const key: string = props.match?.params?.key;
  const uuid: string = props.match?.params?.uuid;
  const layerRef= useRef<Konva.Layer>(null)
  const stageRef = useRef<Konva.Stage>(null)
  
  let query = useURLQuery();
  
  const doorId: string | null = query.get("door")

  var fixedWidth: number = window.innerWidth * 0.65;

  const x5: Konva.Layer = layerRef.current?.clone({ listening: false });
  stageRef.current?.clear();
  stageRef.current?.add(x5);

  const { data: userScenerioData, loading: userScenerioLoading, error: userScenerioError } = useQuery(GET_USER_SCENERIO, { variables: { uuid: uuid } });

  const [refineCorners, { loading }] = useMutation(REFINE_CORNERS);
  const [imgW, setImgW] = useState<number>(1);
  const [imgH, setImgH] = useState<number>(1);
  const [pointePositionX, setPointePositionX] = useState<number>(0);
  const [pointePositionY, setPointePositionY] = useState<number>(0);
  const [showMagnifier, setShowMagnifier] = useState<boolean>(false);
  const [x, setx] = useState<number>(0);
  const [y, sety] = useState<number>(0);
  const [x2, setx2] = useState<number>(0);
  const [y2, sety2] = useState<number>(0);
  const [x3, setx3] = useState<number>(0);
  const [y3, sety3] = useState<number>(0);
  const [x4, setx4] = useState<number>(0);
  const [y4, sety4] = useState<number>(0);
  const [image, setImage] = useState<HTMLImageElement>(new window.Image());
  const imageRef= useRef<Konva.Image>(null);
  const heightCalculate: number = window.innerHeight - 20 - 30
  const calcImgWidth = (imageW: number, imageH: number): number => {
    return heightCalculate * (imageW / imageH)
  }
  const calcImgHeight = (imageW: number, imageH: number): number => {
    fixedWidth = window.innerWidth * 0.75;
    return (imageH / imageW) * fixedWidth
  };

  var getUserScenario: any = {
    image: {
      url: userScenerioData?.getUserScenario?.image?.url
    },
    corner: {
      topLeft: {
        x: userScenerioData?.getUserScenario?.corners?.topLeft.x,
        y: userScenerioData?.getUserScenario?.corners?.topLeft.y,
      },
      topRight: {
        x: userScenerioData?.getUserScenario?.corners?.topRight.x,
        y: userScenerioData?.getUserScenario?.corners?.topRight.y,
      },
      bottomLeft: {
        x: userScenerioData?.getUserScenario?.corners?.bottomLeft.x,
        y: userScenerioData?.getUserScenario?.corners?.bottomLeft.y,
      },
      bottomRight: {
        x: userScenerioData?.getUserScenario?.corners?.bottomRight.x,
        y: userScenerioData?.getUserScenario?.corners?.bottomRight.y,
      }
    }
  };


  const imageWidth = calcImgWidth(imgW, imgH);
  const imageHeight = calcImgHeight(imgW, imgH)

  useEffect(() => {
    if (!userScenerioLoading && userScenerioData && getUserScenario.image.url) {
      setx(getUserScenario.corner.topRight.x)
      sety(getUserScenario.corner.topRight.y)
      setx2(getUserScenario.corner.topLeft.x)
      sety2(getUserScenario.corner.topLeft.y)
      setx4(getUserScenario.corner.bottomRight.x)
      sety4(getUserScenario.corner.bottomRight.y)
      setx3(getUserScenario.corner.bottomLeft.x)
      sety3(getUserScenario.corner.bottomLeft.y)

      const img: HTMLImageElement = new window.Image();
      const doubleArroww: HTMLImageElement = new window.Image();
      img.crossOrigin = "";
      doubleArroww.crossOrigin = "";
      img.src = getUserScenario?.image?.url
      doubleArroww.src = doubleArrow
      setImage(img);
      setActualImageDimensions(getUserScenario.image.url);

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
  },
    [
      userScenerioLoading,
      userScenerioData,
      getUserScenario.image.url,
      getUserScenario.corner.topRight.x,
      getUserScenario.corner.topRight.y,
      getUserScenario.corner.topLeft.x,
      getUserScenario.corner.topLeft.y,
      getUserScenario.corner.bottomRight.x,
      getUserScenario.corner.bottomRight.y,
      getUserScenario.corner.bottomLeft.x,
      getUserScenario.corner.bottomLeft.y
    ]
  )




  const MagnifiedTooltip = ({ height, image, width }: any) => {
    const offsetx = imageWidth > window.innerWidth ? height / 6 : height / 11;
    const offsety = imageWidth > window.innerWidth ? height / 7 : height / 10;

    return (
      <Group
        clipFunc={(ctx: any) => {
          ctx.arc(60, 60, 60, 0, Math.PI * 2);
        }}
      >
        <Image
          image={image}
          height={height}
          scaleX={3}
          scaleY={3}
          offsetX={pointePositionX - offsetx / 3}
          offsetY={pointePositionY - offsety / 3}
          // offsetX={pointePositionX - offset + 35}
          // offsetY={pointePositionY - offset + 40}
          width={width}
        />
      </Group>
    );
  };
  const setActualImageDimensions = (path: string) => {
    const img: HTMLImageElement = new window.Image();
    img.src = path
    img.onload = function () {
      setImgW(img.width);
      setImgH(img.height);
    }
  }

  if (userScenerioLoading) return <div className={commonStyles.error}><p className={commonStyles.api_text}>&#x25cc;</p></div>;
  if (userScenerioError) return <div className={commonStyles.error} ><p className={commonStyles.api_text}>Error &#x2620;</p></div>;


  return (
    imageWidth > heightCalculate ?
      (
        <div className={commonStyles.container}>
          <div className={styles.logo_container}>
            <div
              onClick={(e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}` })

              }}
              className={commonStyles.arrow_container}
            >
              <img
                src={arrow}
                className={commonStyles.arrow}
                alt="Door"
              />
            </div>
          </div>
          <div style={{ height: window.innerHeight, marginLeft:50 }} className={styles.stage_container}>
            <Stage x={0} y={0} width={(imageWidth > window.innerWidth * 0.75) ? fixedWidth : imageWidth} height={(imageWidth > window.innerWidth * 0.75) ? imageHeight : heightCalculate}>
              <Layer>
                <Image
                  x={0}
                  y={0}
                  image={image}
                  ref={imageRef}
                  width={(imageWidth > window.innerWidth * 0.75) ? fixedWidth : imageWidth}
                  height={(imageWidth > window.innerWidth * 0.75) ? imageHeight : heightCalculate}
                  fillEnabled={false}
                  opacity={1}
                />
                <BorderSelection showMagnifier={setShowMagnifier} setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} />

              </Layer>
            </Stage>
          </div>

          <img src={logo} className={commonStyles.logo_style} alt="Door" />

          <div className={styles.container}>
            <div className={styles.magnify_container}>

              {showMagnifier && <Stage ref={stageRef} x={0} y={0}

                width={200} height={200}>
                <Layer width={200} height={200} ref={layerRef}>
                  <MagnifiedTooltip
                    image={image}
                    width={(imageWidth > window.innerWidth * 0.75) ? fixedWidth : imageWidth}
                    height={(imageWidth > window.innerWidth * 0.75) ? imageHeight : heightCalculate}
                  />
                  <Circle
                    x={60}
                    y={65}
                    fill={'#219EBC'}
                    width={10}
                    height={10}
                    radius={5}
                  />
                </Layer>
              </Stage>}
            </div>
            <div style={{ marginLeft: 40, marginRight: 100 }}>
              <label className={commonStyles.heading}>
                Got it!
            </label>
              <div className={styles.description_container}>
                <label
                  className={commonStyles.description}
                >
                  Let’s get down to final refinements. Pull these dots all the way to the
                  outermost edges of your wall opening
                  or existing door frame.
              </label>
              </div>
              <div onClick={async (e) => {
                e.preventDefault();
                await refineCorners({ variables: { uuid: uuid, x: Math.floor(x), y: Math.floor(y), x2: Math.floor(x2), y2: Math.floor(y2), x3: Math.floor(x3), y3: Math.floor(y3), x4: Math.floor(x4), y4: Math.floor(y4) } });

                props.history.push({ pathname: `/${key}/${uuid}/doors`, search: doorId ? `?door=${doorId}` : undefined })
              }} className={commonStyles.button_container}>
                {!loading && <label className={commonStyles.button_text}>
                  Done
              </label>}

                {loading && <label className={commonStyles.loading}>
                  &#x25cc;
                </label>}
              </div>
            </div>
          </div>
        </div>
      ) :
      (
        <div className={commonStyles.container}>
          <div className={styles.logo_container}>
            <div
              onClick={(e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}` })

              }}
              className={commonStyles.arrow_container}
            >
              <img
                src={arrow}
                className={commonStyles.arrow}
                alt="Door"
              />
            </div>
          </div>
          <div style={{ marginTop: 20, marginLeft:window.innerWidth - 400 - imageWidth*2 }}>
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
                <BorderSelection showMagnifier={setShowMagnifier} setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x} setx={setx} y={y} sety={sety} x2={x2} setx2={setx2} y2={y2} sety2={sety2} x3={x3} setx3={setx3} y3={y3} sety3={sety3} x4={x4} setx4={setx4} y4={y4} sety4={sety4} />
              </Layer>
            </Stage>
          </div>


          <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />

          <div style={{marginRight:window.innerWidth - imageWidth, marginLeft:70}} className={styles.container}>
            <div className={styles.magnify_container}>

              {showMagnifier && <Stage ref={stageRef} x={0} y={0}

                width={200} height={200}>
                <Layer width={200} height={200} ref={layerRef}>
                  <MagnifiedTooltip
                    height={heightCalculate}
                    image={image}
                    width={imageWidth}
                  />
                  <Circle
                    x={60}
                    y={65}
                    fill={'#219EBC'}
                    width={10}
                    height={10}
                    radius={5}
                  />
                </Layer>
              </Stage>}
            </div>
            <div style={{  }}>
              <label className={commonStyles.heading}>
                Got it!
            </label>
              <div className={styles.description_container}>
                <label
                  className={commonStyles.description}
                >
                  Let’s get down to final refinements. Pull these dots all the way to the outermost edges of your wall opening or existing door frame.
              </label>
              </div>
              <div onClick={async (e) => {
                e.preventDefault();
                await refineCorners({ variables: { uuid: uuid, x: Math.floor(x), y: Math.floor(y), x2: Math.floor(x2), y2: Math.floor(y2), x3: Math.floor(x3), y3: Math.floor(y3), x4: Math.floor(x4), y4: Math.floor(y4) } });

                props.history.push({ pathname: `/${key}/${uuid}/doors`, search: doorId ? `?door=${doorId}` : undefined })
              }} className={commonStyles.button_container}>
                {!loading && <label className={commonStyles.button_text}>
                  Done
              </label>}

                {loading && <label className={commonStyles.loading}>
                  &#x25cc;
                </label>}
              </div>
            </div>
          </div>
        </div>
      )
  );
};
export default Refine;