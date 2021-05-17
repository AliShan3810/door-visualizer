/** Class representing a user scenario */
export default class UserScenario {
  /**
   * Create a user scenario (unique to each uploaded background image)
   * @param {Image} bgImage Image uploaded by the user
   * @param {2dArray} doorCoordinates Door coordinates (Frame coordinates) finalized by the user
   * @param {Array<LightSources>} lightSources An array of Light Sources returned from the backend
   * @param {LightingParameters} lightingParameters Light Parameters as finalized by the backend
   */
  constructor(bgImage, doorCoordinates, lightSources, lightingParameters) {
    this.backgroundImage = bgImage;
    this.doorCoordinates = doorCoordinates;
    this.lightSources = lightSources;
    this.lightingParameters = lightingParameters;
  }
}
