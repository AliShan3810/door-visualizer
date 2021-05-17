/**
 * Class representing the lighting parameters to be used by engine to apply lighting
 */
 export default class LightingParameters {
  /**
   * Create lighting parameters (are unique to each scenario)
   * @param {float} boost Weightage of intensity of light sources 
   * @param {float} damp Weightage of area of light sources (currently deactivated)
   * @param {float} ambient Weightage of ambient light in rendering
   */
  constructor(boost, damp, ambient) {
    if ((boost !== undefined) & (damp !== undefined) & (ambient !== undefined)) {
      this.valid = true;
      this.boost = boost;
      this.damp = damp;
      this.ambient = ambient;
    } else {
      this.valid = false;
      this.boost = 0.0;
      this.damp = 0.0;
      this.ambient = 0.0;
    }
  }
}
