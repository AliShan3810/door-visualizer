import React, { useEffect, useMemo, useRef, useState } from "react";

import { useQuery, useLazyQuery } from "@apollo/client";
import {
  GET_USER_SCENERIO,
  GET_VISUAL_DOORS,
  GET_VISUAL_DOOR,
  GET_VISUALIZED_DOOR,
} from "../../graphQL/Queries";

import commonStyles from "../../css/global.module.css";

import HorizontalView from "../../components/HorizontalView/HorizontalView";
import VerticalView from "../../components/VerticalView/VerticalView";
import UserScenario from "../../libs/lightingEngine/UserScenario";
import DoorParameters from "../../libs/lightingEngine/DoorParameters";
import LightingEngine from "../../libs/lightingEngine/LightingEngine";
import LightSources from "../../libs/lightingEngine/LightSources";
import LightingParameters from "../../libs/lightingEngine/LightingParameters";

const ImageVisualization = (props) => {
  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);

  const [image, setImage] = useState(new window.Image());
  const [doorImg, setDoorImg] = useState();
  const shareDoorId = props.match.params?.doorId;
  const [selectedDoorId, setSelectedDoorId] = useState(shareDoorId ? shareDoorId : null);

  const heightCalculate = window.innerHeight - 105;

  const calcImgWidth = useMemo(
    () => (imageW, imageH) => {
      return heightCalculate * (imageW / imageH);
    },
    [heightCalculate]
  );

  const calcImgHeight = useMemo(
    () => (imageW, imageH) => {
      fixedWidth = window.innerWidth * 0.7;
      return (imageH / imageW) * fixedWidth;
    },
    [heightCalculate]
  );

  var fixedWidth;
  const visualizedImageRef = useRef();
  const stageRef = useRef(null);

  const canvasThree = visualizedImageRef?.current;
  const key = props.match.params.key;
  const uuid = props.match.params.uuid;
  const doorFitImage = useMemo(() => {
    var img = new window.Image();
    img.addEventListener("load", () => {
      const ctxCanvasThree = canvasThree?.getContext("2d");
      ctxCanvasThree?.drawImage(
        doorFitImage,
        0,
        0,
        calcImgWidth(doorFitImage.width, doorFitImage.height),
        heightCalculate
      );
    });
    return img;
  }, [heightCalculate, calcImgWidth, canvasThree, selectedDoorId, shareDoorId]);

  const {
    data: getUserScenarioData,
    loading: getUserScenarioLoading,
    error: getUserScenarioError,
  } = useQuery(GET_USER_SCENERIO, {
    variables: { uuid: uuid },
  });

  const {
    data: visualDoors,
    loading: visualDoorsLoading,
    // error: visualDoorsError,
  } = useQuery(GET_VISUAL_DOORS, {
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
      // loading: visualizedDoorQueryLoading,
      data: visualizedDoorQueryData,
    },
  ] = useLazyQuery(GET_VISUALIZED_DOOR);

  var shadowImage;
  var doorImage;

  if (selectedDoorId && visualDoors && !shareDoorId) {
    let filterArray = [];
    filterArray = visualDoors?.getVisualDoors
    const visualDoor = filterArray.filter((value) => value.id == selectedDoorId)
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
  const fittedImage = visualizedDoorQueryData?.getVisualizedUserScenario?.fittedImage?.url;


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
    const fitDoorImage = (doorImage) => {
      doorFitImage.crossOrigin = "*";
      doorFitImage.src = doorImage;
    };

    if (fittedImage && selectedDoorId) {
      fitDoorImage(fittedImage);
    }
  }, [fittedImage, selectedDoorId, shareDoorId]);

  const doorParameters = new DoorParameters();

  useEffect(() => {
    if (!getUserScenarioData) {
      return;
    }

    const applyLights = () => {

      const corners = getUserScenarioData?.getUserScenario?.corners;
      const doorCoordinates = Object.entries(corners);

      const getUserScenario = {
        image: {
          url: getUserScenarioData?.getUserScenario?.image?.url,
        },
        lightSourceParameters: {
          intensity : getUserScenarioData?.getUserScenario?.lightSourceParameters?.intensity,
          location : getUserScenarioData?.getUserScenario?.lightSourceParameters?.location,
        },
        lightingParameters: {
          damp : getUserScenarioData?.getUserScenario?.lightingParameters?.damp,
          ambient : getUserScenarioData?.getUserScenario?.lightingParameters?.ambient,
          boost : getUserScenarioData?.getUserScenario?.lightingParameters?.boost,
        },
        doorParameters: {
          type : getUserScenarioData?.getUserScenario?.doorParameters?.type,
          flipped : getUserScenarioData?.getUserScenario?.doorParameters?.flipped,
        }
      };

      if (canvasThree) {
        const lightSources = new LightSources(
          getUserScenario?.lightSourceParameters?.location,
          getUserScenario?.lightSourceParameters?.intensity
        );
        const lightParameters = new LightingParameters(
          getUserScenario?.lightingParameters?.boost,
          getUserScenario?.lightingParameters?.damp,
          getUserScenario?.lightingParameters?.ambient
        );
        const scenario = new UserScenario(
          getUserScenario?.image?.url,
          doorCoordinates,
          lightSources,
          lightParameters
        );

        const lighting_engine = new LightingEngine(canvasThree, scenario);

        doorParameters.update(         
          doorImage,
          getUserScenario?.doorParameters?.type,
          getUserScenario?.doorParameters?.flipped,
          shadowImage
        );

        const feedDoorToEngine = (doorParameters) => {
          if (lighting_engine.isReady()) {
            lighting_engine.updateDoor(doorParameters);
            setTimeout(outputHandler, 5000);
          } else {
            setTimeout(feedDoorToEngine, 1000);
          }
        };
        const outputHandler = async () => {
          if (lighting_engine.isReady()) {
            var data = lighting_engine.getCurrentRender();
            const res: Response = await fetch(data.b_64);
            const blob: Blob = await res.blob();
            const newFile = new File([blob], "image", { type: "image/png" });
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
    if (selectedDoorId || shareDoorId) {
      applyLights();
    }
  }, [selectedDoorId, shareDoorId, canvasThree, singleVisualDoor, getUserScenarioData]);
  useEffect(() => {
    if (doorImg && selectedDoorId && uuid) {
      getVisualizedDoor({
        variables: {
          uuid: uuid,
          visualDoorId: `${selectedDoorId}`,
          shadowImage: doorImg,
        },
      });
    }
  }, [doorImg, selectedDoorId, shareDoorId]);

  useEffect(() => {
    if (selectedDoorId || shareDoorId) {
      getVisualDoor({
        variables: {

          visualDoorId: `${selectedDoorId}`,
        },
      });
    }
  }, [selectedDoorId, shareDoorId, shareDoorId]);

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

  const getDoorId = (doorId) => {
    setSelectedDoorId(doorId);
  };

  const onClick = (e) => {
    e.preventDefault();
    props.history.push({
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
  var link = { x: null };
  const downloadURI = (uri, name) => {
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
        imageWidth={
          imageWidth > window.innerWidth * 0.75 ? fixedWidth : imageWidth
        }
        heightCalculate={
          imageWidth > window.innerWidth * 0.75 ? imageHeight : heightCalculate
        }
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
      />
    );
  }
  if (image && imageWidth <= heightCalculate) {
    return (
      <VerticalView
        imageWidth={imageWidth}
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
      />
    );
  }
};
export default ImageVisualization;
