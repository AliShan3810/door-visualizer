/**
 * Class representing a Door
 */
export default class DoorParameters {
  /**
   * Create a Door and record its paraemeters
   * @param {string} fileUrl url to the original image file of the door
   * @param {string} type type of the door: "single" or "double"
   * @param {bool} flipped whether the door is to be shown flipped or not: true or false
   * @param {string} shadowKeyword half path to the shadow file (-cen.png omitted from the path of the center shadow file used)
   */
  constructor(fileUrl, type, flipped, shadowKeyword) {
    if (
      fileUrl !== undefined &&
      type !== undefined &&
      flipped !== undefined &&
      shadowKeyword !== undefined
    ) {
      this.valid = true;
      this.fileUrl = fileUrl;
      this.type = type;
      this.flipped = flipped;
      this.shadowKeyword = shadowKeyword;
    } else {
      this.valid = false;
      this.fileUrl = null;
      this.type = "single";
      this.flipped = false;
      this.shadowKeyword = null;
    }
  }
  /**
   * Update a Door and record its paraemeters
   * @param {string} fileUrl url to the original image file of the door
   * @param {string} type type of the door: "single" or "double"
   * @param {bool} flipped whether the door is to be shown flipped or not: true or false
   * @param {string} shadowKeyword half path to the shadow file (-cen.png omitted from the path of the center shadow file used)
   */
  update(fileUrl, type, flipped, shadowKeyword) {
    if (
      fileUrl !== undefined &&
      type !== undefined &&
      flipped !== undefined &&
      shadowKeyword !== undefined
    ) {
      this.valid = true;
      this.fileUrl = fileUrl;
      this.type = type;
      this.flipped = flipped;
      this.shadowKeyword = shadowKeyword;
    } else {
      this.valid = false;
      this.fileUrl = null;
      this.type = "single";
      this.flipped = false;
      this.shadowKeyword = null;
    }
  }
}
