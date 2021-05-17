import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Vector3,
  AmbientLight,
  TextureLoader,
  Mesh,
  PlaneGeometry,
  MeshPhongMaterial,
  Object3D,
  PointLight,
} from "three";

import DoorParameters from "./DoorParameters.js";


/**
 * Class representing the base lighting engine
 */
export default class LightingEngine {
  //canvasDOMObj is a canvas dom object
  //userScenario is an object of UserScenario export default class
  // #scene;
  // #camera;
  // #renderer;
  // #isBusy;
  // #displayCanvas;
  // #displayCtx;
  // #isDoorReady;
  // #hiddenCanvas;
  // #hiddenCtx;
  // #baseCanvas;
  // #baseCtx;
  // #door;
  // #lightimg;
  // #doorImage;
  // #doorTexture;
  // #d_img;
  // #userScenario;
  // #doorParameters;
  // #output;

  /**
   * Create the lighting engine
   * @param {HTMLCanvas} displayCanvasDOMObj The Canvas object currently used to display the final result in the WebApp
   * @param {UserScenario} userScenario The user scenario generated using the uploaded background image of the user
   */
  constructor(displayCanvasDOMObj, userScenario) {
    //Setting up properties
    //Internal
    this.setBusy();
    //For Image Processing
    this.displayCanvas = displayCanvasDOMObj;
    this.displayCtx = this.displayCanvas.getContext("2d");
    this.baseCanvas = document.createElement("canvas");
    this.baseCanvas.width = window.innerWidth;
    this.baseCanvas.height = window.innerHeight;
    this.baseCtx = this.baseCanvas.getContext("2d");
    this.hiddenCanvas = document.createElement("canvas");
    this.hiddenCtx = this.hiddenCanvas.getContext("2d");
    // const par = document.createElement("div");
    // document.appendChild(par);
    // par.style.display = "none";

    this.lightimg = new Image();
    this.lightimg.addEventListener("error", this.LImgOnError.bind(this));
    this.lightimg.addEventListener("load", this.LImgOnLoad.bind(this));
    this.doorImage = new Image();
    this.doorImage.addEventListener(
      "load",
      this.doorImageLoadHandler.bind(this)
    );

    //For ThreeJS Rendering
    this.door = new Object3D();
    this.doorTexture = new TextureLoader();
    //For now userscenario can only be assigned in constructor. Delete and recreate object in case of change in userscenario
    this.userScenario = userScenario;
    this.doorParameters = new DoorParameters();
    //Init
    this.setupScene();
    this.isDoorReady = false;
    this.setReady();
  }
  /**
   * Check if engine is currently performing a job.
   * @returns Whether or not the engine is ready for a command
   */
  isReady() {
    return !this.isBusy;
  }
  /**
   * Update door parameters and kick off the visualization process for the door
   * @param {DoorParameters} doorParameters
   */
  updateDoor(doorParameters) {
    this.setBusy();
    this.doorParameters = doorParameters;
    console.log("New Parameters", this.doorParameters);
    this.doorTexture.load(
      this.doorParameters.fileUrl,
      this.handleTextureLoad.bind(this),
      undefined,
      undefined
    );
  }
  /**
   * Get the latest rendered door
   * @returns The last valid output (Visualized but not fitted door)
   */
  getCurrentRender() {
    return this.output;
  }
  //Following are the internal working functions and are not needed by frontend.
  setBusy() {
    this.isBusy = true;
  }
  setReady() {
    console.log("I am ready");
    this.isBusy = false;
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
  setupScene() {
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.renderer = new WebGLRenderer({
      alpha: true,
      preserveDrawingBuffer: true,
    });
    this.renderer.autoClear = true;
    // this.renderer.physicallyCorrectLights = true;
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.domElement.style.display = "none";
    this.renderer.domElement.id = "rendererCanvas";
    document.body.appendChild(this.renderer.domElement);
    this.camera.position.z = 100 / Math.tan(Math.PI * ((0.5 * 75) / 180));
  }
  setupDoorObject() {
    var width = 100;
    var height = 200;
    if (this.doorParameters.type === "double") {
      width = 190;
    }
    var d_plane = new Mesh(new PlaneGeometry(width, height), this.d_img);
    d_plane.overdraw = true;
    // scene.add(d_plane);
    // d_plane.position.set(0, 0, -10);

    this.door.add(d_plane.clone());
    this.door.children[0].position.set(-50, 0, 0);
    this.door.position.set(50, 0, 1);
    this.door.name = "door";
    this.scene.add(this.door);
    this.render();
    this.isDoorReady = true;
    console.log("Ready", this.isDoorReady);
  }
  handleTextureLoad(texture) {
    if (this.isDoorReady) {
      this.d_img.map = texture;
      this.d_img.map.needsUpdate = true;
    } else {
      this.d_img = new MeshPhongMaterial({
        map: texture,
      });
      this.d_img.map.needsUpdate = true;
      this.setupDoorObject();
    }
    this.render();
    console.log("Rendered");
    if (this.userScenario.lightingParameters.valid) this.applyLights();
  }
  removeAllLights() {
    var i = 0;
    while (i < this.scene.children.length) {
      if (this.scene.children[i].type.includes("Light")) {
        this.scene.remove(this.scene.children[i]);
      } else {
        i++;
      }
    }
  }
  applyLights() {
    const boost = this.userScenario.lightingParameters.boost;
    var ambient = this.userScenario.lightingParameters.ambient;
    const light_sources = this.userScenario.lightSources;
    // const light_sources = [];
    const currFrame = this.userScenario.doorCoordinates;
    const backgroundImage = this.userScenario.backgroundImage;
    const flip = this.doorParameters.flip;
    const variant = this.doorParameters.type;

    const doorCenter = [
      (currFrame[0][0] + currFrame[1][0]) / 2,
      (currFrame[1][1] + currFrame[2][1]) / 2,
    ];
    var flag = false;

    this.removeAllLights();

    for (var i = 0; i < light_sources.length; i++) {
      const source = light_sources[i];
      var xx =
        (source.location[0] * this.displayCanvas.width) / backgroundImage.width;
      var yy =
        (source.location[1] * this.displayCanvas.height) /
        backgroundImage.height;
      flag = true;
      var multiplier = 1;
      if (!this.doorParameters.isWhite) {
        multiplier = 1;
        console.log("non white door!");
      }
      const intensity = (1 + boost) * source.intensity * multiplier;
      var xR = (xx - doorCenter[0]) / this.displayCanvas.width;
      var yR = (-yy + doorCenter[1]) / this.displayCanvas.height;
      var zR = 2;

      //light segmentation

      if (flip === "1") xR = -1 * xR;

      const spotlight = new PointLight(0xffffff, intensity);
      this.scene.add(spotlight);
      this.render();
      spotlight.position.set(
        100 * xR * 3.3,
        0 + 200 * yR * 3.3,
        110 * zR * 1.8
      );
      spotlight.decay = 2;
      spotlight.penumbra = 0.5;
      spotlight.target = this.door;
    }
    if (!flag) {
      ambient = 0.76;
      const light = new AmbientLight(0xffffff, ambient);
      this.scene.add(light);
    } else {
      const light = new AmbientLight(0xffffff, ambient);
      this.scene.add(light);
    }
    this.render();
    this.drawScene();
    // setTimeout(this.drawScene, 1);
  }
  drawScene() {
    var imgData = this.renderer.domElement.toDataURL("image/png");
    // this.doorImage.removeAttribute("src");
    // this.doorImage.src = imgData;
    this.doorImage = new Image();
    this.doorImage.addEventListener(
      "load",
      this.doorImageLoadHandler.bind(this)
    );
    this.doorImage.src = imgData;
  }
  toScreenXY(pos, canvas) {
    var width = canvas.width,
      height = canvas.height;

    var p = new Vector3(pos.x, pos.y, pos.z);
    var vector = p.project(this.camera);

    vector.x = ((vector.x + 1) / 2) * width;
    vector.y = (-(vector.y - 1) / 2) * height;

    return vector;
  }
  doorImageLoadHandler(event) {
    this.baseCtx.clearRect(0, 0, this.baseCanvas.width, this.baseCanvas.height);
    this.baseCtx.drawImage(
      this.doorImage,
      0,
      0,
      this.doorImage.width,
      this.doorImage.height,
      0,
      0,
      this.baseCtx.canvas.width,
      this.baseCtx.canvas.height
    );
    this.door.children[0].geometry.verticesNeedUpdate = true;
    var door_vert = [];
    const positon = this.door.children[0].geometry.attributes.position;
    console.log(positon.array);
    for (var i = 0; i < positon.count; i++) {
      const vector = new Vector3(
        positon.array[3 * i],
        positon.array[3 * i + 1],
        positon.array[3 * i + 2]
      );
      door_vert.push(vector);
    }
    var canvas = this.renderer.domElement;
    console.log(this.door);
    var p1 = this.toScreenXY(door_vert[0], canvas);
    var p2 = this.toScreenXY(door_vert[1], canvas);
    this.baseCtx.clearRect(0, 0, p1.x, this.baseCanvas.height);
    this.baseCtx.clearRect(
      p2.x,
      0,
      this.baseCanvas.width - p2.x,
      this.baseCanvas.height
    );
    this.hiddenCanvas.width = p2.x - p1.x;
    this.hiddenCanvas.height = this.baseCanvas.height;
    this.hiddenCtx.clearRect(
      0,
      0,
      this.hiddenCanvas.width,
      this.hiddenCanvas.height
    );
    this.hiddenCtx.drawImage(
      this.baseCanvas,
      p1.x,
      0,
      this.hiddenCanvas.width,
      this.hiddenCanvas.height,
      0,
      0,
      this.hiddenCanvas.width,
      this.hiddenCanvas.height
    );
    //Get Shadow and add a event listener to img obj about that
    this.getShadowFile();
  }
  getShadowFile() {
    const ANGLE_DIV = 180 / 5;
    const lightSources = this.userScenario.lightSources;
    const currFrame = this.userScenario.doorCoordinates;
    const SHADOW_SUFFIXS = [
      "-right_2.png",
      "-right_1.png",
      "-cen.png",
      "-left_1.png",
      "-left_2.png",
    ];
    var locations = [];
    var centroid = [0, 0];
    const doorCenter = [
      (currFrame[0][0] + currFrame[1][0]) / 2,
      (currFrame[1][1] + currFrame[2][1]) / 2,
    ];
    var coodSum = [0, 0];
    for (var i = 0; i < lightSources.length; i++) {
      const source = lightSources[i];
      locations.push(source.location);
      coodSum[0] += source.location[0];
      coodSum[1] += source.location[1];
    }
    centroid[0] = coodSum[0] / lightSources.length - doorCenter[0];
    centroid[1] = coodSum[1] / lightSources.length - doorCenter[1];
    var angle =
      Math.atan2(Math.abs(centroid[1]), centroid[0]) * (180 / Math.PI);
    var index = Math.ceil(angle / ANGLE_DIV) - 1;
    if (SHADOW_SUFFIXS[index] === undefined) index = 2;
    if (this.doorParameters.flipped && index < 2) index += 3;
    else if (this.doorParameters.flipped && index > 2) index -= 3;
    this.lightimg.src =
      "" + this.doorParameters.shadowKeyword + SHADOW_SUFFIXS[index];
  }
  LImgOnError() {
    var lighting_data_url = this.hiddenCanvas.toDataURL("image/png");
    this.GetRenderedDoor(lighting_data_url);
  }
  LImgOnLoad() {
    this.hiddenCtx.globalAlpha = 0.6;
    console.log(this.lightimg);
    this.hiddenCtx.drawImage(
      this.lightimg,
      0,
      0,
      this.hiddenCanvas.width,
      this.hiddenCanvas.height
    );
    this.hiddenCtx.globalAlpha = 1;
    var lighting_data_url = this.hiddenCanvas.toDataURL("image/png");
    this.GetRenderedDoor(lighting_data_url);
  }
  getLen2(c1, c2) {
    return Math.sqrt((c1.x - c2.x) ** 2 + (c1.y - c2.y) ** 2);
  }
  returnGrad(c1, c2) {
    var val = parseFloat(c1.y - c2.y) / (c1.x - c2.x);
    return val;
  }
  GetRenderedDoor(source) {
    var currFrame = this.userScenario.doorCoordinates;
    var c1 = {
      x: currFrame[0][0],
      y: currFrame[0][1],
    };
    var c2 = {
      x: currFrame[1][0],
      y: currFrame[1][1],
    };
    var c3 = {
      x: currFrame[2][0],
      y: currFrame[2][1],
    };
    var c4 = {
      x: currFrame[3][0],
      y: currFrame[3][1],
    };
    var gradients = [];
    gradients[0] = this.returnGrad(c1, c2);
    gradients[1] = this.returnGrad(c2, c3);
    gradients[2] = this.returnGrad(c4, c3);
    gradients[3] = this.returnGrad(c1, c4);

    var lengths = [];
    lengths[0] = this.getLen2(c1, c2);
    lengths[1] = this.getLen2(c2, c3);
    lengths[2] = this.getLen2(c4, c3);
    lengths[3] = this.getLen2(c1, c4);

    var dx = [];
    var dy = [];
    for (var i = 0; i < lengths.length; i++) {
      var pc;
      //reduced pcs to couple of pixels?
      if (i % 2) pc = 0.003;
      //0.0065;
      else pc = 0.012; //0.025;
      var theta = Math.atan(gradients[i]);
      var multiplier = gradients[i] < 0 ? -1 : 1;
      var inc = (multiplier * lengths[i] * pc) / 2;
      dx.push(Math.cos(theta) * inc);
      dy.push(Math.sin(theta) * inc);
    }
    var circleArrangement = [
      [c1, c2],
      [c2, c3],
      [c4, c3],
      [c1, c4],
    ];

    for (var i = 0; i < circleArrangement.length; i++) {
      var cc1, cc2;
      cc1 = circleArrangement[i][0];
      cc2 = circleArrangement[i][1];
      if (!(i % 2)) {
        cc1.x = cc1.x - Math.abs(dx[i]);
        cc1.y = cc1.y - dy[i];
        cc2.x = cc2.x + Math.abs(dx[i]);
        cc2.y = cc2.y + dy[i];
      } else {
        cc1.x = cc1.x - dx[i];
        cc1.y = cc1.y - Math.abs(dy[i]);
      }
    }
    var newFrame = [
      [c1.x, c1.y],
      [c2.x, c2.y],
      [c3.x, c3.y],
      [c4.x, c4.y],
    ];
    console.log("Door data ready", this.doorParameters);
    var data = {
      b_64: source,
      c_w: this.displayCanvas.width,
      c_h: this.displayCanvas.height,
      pts: newFrame,
      name: this.doorParameters.fileUrl,
      flip: this.doorParameters.flipped ? "1" : "0",
      variant: this.doorParameters.type,
    };

    this.output = data;
    this.setReady();
  }
}
