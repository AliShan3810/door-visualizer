import React, { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { Stage, Layer, Image } from 'react-konva';

import {
  useLocation,
  Link,
  useHistory,
  useParams
} from "react-router-dom";

import { GET_CUSTOMER_KEY } from "../../graphQL/Queries";
import { CREATE_USER_SCENERIO } from "../../graphQL/Mutations";

import styles from './styles.module.css';
import commonStyles from '../../css/global.module.css';

import FileUpload from "../../components/file-upload.component";

import logo from "../../assets/images/logo.png";
import arrow from "../../assets/images/backArrow.png";
import doubleArrow from "../../assets/images/double_arrow.png";
import AreaSelection from "../../components/AreaSelection";
import door from "../../assets/images/door.png"
import thumbnail from "../../assets/images/thumbnail.png"
import qrcode from "../../assets/images/qrcode.png"
import Konva from "konva";


function useURLQuery(): URLSearchParams {
  return new URLSearchParams(useLocation().search);
}

const Landing = (props: any) => {
  let history = useHistory<any>();
  let { key } = useParams<any>()

  const [uploadImage, setUploadImage] = useState<any>();
  const [url, setUrl] = useState<any>();
  const [keyValue, setKeyValue] = useState<string>("");
  const [selectionArea, setSelectionArea] = useState<boolean>(false);

  let query = useURLQuery();
  const doorId: string | null = query.get("door")

  const [createUserScenario, { data: userScenerioData, loading: userScenerioLoading }] = useMutation(CREATE_USER_SCENERIO);
  var uuid: string = userScenerioData?.createUserScenario?.id

  const { data: userData, loading: userLoading, error: userError }: any = useQuery(GET_CUSTOMER_KEY, { variables: { key: key } });

  useEffect(() => {
    if (!userScenerioLoading && uuid && url && key && history) {
      history.push({
        pathname: `/${key}/${uuid}/refine`, search: doorId ? `?door=${doorId}` : undefined,
        state: { fromDashboard: false }
      })
    }
  }, [userScenerioLoading, uuid, url, key, history])

  const [imgW, setImgW] = useState<number>(1);
  const [imgH, setImgH] = useState<number>(1);

  const [start, setStart] = useState<number>(0);
  const [end, setEnd] = useState<number>(2);

  const [image, setImage] = useState<HTMLImageElement>(new window.Image());
  const [doubleArrowPath, setDoubleArrowPath] = useState<HTMLImageElement>(new window.Image());

  const imageRef = useRef<Konva.Image>(null);

  const heightCalculate: number = window.innerHeight - 10 - 30

  const calcImgWidth = (imageW: number, imageH: number): number => {
    return heightCalculate * (imageW / imageH)
  }
  const calcImgHeight = (imageW: number, imageH: number): number => {
    fixedWidth = window.innerWidth * 0.75;
    return (imageH / imageW) * fixedWidth
  };

  useEffect(() => {
    if (uploadImage) {
      const img: HTMLImageElement = new window.Image();
      const doubleArroww: HTMLImageElement = new window.Image();
      img.crossOrigin = "Anonymous";
      doubleArroww.crossOrigin = "Anonymous";
      var url: any = URL.createObjectURL(uploadImage);
      setUrl(url)
      img.src = url
      doubleArroww.src = doubleArrow
      setImage(img);
      setDoubleArrowPath(doubleArroww)
      setActualImageDimensions(url);
    }
  }, [uploadImage]);

  const imageWidth = calcImgWidth(imgW, imgH);
  const imageHeight = calcImgHeight(imgW, imgH)

  useEffect(() => {

    setStart(imageWidth / 2 - selectionWidth / 2)

  }, [imageWidth, heightCalculate])


  useEffect(() => {
    if (!userLoading && userData?.getCustomer?.key) {
      if (userData?.getCustomer?.key) {
        setKeyValue(userData?.getCustomer?.key)
      }
    }
  }, [userLoading, userData?.getCustomer?.key])

  useEffect(() => {
    if (!userScenerioLoading && uuid && url && key && history) {
      history.push({
        pathname: `/${key}/${uuid}/refine`, search: doorId ? `?door=${doorId}` : undefined,
        state: { fromDashboard: false }
      })
    }
  }, [userScenerioLoading, uuid, url, key, history])

  if (selectionArea) {
    createUserScenario({ variables: { imageOrientation: imageWidth > heightCalculate ? "HORIZONTAL" : "VERTICAL", customerKey: key, doorLocation: { start, end }, fileUpload: uploadImage } });
  }
  useEffect(() => {
    if (imageWidth < heightCalculate && start && end && key && uploadImage) {
      createUserScenario({ variables: { imageOrientation: imageWidth > heightCalculate ? "HORIZONTAL" : "VERTICAL", customerKey: key, doorLocation: { start, end }, fileUpload: uploadImage } });
      setSelectionArea(true)
    }
  }, [imageWidth, end, heightCalculate, start, createUserScenario, key, uploadImage])

  var fixedWidth = window.innerWidth * 0.65;

  const setActualImageDimensions = (path: any) => {
    const img: HTMLImageElement = new window.Image();
    img.src = path
    img.onload = function () {
      setImgW(img.width);
      setImgH(img.height);
    }
  }
  const selectionWidth: number = 400;

  if (userLoading) return <div className={commonStyles.error}><p className={commonStyles.api_text}>&#x25cc;</p></div>;
  if (userError) return <div className={commonStyles.error} ><p className={commonStyles.api_text}>Error &#x2620;</p></div>;

  if (uploadImage && (imageWidth < heightCalculate) && uuid) {
    history.push({
      pathname: `/${key}/${uuid}/refine`, search: doorId ? `?door=${doorId}` : undefined,
      state: { fromDashboard: false }
    })
  }

  const updateUploadedFiles = (file: File) => {

    setUploadImage(file)

  }

  if (keyValue && !uploadImage) {
    return (
      <div className={styles.container}>
        <div className={commonStyles.door_container}>
          <img src={door} className={commonStyles.door_style} alt="Door" />
        </div>

        <div className={styles.logo_container}>
          <img src={logo} className={commonStyles.logo_style} alt="Door" />

          <div className={styles.text1_container}>
            <div style={{}}>
              <label className={commonStyles.text1}>
                Hello!
            </label>
            </div>
            <div className={styles.text2_container}>
              <label className={styles.text2}>
                Visualize doors at your place. Simply share a picture of a
                wall opening or an existing door and we’ll do the rest.
            </label>
            </div>
            <FileUpload
              accept=".jpg,.png,.jpeg"
              label="Profile Image(s)"
              multiple
              updateFilesCb={updateUploadedFiles}
            />
            <div className={styles.text2_main_container}>
              <img src={qrcode} style={{ width: 94, height: 94, marginRight: 20 }} alt='door' />
              <div className={styles.text2_container}>
                <label className={styles.text2}>
                  Don’t have pictures on your pc? {'\n'} Scan to proceed on your mobile.
              </label>
              </div>


            </div>
            <Link style={{ textDecoration: 'none' }}
              to={{
                pathname: `/${key}/examples`,
                search: doorId ? `?door=${doorId}` : undefined,
                state: { fromDashboard: false }
              }}
              className={styles.text3_main_container}>
              <div className={styles.text3_container}>
                <div style={{ marginTop: 5 }}>
                  <img style={{ width: 18, height: 18 }} src={thumbnail} alt='door' />
                </div>
                <div
                  style={{ marginLeft: 10 }}>
                  <label
                    className={styles.text3}>
                    or use one of our images
                  </label>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (imageWidth > heightCalculate) {
    return (
      <div style={{ height: window.innerHeight }} className={styles.second_main_container}>
        <div className={styles.second_logo_container}>
          <div
            onClick={(e) => {
              e.preventDefault();
              setUploadImage(null)
            }}
            className={styles.back_arrow_container}
          >
            <img
              src={arrow}
              className={styles.arrow}
              alt="Door"
            />
          </div>
        </div>
        <div style={{ marginTop: 10, marginBottom: 10, marginLeft: 100 }}>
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

              <AreaSelection height={(imageWidth > window.innerWidth * 0.75) ? imageHeight : window.innerHeight} start={start} end={end} setStart={setStart} setEnd={setEnd} selectionWidth={selectionWidth} doubleArrowPath={doubleArrowPath} />

            </Layer>
          </Stage>
        </div>
        <img src={logo} className={styles.second_logo} alt="Door" />
        <div className={styles.text4_container}>
          <div style={{ marginLeft: 40,  marginRight:80 }}>
            <label className={commonStyles.heading}>
              Nice!
            </label>
            <div className={styles.text5_container}>
              <label
                className={commonStyles.description}
              >
                Now please help us place your door properly.
                Drag this window to the center of your existing door or wall opening.
              </label>
            </div>
            <div onClick={async (e) => {
              e.preventDefault();
              await createUserScenario({ variables: { imageOrientation: imageWidth > heightCalculate ? "HORIZONTAL" : "VERTICAL", customerKey: key, doorLocation: { start, end }, fileUpload: uploadImage } });

            }} className={commonStyles.button_container}>
              {!userScenerioLoading && <label className={commonStyles.button_text}>
                Done
                </label>}
              {userScenerioLoading && <label className={commonStyles.loading}>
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
export default Landing;