/**
 * Class representing a light source
 */
export default class LightSource {
  location: number[];
  intensity: number;
  /**
   * Create a light source
   * @param {Float32Array} location an array of floats which contains the location of the light source as detected by our algorithm   
   * @param {Float} intensity 0-1 value of intensity of the light source
   */
  constructor(location, intensity) {
    if (location !== undefined) this.location = location;
    else this.location = [0, 0];
    if (intensity !== undefined) this.intensity = intensity;
    else this.intensity = 0;
  }
}
