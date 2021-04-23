import React, { useEffect, useRef, useState } from "react";
import { Stage, Layer, Image } from 'react-konva';
import { Link } from 'react-router-dom'
import { useQuery, useMutation } from "@apollo/client";
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  AmbientLight,
  TextureLoader,
  Mesh,
  PlaneGeometry,
  MeshPhongMaterial,
  Object3D,
} from "three";
import "../css/ImageVisualization.css";
import UserScenario from '../components/lightingImage/UserScenario';
import LightingEngine from '../components/lightingImage/LightingEngine';
import { GET_REFINED_CORNERS, GET_VISUAL_DOORS } from "../graphQL/Queries";
import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import cameraImage from "../assets/images/camera.png"
import share from "../assets/images/share.png"
import rightArrow from "../assets/images/rightArrow.png"
import downArrow from "../assets/images/downArrow.png"
import canvasImg from "../assets/images/canvasImage.png"
import door8 from "../assets/images/door8.png"
import door9 from "../assets/images/door9.png"
import door10 from "../assets/images/door10.png"
import door11 from "../assets/images/door11.png"
import deinetuer from "../assets/images/own_flat_ahorn_01eiche_vintage_cross_01.png"
import shadowRight from "../assets/shadows_new/own_flat_shadow-right2.png";
import shadowRight1 from "../assets/shadows_new/own_flat_shadow-right1.png";
import shadowCentre from "../assets/shadows_new/own_flat_shadow-center.png";
import shadowLeft1 from "../assets/shadows_new/own_flat_shadow-left1.png";
import shadowLeft2 from "../assets/shadows_new/own_flat_shadow-left2.png";
const ImageVisualization = (props) => {

  const [shareFile, setShareFile] = useState(null);
  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);
  const [image, setImage] = useState(new window.Image());
  const [doorImg, setDoorImg] = useState();
  const heightCalculate = window.innerHeight - 40 - 40
  const points = {
    points: [
        [
            65.25654260889564,
            264.02515279798337
        ],
        [
            429,
            244
        ],
        [
            443,
            875
        ],
        [
            108,
            895
        ]
      ]
}

const lightSources = [
  [
      587,
      545,
      0.803285962703124,
      26114
  ],
  [
      610,
      329,
      0.8238704177323103,
      21148
  ],
  [
      608,
      1159,
      0.7888235294117647,
      7162
  ],
  [
      735,
      873,
      0.8056093323405311,
      2074
  ],
  [
      739,
      1044,
      0.796078431372549,
      6000
  ],
  [
      1189,
      370,
      0.8111026228673288,
      269794
  ],
  [
      1030,
      1159,
      0.8387543252595155,
      4838
  ],
  [
      1124,
      1143,
      0.872829131652661,
      8080
  ],
  [
      1215,
      1128,
      0.8869565217391304,
      8690
  ],
  [
      1379,
      1044,
      0.8351902350344111,
      7907
  ],
  [
      1340,
      1156,
      0.8658263305322128,
      3985
  ],
  [
      1524,
      661,
      0.8063916475681182,
      10283
  ],
  [
      1509,
      473,
      0.8339803921568627,
      33012
  ]
]

  const calcImgWidth = (imageW, imageH) => {
    return heightCalculate * (imageW / imageH)
  }
  const canvasRef = useRef();
  const imagePath = props.location.state.imageUrl
  const key = props.location.state.key
  const uuid = props.location.state.uuid
  const { loading, error } = useQuery(GET_REFINED_CORNERS, { variables: { uuid: uuid } });
  var visualDoors = useQuery(GET_VISUAL_DOORS);
  const imageWidth = calcImgWidth(imgW, imgH);
  var scene = new Scene();
  var camera = new PerspectiveCamera(
    75,
    window.innerWidth / heightCalculate,
    0.1,
    1000
  );
  var renderer = new WebGLRenderer({ alpha: true, preserveDrawingBuffer: true });
  renderer.autoClear = true;
  renderer.setSize(heightCalculate);

  useEffect(() => {
    if (!loading) {
      const DOOR_SRC = deinetuer;
      var doorSrc = DOOR_SRC;
      const door = new Object3D();
      const doorTexture = new TextureLoader();
      const canvasThree = canvasRef.current;
      const canvasImage = canvasThree.getContext('2d');
      const ctxCanvasThree = canvasThree.getContext("2d");
      const scenario = new UserScenario(image, points, lightSources);
      const lighting = new LightingEngine(canvasThree, scenario);
      // canvasThree.width = 612
      // canvasThree.height = 407;

      image.onload = () => {
        // canvasImage.drawImage(image, 0, 0, image.width, image.height);
        setImgW(image.width);
        setImgH(image.height);
        applyLights()
      };
      image.src = imagePath;
      setImage(image)
      // var lights = [];
      const doorImage = new window.Image();
      // var backgroundImage= new Image();
      var light_sources, sum, len, area_sum, average, d_img;
      // var currFrame = [];
      var isDoorWhite = 0;
      var nfDoor = false;
      // var leftlights, rightlights, centerlights, doorArea;
      // var flip = "0";
      camera.position.z = 100 / Math.tan(Math.PI * ((0.5 * 75) / 180));
      var shadows = [];
      shadows[0] = shadowRight;
      shadows[1] = shadowRight1;
      shadows[2] = shadowCentre;
      shadows[3] = shadowLeft1;
      shadows[4] = shadowLeft2;
      //   const removeAllLights = () => {
      //     var i = 0;
      //     console.log("removing lights %f **************", scene.children.length);
      //     leftlights = 0;
      //     rightlights = 0;
      //     centerlights = 0;
      //     while (i < scene.children.length) {
      //       console.log('scene children',scene.children[i]);
      //       if (
      //         scene.children[i].type == "DirectionalLight" ||
      //         scene.children[i].type == "AmbientLight" ||
      //         scene.children[i].type == "SpotLight"
      //       ) {
      //         scene.remove(scene.children[i]);
      //       } else {
      //         i++;
      //       }
      //    }
      //  }
      // const returnGrad = (c1, c2) => {
      //   var val = parseFloat(c1.y - c2.y) / (c1.x - c2.x);
      //   return val;
      // }
      // const getLen = (c1, c2) => {
      //   return Math.sqrt((c1[0] - c2[0]) ** 2 + (c1[1] - c2[1]) ** 2);
      // }

      // const getLen2 = (c1, c2) => {
      //   return Math.sqrt((c1.x - c2.x) ** 2 + (c1.y - c2.y) ** 2);
      // }

      const applyLights = () => {
        // removeAllLights();
        var boost = -0.5 / Math.log10(len + 5.5);
        if (boost < -0.6) boost = -0.6;
        if (boost > -0.55) boost = -0.55;
        if (isDoorWhite) {
          const avgoverlen = average / len;
          if (average < 0.4) boost *= 1.4;
          else if (avgoverlen > 0.7) boost *= 1.28;
          else boost *= 1.7;
        } else {
          const avgoverlen = average / len;
          if (average < 0.4) boost *= 1;
          else if (avgoverlen > 0.7) boost *= 0.81;
          else boost *= 1.1;
        }
        var damp = 0.78;
        if (isDoorWhite) {
          const avgoverlen = average / len;
          if (average < 0.4) {
            damp *= 0.65;
          } else if (avgoverlen > 0.7) {
            damp *= 0.88;
          } else {
            damp *= 0.78;
          }
        }
        var ambient = (1 - damp) * (3 * average);
        var flag = false;

        const doorCenter = [
          // (currFrame[0][0] + currFrame[1][0]) / 2,
          // (currFrame[1][1] + currFrame[2][1]) / 2,
        ];

        // for (var i = 0; i < light_sources.length; i++) {
        //   const source = light_sources[i]; 
        //   var xx = (source[0] * canvasThree.width) / backgroundImage.width;
        //   var yy = (source[1] * canvasThree.height) / backgroundImage.height;
        //   var area = parseFloat(source[3]);
        //   var inten = parseFloat(source[2]);
        //   doorArea =
        //     // getLen(currFrame[0], currFrame[1]) *
        //     // (backgroundImage.width / canvasThree.width);
        //   // getLen(currFrame[1], currFrame[2]) *
        //   //   (backgroundImage.height / canvasThree.height);
        //   console.log("Door Area: %f, \n Light Area: %f ", doorArea, area);
        //   flag = true;
        //   const intensity =
        //     (1 + boost) * (area / area_sum) * ((1.2 * inten) / average);
        //   // const maxWidth = hCanvas.width;
        //   // const maxHeight = hCanvas.height;
        //   const maxWidth = backgroundImage.width;
        //   const maxHeight = backgroundImage.height;
        //   console.log("biWidth: %f, biHeight: %f", maxWidth, maxHeight);
        //   var xR = (xx - doorCenter[0]) / canvasThree.width;
        //   //var xR = (-maxWidth / 2 + source[0]) / maxWidth;
        //   var yR = (-yy + doorCenter[1]) / canvasThree.height;
        //   // var yR = (maxHeight / 2 - source[1]) / maxHeight;
        //   var zR = area / area_sum;

        //   //light segmentation
        //   const x_max = 55;
        //     // currFrame[1][0] > currFrame[2][0] ? currFrame[1][0] : currFrame[2][0];
        //   const x_min = 55;
        //     // currFrame[0][0] < currFrame[3][0] ? currFrame[0][0] : currFrame[3][0];
        //   if (xx < x_min) leftlights++;
        //   else if (xx > x_max) rightlights++;
        //   else centerlights++;

        //   if (flip == "1") xR = -1 * xR;
        //   const spotlight = new SpotLight(0xffffff);
        //   scene.add(spotlight);
        //   render();
        //   // spotlight.position.set(100 * xR * 2, 0 + 200 * yR * 2, 110 * zR * 2);
        //   spotlight.position.set( 100, 3000, 100 );
        //   console.log(spotlight.position);
        //   spotlight.decay = 2;
        //   spotlight.penumbra = 0.5;
        //   spotlight.target = door;
        //   lights.push(spotlight);
        // }
        if (!flag) {
          ambient = 0.76;
          const light = new AmbientLight(0xffffff, ambient);
          scene.add(light);
        } else {
          const light = new AmbientLight(0xffffff, ambient);
          scene.add(light);
        }
        render();
        setTimeout(drawScene, 1);
      }
      // const step4LightingSetup = () => {
      // //   const bright_spots = [
      // //     [
      // //         587,
      // //         545,
      // //         0.803285962703124,
      // //         26114
      // //     ],
      // //     [
      // //         610,
      // //         329,
      // //         0.8238704177323103,
      // //         21148
      // //     ],
      // //     [
      // //         608,
      // //         1159,
      // //         0.7888235294117647,
      // //         7162
      // //     ],
      // //     [
      // //         735,
      // //         873,
      // //         0.8056093323405311,
      // //         2074
      // //     ],
      // //     [
      // //         739,
      // //         1044,
      // //         0.796078431372549,
      // //         6000
      // //     ],
      // //     [
      // //         1189,
      // //         370,
      // //         0.8111026228673288,
      // //         269794
      // //     ],
      // //     [
      // //         1030,
      // //         1159,
      // //         0.8387543252595155,
      // //         4838
      // //     ],
      // //     [
      // //         1124,
      // //         1143,
      // //         0.872829131652661,
      // //         8080
      // //     ],
      // //     [
      // //         1215,
      // //         1128,
      // //         0.8869565217391304,
      // //         8690
      // //     ],
      // //     [
      // //         1379,
      // //         1044,
      // //         0.8351902350344111,
      // //         7907
      // //     ],
      // //     [
      // //         1340,
      // //         1156,
      // //         0.8658263305322128,
      // //         3985
      // //     ],
      // //     [
      // //         1524,
      // //         661,
      // //         0.8063916475681182,
      // //         10283
      // //     ],
      // //     [
      // //         1509,
      // //         473,
      // //         0.8339803921568627,
      // //         33012
      // //     ]
      // // ]

      //   // light_sources = bright_spots;
      //   // // sum = parseFloat(this.response["sum"]);
      //   // sum = 10.768698880370518;
      //   // // len = parseInt(this.response["len"]);
      //   // len = 13;
      //   // // area_sum = parseFloat(this.response["area_sum"]);
      //   // area_sum = 409087;
      //   // average = sum / len;
      //   applyLights();
      // }
      const render = () => {
        renderer.render(scene, camera);
      }
      const drawScene = () => {
        // var imgData = renderer.domElement.toDataURL("image/png");
        doorImage.src = doorImg ? doorImg : canvasImg;
      }

      // const toScreenXY = (pos, canvas) => {
      //   var width = canvas.width,
      //     height = canvas.height;

      //   var p = new Vector3(pos.x, pos.y, pos.z);
      //   var vector = p.project(camera);

      //   vector.x = ((vector.x + 1) / 2) * width;
      //   vector.y = (-(vector.y - 1) / 2) * height;

      //   return vector;
      // }
      const doorImageWidth = (imageW, imageH) => {
        return heightCalculate * (imageW / imageH)
      }
      const handleTextureLoad = (texture) => {
        // removeAllPlanes();
        d_img = new MeshPhongMaterial({
          //CHANGED to MeshBasicMaterial
          map: texture,
        });
        d_img.map.needsUpdate = true; //ADDED

        var d_plane = new Mesh(new PlaneGeometry(100, 200), d_img);
        d_plane.overdraw = true;
        // scene.add(d_plane);
        // d_plane.position.set(0, 0, -10);

        door.add(d_plane.clone());
        door.children[0].position.set(-50, 0, 0);
        door.position.set(50, 0, 1);
        door.name = "door";
        scene.add(door);
        if (nfDoor) {
          render();
          setTimeout(drawScene, 1);
        } else {
          render();
        }
      }
      doorTexture.load(doorSrc, handleTextureLoad, undefined, undefined);
      //ANCHOR Door Image Load Event Handle
      doorImage.addEventListener("load", () => {
        // ctxCanvasThree.clearRect(0, 0, doorImageWidth(doorImage.width, doorImage.height), heightCalculate);
        ctxCanvasThree.drawImage(
          doorImage,
          0,
          0,
          doorImageWidth(doorImage.width, doorImage.height),
          heightCalculate,
        );

        //   door.children[0].geometry.verticesNeedUpdate = true;
        //   // const door_vert = door.children[0].geometry.vertices;
        //   const door_vert = [
        //     {
        //         "x": -50,
        //         "y": 100,
        //         "z": 0
        //     },
        //     {
        //         "x": 50,
        //         "y": 100,
        //         "z": 0
        //     },
        //     {
        //         "x": -50,
        //         "y": -100,
        //         "z": 0
        //     },
        //     {
        //         "x": 50,
        //         "y": -100,
        //         "z": 0
        //     }
        // ]
        //   console.log('door-vert', door_vert);
        //   const hiddenCanvas = canvasRef.current;
        //   const ctxHiddenCanvas = hiddenCanvas.getContext('2d');
        //   var p1 = toScreenXY(door_vert[0], render);
        //   var p2 = toScreenXY(door_vert[1], render);
        //   ctxCanvasThree.clearRect(0, 0, p1.x, canvasThree.height);
        //   ctxCanvasThree.clearRect(
        //     p2.x,
        //     0,
        //     canvasThree.width - p2.x,
        //     canvasThree.height
        //   );
        //   console.log(
        //     "Left Lights: %f, Right Lights: %f, center lights: %f",
        //     leftlights,
        //     rightlights,
        //     centerlights
        //   );
        //   //if (!rightlights) rightlights = 0.00001;
        //   if (!centerlights) centerlights = 0.00001;

        //   //const lrratio = leftlights / rightlights;
        //   const lcratio = leftlights / centerlights;
        //   const rcratio = rightlights / centerlights;

        //   console.log("lcratio: %f, rcratio: %f", lcratio, rcratio);

        //   var lightimg = new Image();

        //   if (Math.abs(lcratio - rcratio) < 0.3 && lcratio < rcratio)
        //     lightimg.src = flip == "0" ? shadows[3] : shadows[1];
        //   else if (Math.abs(lcratio - rcratio) < 0.3 && lcratio > rcratio)
        //     lightimg.src = flip == "0" ? shadows[1] : shadows[3];
        //   else if (Math.abs(lcratio - rcratio) > 0.5 && lcratio > rcratio)
        //     lightimg.src = flip == "0" ? shadows[4] : shadows[0];
        //   else if (Math.abs(lcratio - rcratio) > 0.5 && lcratio < rcratio)
        //     lightimg.src = flip == "0" ? shadows[0] : shadows[4];
        //   else lightimg.src = shadows[2];

        //   console.log('lightimg',lightimg.src);

        // lightimg.onload = function () {
        //   ctxHiddenCanvas.globalAlpha = 0.8;
        //   ctxHiddenCanvas.drawImage(
        //     lightimg,
        //     0,
        //     0,
        //     hiddenCanvas.width,
        //     hiddenCanvas.height
        //   );
        //     ctxCanvasThree.globalAlpha = 1;
        //     var lighting_data_url = hiddenCanvas.toDataURL("image/png");
        //   // if (currFrame[0][1] > currFrame[1][1]) {
        //   //   var temp = currFrame[0];
        //   //   currFrame[0] = currFrame[1];
        //   //   currFrame[1] = temp;
        //   // }
        //   // if (currFrame[2][1] > currFrame[3][1]) {
        //   //   var temp = currFrame[2];
        //   //   currFrame[2] = currFrame[3];
        //   //   currFrame[3] = temp;
        //   // }
        //   const currFrame = [
        //     [
        //         105.83454572802336,
        //         239.00015041285022
        //     ],
        //     [
        //         386,
        //         252
        //     ],
        //     [
        //         406,
        //         851
        //     ],
        //     [
        //         142,
        //         896
        //     ]
        // ]
        //   var c1 = {
        //     x: currFrame[0][0],
        //     y: currFrame[0][1],
        //   };
        //   var c2 = {
        //     x: currFrame[1][0],
        //     y: currFrame[1][1],
        //   };
        //   var c3 = {
        //     x: currFrame[2][0],
        //     y: currFrame[2][1],
        //   };
        //   var c4 = {
        //     x: currFrame[3][0],
        //     y: currFrame[3][1],
        //   };
        //   var gradients = [];
        //   gradients[0] = returnGrad(c1, c2);
        //   gradients[1] = returnGrad(c2, c3);
        //   gradients[2] = returnGrad(c4, c3);
        //   gradients[3] = returnGrad(c1, c4);

        //   var lengths = [];
        //   lengths[0] = getLen2(c1, c2);
        //   lengths[1] = getLen2(c2, c3);
        //   lengths[2] = getLen2(c4, c3);
        //   lengths[3] = getLen2(c1, c4);

        //   var dx = [];
        //   var dy = [];
        //   for (var i = 0; i < lengths.length; i++) {
        //     var pc;
        //     //reduced pcs to couple of pixels?
        //     if (i % 2) pc = 0.002;
        //     //0.0065;
        //     else pc = 0.01; //0.025;
        //     var theta = Math.atan(gradients[i]);
        //     var multiplier = gradients[i] < 0 ? -1 : 1;
        //     var inc = (multiplier * lengths[i] * pc) / 2;
        //     console.log((theta * 180) / Math.PI);
        //     dx.push(Math.cos(theta) * inc);
        //     dy.push(Math.sin(theta) * inc);
        //   }

        // };
      });
    }
  }, [loading, doorImg])

  var file;
  var sharing;
  useEffect(() => {
    async function fetchData() {
      const response = await fetch(imagePath);
      const blob = await response.blob();
      file = new File([blob], 'share.jpg', { type: blob.type });
      // sharing= URL.createObjectURL(file.target.files[0]);
      setShareFile(file)
    }
    fetchData();

  }, [])
  const handleOnSubmit = async () => {
    const response = await fetch(imagePath);
    // here image is url/location of image
    const blob = await response.blob();
    const file = new File([blob], 'share.jpg', { type: blob.type });
    if (navigator.share) {
      await navigator.share({
        title: "title",
        text: "your text",
        url: "https://web.whatsapp.com/",
        files: [file]
      })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error in sharing', error));
    } else {
      console.log(`system does not support sharing files.`);
    }
  }

  useEffect(() => {
    if (navigator.share === undefined) {
      if (window.location.protocol === 'http:') {
        window.location.replace(window.location.href.replace(/^http:/, 'https:'));
      }
    }
  }, []);
  const images = [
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
  ]
  if (loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;
  if (error) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }} ><p style={{ fontSize: 100 }}>Error &#x2620;</p></div>;
  return (
    imageWidth > heightCalculate ?
      (<div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
        <div style={{ position: "absolute", zIndex: 1, top: 15, left: 30 }}>
          <div
            onClick={(e) => {
              e.preventDefault();
              props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { uuid: uuid, imageUrl: imagePath, key: key, } })
            }}

            style={{ cursor: 'pointer', backgroundColor: '#219EBC', width: 32, borderRadius: 40, height: 32, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={arrow} style={{ width: 22, objectFit: 'fill' }} alt="Door" />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 0.3, marginTop: 40 }}>
            <Stage x={0} y={0} width={imageWidth} height={heightCalculate}>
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
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div class='camera' style={{ marginLeft: 30, marginTop: 10 }}>
                <img src={cameraImage} style={{ width: 20, objectFit: 'fill' }} alt="Door" />
              </div>
            </div>
            <div style={{ display: 'flex' }}>
              <div class="icon1">
                <img src={rightArrow} style={{ width: 20, objectFit: 'fill' }} alt="Door" />
              </div>
              <Link to={`${images[0].image}`} target="_blank" style={{ textDecoration: 'none' }} download>
                <div class="icon2" style={{ marginLeft: 20 }}>
                  <img src={downArrow} style={{ width: 13, objectFit: 'fill' }} alt="Door" />
                </div>
              </Link>
              <a style={{ textDecoration: 'none' }} target="blank" href={`whatsapp://send?text=${imagePath}`} data-original-title="whatsapp" rel="tooltip" data-placement="left" data-action="share/whatsapp/share">
                <div onClick={(e) => {
                  // e.preventDefault();
                  // handleOnSubmit()
                }} class="icon3" style={{ cursor: 'pointer', marginLeft: 20 }}>
                  <img src={share} style={{ width: 15, objectFit: 'fill' }} alt="Door" />
                </div>
              </a>
            </div>
          </div>
          {/* <div style={{ flex: 0.4, marginTop: 15}}> */}
          {/* <img src={door5} style={{ height: '100vh', objectFit: 'contain' }} alt="Door" /> */}
          {/* <canvas ref={canvasRef} /> */}
          {/* </div> */}
        </div>
        <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
        <div style={{ flex: 0.6, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginLeft: 40 }}>
            <div style={{ marginBottom: 30 }}>
              <label style={{ fontFamily: 'Roboto', color: '#3A3A3A', fontSize: 60, fontWeight: 700 }}>
                VISUALIZE
            </label>
              <div style={{ textAlign: 'justify', width: 300 }}>
                <label style={{ fontFamily: 'Roboto', color: '#3A3A3A', fontSize: 20, fontWeight: 400 }}>
                  Scroll through our range of doors and pick one you like.
            </label>
              </div>
            </div>
            <div style={{ width: 480 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', overflowY: 'scroll', height: 350 }}>
                {images.map((item, index) => {
                  return (
                    <div key={index} style={{ cursor: 'pointer' }} onClick={() => setDoorImg(item.image)}>
                      <img src={item.image} style={{ width: 100, height: 180, marginRight: 15, objectFit: 'fill' }} alt="Door" />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      ) :
      (
        <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
          <div style={{ flex: 0.15, marginTop: 20, marginRight: 10, display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div
              onClick={(e) => {
                e.preventDefault();
                props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { uuid: uuid, imageUrl: imagePath, key: key, } })
              }}
              style={{ backgroundColor: '#219EBC', width: 35, borderRadius: 40, height: 35, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img src={arrow} style={{ width: 22, objectFit: 'fill' }} alt="Door" />
            </div>
            <div class='camera' style={{ position: 'absolute', marginTop: 50 }}>
              <img src={cameraImage} style={{ width: 20, objectFit: 'fill'}} alt="Door" />
            </div>
          </div>
          <div style={{ flex: 0.3, marginTop: 15, marginBottom: 15 }}>
            <Stage x={0} y={0} width={imageWidth} height={heightCalculate}>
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
          <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
          <div style={{ flex: 0.6, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginLeft: 10 }}>
              <div style={{ marginLeft: 35, marginBottom: 30 }}>
                <label style={{ fontFamily: 'Roboto', color: '#3A3A3A', fontSize: 60, fontWeight: 700 }}>
                  VISUALIZE
            </label>
                <div style={{ textAlign: 'justify', width: 300 }}>
                  <label style={{ fontFamily: 'Roboto', color: '#3A3A3A', fontSize: 20, fontWeight: 400 }}>
                    Scroll through our range of doors and pick one you like.
            </label>
                </div>
              </div>
              <div style={{}}>
                <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', marginTop: 40 }}>
                  <div class="icon1">
                    <img src={rightArrow} style={{ width: 20, objectFit: 'fill' }} alt="Door" />
                  </div>
                  <div class="icon2">
                    <img src={downArrow} style={{ width: 13, objectFit: 'fill', }} alt="Door" />
                  </div>
                  <div class="icon3">
                    <img src={share} style={{ width: 15, objectFit: 'fill' }} alt="Door" />
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', marginRight: 100, marginLeft: 100, overflowY: 'scroll', height: 350 }}>
                  {images.map((item, index) => {
                    return (
                      <div key={index} style={{ cursor: 'pointer' }} onClick={() => setDoorImg(item.image)}>
                        <img src={item.image} style={{ width: 100, height: 180, marginRight: 15, objectFit: 'fill' }} alt="Door" />
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )
  );
};
export default ImageVisualization;