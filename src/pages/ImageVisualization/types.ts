export interface LightSourceType {
  location: Float32Array;
  intensity: number;
}

export interface LightingType {
  boost: number;
  damp: number;
  ambient: number; 
}

export interface UserScenerioType {
  url: any;
  doorCoordinates: any;
}