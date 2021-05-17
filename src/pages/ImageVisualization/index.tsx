import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  useLocation,
  useHistory,
  useParams
} from "react-router-dom";

import { useQuery, useLazyQuery } from "@apollo/client";
import {
  GET_USER_SCENERIO,
  GET_VISUAL_DOORS,
  GET_VISUAL_DOOR,
  GET_VISUALIZED_DOOR,
} from "../../graphQL/Queries";

import commonStyles from "../../css/global.module.css";
import {
  LightSourceType,
  LightingType,
  UserScenerioType
} from "./types";

import HorizontalView from "../../components/HorizontalView/HorizontalView";
import VerticalView from "../../components/VerticalView/VerticalView";
import UserScenario from "../../libs/lightingEngine/UserScenario";
import DoorParameters from "../../libs/lightingEngine/DoorParameters";
import LightingEngine from "../../libs/lightingEngine/LightingEngine";
import LightSources from "../../libs/lightingEngine/LightSources";
import LightingParameters from "../../libs/lightingEngine/LightingParameters";
import Konva from "konva";

function useURLQuery(): URLSearchParams {
  return new URLSearchParams(useLocation().search);
}

const ImageVisualization = (props: any) => {
  const [imgW, setImgW] = useState<number>(1);
  const [imgH, setImgH] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  const [isShare, setIsShare] = useState<boolean>(true);

  let query = useURLQuery();
  let history = useHistory<any>();
  let { key, uuid, doorId: shareDoorId } = useParams<any>()
  const doorId: string | null = query.get("door")


  const [image, setImage] = useState<HTMLImageElement>(new window.Image());
  const [doorImg, setDoorImg] = useState();

  const [selectedDoorId, setSelectedDoorId] = useState<string>(shareDoorId ? shareDoorId : doorId ? doorId : "");

  const heightCalculate = window.innerHeight - 105;

  const calcImgWidth = useMemo(
    () => (imageW: number, imageH: number): number => {
      return heightCalculate * (imageW / imageH);
    },
    [heightCalculate]
  );

  const calcImgHeight = useMemo(
    () => (imageW: number, imageH: number): number => {
      fixedWidth = window.innerWidth * 0.65;
      return (imageH / imageW) * fixedWidth;
    },
    [heightCalculate]
  );

  var fixedWidth;
  const visualizedImageRef = useRef<Konva.Image>();
  const stageRef = useRef<Konva.Stage>(null);

  const canvasThree: Konva.Image | undefined = visualizedImageRef?.current;


  const doorFitImage: any = useMemo((): any => {
    var img: HTMLImageElement = new window.Image();
    img.addEventListener("load", () => {
      const ctxCanvasThree = canvasThree?.getContext();
      ctxCanvasThree?.drawImage(
        doorFitImage,
        0,
        0,
        calcImgWidth(doorFitImage.width, doorFitImage.height),
        heightCalculate
      );
        setLoading(false)
    });
    return img;
  }, [heightCalculate, calcImgWidth, canvasThree, selectedDoorId, shareDoorId, doorId]);

  const {
    data: getUserScenarioData,
    loading: getUserScenarioLoading,
    error: getUserScenarioError,
  }: any = useQuery(GET_USER_SCENERIO, {
    variables: { uuid: uuid },
  });

  const {
    data: visualDoors,
    loading: visualDoorsLoading,
    // error: visualDoorsError,
  }: any = useQuery(GET_VISUAL_DOORS, {
    variables: { key: key },
  });

  const [
    getVisualDoor,
    {
      // loading: visualizedDoorQueryLoading, 
      data: singleVisualDoor },
  ] = useLazyQuery(GET_VISUAL_DOOR);

  const [
    getVisualizedDoor,
    {
      loading: visualizedDoorQueryLoading,
      error: visualizedDoorQueryError,
      data: visualizedDoorQueryData,
    },
  ] = useLazyQuery(GET_VISUALIZED_DOOR);

  var shadowImage: string;
  var doorImage: string;

  if (selectedDoorId && visualDoors && !shareDoorId && !doorId) {
    let filterArray: Array<any> = [];
    filterArray = visualDoors?.getVisualDoors
    const visualDoor: any = filterArray.filter((value: any) => value.id == selectedDoorId)
    if (visualDoor && selectedDoorId) {
      shadowImage = visualDoor[0]?.getShadowImage.url
      doorImage = visualDoor[0]?.thumbnail.url
    }
  }
  else {
    shadowImage = singleVisualDoor?.getVisualDoor?.getShadowImage.url
    doorImage = singleVisualDoor?.getVisualDoor?.thumbnail.url
  }

  const imageWidth = calcImgWidth(imgW, imgH);
  const imageHeight = calcImgHeight(imgW, imgH);
  const fittedImage: string = visualizedDoorQueryData?.getVisualizedUserScenario?.fittedImage?.url;

  useEffect(() => {
    if (!getUserScenarioLoading && getUserScenarioData?.getUserScenario?.image?.url && image) {
      image.crossOrigin = "*";
      image.onload = () => {
        setImgW(image.width);
        setImgH(image.height);
      };
      image.src = getUserScenarioData?.getUserScenario.image.url;
      setImage(image);
    }
  }, [getUserScenarioLoading, getUserScenarioData?.getUserScenario?.image?.url, image]);

  useEffect(() => {
    const fitDoorImage = (doorImage: any) => {
      doorFitImage.crossOrigin = "*";
      doorFitImage.src = doorImage;
    };

    if (fittedImage && visualizedDoorQueryData) {
      if(!visualizedDoorQueryLoading)
      {fitDoorImage(fittedImage);}
      else{
        alert("Error")
      }
    }
  }, [fittedImage, visualizedDoorQueryData, shareDoorId, doorId]);

  useEffect(() => {
    if(shareDoorId || doorId){
      setLoading(true)
    }
  }, []);


  const doorParameters = new DoorParameters("", "", false, "");

  useEffect(() => {
    if (!getUserScenarioData) {
      return;
    }

    const applyLights = () => {

      const corners: any = getUserScenarioData?.getUserScenario?.corners;
      const doorCoordinates: any = Object.entries(corners);

      const getUserScenario: any = {
        image: {
          url: getUserScenarioData?.getUserScenario?.image?.url,
        },
        lightSourceParameters: {
          intensity: getUserScenarioData?.getUserScenario?.lightSourceParameters?.intensity,
          location: getUserScenarioData?.getUserScenario?.lightSourceParameters?.location,
        },
        lightingParameters: {
          damp: getUserScenarioData?.getUserScenario?.lightingParameters?.damp,
          ambient: getUserScenarioData?.getUserScenario?.lightingParameters?.ambient,
          boost: getUserScenarioData?.getUserScenario?.lightingParameters?.boost,
        },
      };

      const lightSourceParameters: LightSourceType = {
        location: getUserScenario?.lightSourceParameters?.location,
        intensity: getUserScenario?.lightSourceParameters?.intensity,
      };

      const lightingTypeParameters: LightingType = {
        boost: getUserScenario?.lightingParameters?.boost,
        damp: getUserScenario?.lightingParameters?.damp,
        ambient: getUserScenario?.lightingParameters?.ambient,
      };

      if (canvasThree) {
        const lightSources = new LightSources(
          lightSourceParameters.location,
          lightSourceParameters.intensity
        );
        const lightParameters: any = new LightingParameters(
          lightingTypeParameters?.boost,
          lightingTypeParameters?.damp,
          lightingTypeParameters?.ambient
        );

        const UserScenarioTypeParameters: UserScenerioType = {
          url: getUserScenario?.image?.url,
          doorCoordinates: doorCoordinates,
        };
        const scenario = new UserScenario(
          UserScenarioTypeParameters?.url,
          UserScenarioTypeParameters?.doorCoordinates,
          lightSources,
          lightParameters
        );

        const lighting_engine = new LightingEngine(canvasThree, scenario);

        doorParameters.update(
          doorImage,
          'single',
          false,
          shadowImage
        );

        const feedDoorToEngine = (doorParameters: any) => {
          if (lighting_engine.isReady()) {
            lighting_engine.updateDoor(doorParameters);
            setTimeout(outputHandler, 5000);
          } else {
            setTimeout(feedDoorToEngine, 1000);
          }
        };
        const outputHandler = async () => {
          if (lighting_engine.isReady()) {
            var data: any = lighting_engine.getCurrentRender();
            const res: Response = await fetch(data.b_64);
            const blob: Blob = await res.blob();
            const newFile: any = new File([blob], "image", { type: "image/png" });
            setDoorImg(newFile);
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
        };
        feedDoorToEngine(doorParameters);
      }
    };
    if (selectedDoorId || shareDoorId || doorId) {
      applyLights();
    }
  }, [selectedDoorId, shareDoorId, doorId, singleVisualDoor, getUserScenarioData]);

  useEffect(() => {
    if (doorImg && selectedDoorId && uuid) {
      getVisualizedDoor({        
        variables: {
          uuid: uuid,
          visualDoorId: `${selectedDoorId}`,
          lightingImage: doorImg,
        },
      });
    }
  }, [doorImg, selectedDoorId, shareDoorId, doorId]);

  useEffect(() => {
    if (selectedDoorId && isShare || shareDoorId || doorId) {
      getVisualDoor({
        variables: {
          visualDoorId: `${selectedDoorId}`,
        },
      });
    }
  }, [isShare, selectedDoorId, shareDoorId, doorId]);

  if (getUserScenarioLoading && visualDoorsLoading)
    return (
      <div className={commonStyles.error}>
        <p className={commonStyles.api_text}>&#x25cc;</p>
      </div>
    );
  if (getUserScenarioError)
    return (
      <div className={commonStyles.loading}>
        <p className={commonStyles.api_text}>Error &#x2620;</p>
      </div>
    );

  const getDoorId = (doorId: any) => {
    setSelectedDoorId(doorId);
  };

  const onClick = (e: any) => {
    e.preventDefault();
    history.push({
      pathname: `/${key}/${uuid}/refine`
    });
  };

  // const handleOnSubmit = async () => {
  //   const response = await fetch(getUserScenario.image.url);
  //   // here image is url/location of image
  //   const blob = await response.blob();
  //   const file = new File([blob], "share.jpg", { type: blob.type });
  //   if (navigator.share) {
  //     await navigator
  //       .share({
  //         title: "title",
  //         text: "your text",
  //         url: "https://web.whatsapp.com/",
  //         files: [file],
  //       })
  //       .then(() => console.log("Successful share"))
  //       .catch((error) => console.log("Error in sharing", error));
  //   } else {
  //     console.log(`system does not support sharing files.`);
  //   }
  // };
  var link: any = { x: null };
  const downloadURI = (uri: any, name: any) => {
    link.x = document.createElement("a");
    link.x.download = name;
    link.x.href = uri;
    document.body.appendChild(link.x);
    link.x.click();
    document.body.removeChild(link.x);
    delete link.x;
  };
  if (image && imageWidth > heightCalculate) {
    return (
      <HorizontalView
        setIsShare={setIsShare}
        imageWidth={
          imageWidth > window.innerWidth * 0.75 ? fixedWidth : imageWidth
        }
        heightCalculate={
          imageWidth > window.innerWidth * 0.75 ? imageHeight : heightCalculate
        }
        keyValue={key}
        stageRef={stageRef}
        visualizedImageRef={visualizedImageRef}
        image={image}
        onPress={onClick}
        visualDoors={visualDoors}
        imgW={imgW}
        downloadURI={downloadURI}
        getDoorId={getDoorId}
        doorFitImage={doorFitImage}
        visualDoorsLoading={visualDoorsLoading}
        selectedDoor={selectedDoorId}
        setLoading={setLoading}
        loading={loading}
      />
    );
  }
  if (image && imageWidth <= heightCalculate) {
    return (
      <VerticalView
        setIsShare={setIsShare}
        imageWidth={imageWidth}
        keyValue={key}
        heightCalculate={heightCalculate}
        stageRef={stageRef}
        visualizedImageRef={visualizedImageRef}
        image={image}
        onPress={onClick}
        visualDoorsLoading={visualDoorsLoading}
        visualDoors={visualDoors}
        downloadURI={downloadURI}
        getDoorId={getDoorId}
        doorFitImage={doorFitImage}
        selectedDoor={selectedDoorId}
        setLoading={setLoading}
        loading={loading}
      />
    );
  }

  return <></>;
};
export default ImageVisualization;
