// Where the ISS At? API - free, no key needed
// 25544 is the ISS's satellite number
const issURL = "https://api.wheretheiss.at/v1/satellites/25544";

export default class IssData {
  async getPosition() {
    const response = await fetch(issURL);
    if (!response.ok) {
      throw new Error("The ISS location service did not answer.");
    }
    const data = await response.json();
    return {
      latitude: data.latitude,
      longitude: data.longitude,
      altitude: data.altitude, // km
      velocity: data.velocity, // km/h
      visibility: data.visibility, // "daylight" or "eclipsed"
      timestamp: data.timestamp, // seconds
    };
  }
}
