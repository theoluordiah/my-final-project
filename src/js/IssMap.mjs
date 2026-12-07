// the Leaflet map with the ISS marker and the path it has flown
// Leaflet is loaded in iss/index.html, so "L" is a global variable
/* global L */

const issIcon = L.divIcon({
  className: "iss-marker",
  html: `<img src="/images/iss.svg" alt="" width="44" height="44" />`,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
});

export default class IssMap {
  constructor(elementId) {
    this.map = L.map(elementId, { worldCopyJump: true }).setView([0, 0], 2);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 8,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.map);

    this.marker = null;
    this.paths = [];
    this.lastLongitude = null;
    this.follow = true;
  }

  update(position) {
    const point = [position.latitude, position.longitude];

    if (!this.marker) {
      this.marker = L.marker(point, { icon: issIcon, title: "International Space Station" }).addTo(this.map);
      this.map.setView(point, 3);
    } else {
      this.marker.setLatLng(point);
    }

    this.addToPath(point, position.longitude);

    if (this.follow) {
      this.map.panTo(point, { animate: true });
    }
  }

  // draws the path. when the ISS crosses from 180 to -180 longitude
  // we start a new line, or it would draw a line across the whole map
  addToPath(point, longitude) {
    const jumped = this.lastLongitude !== null && Math.abs(longitude - this.lastLongitude) > 180;
    if (this.paths.length === 0 || jumped) {
      this.paths.push(L.polyline([], { color: "#ff8c42", weight: 3, dashArray: "6 6" }).addTo(this.map));
    }
    this.paths[this.paths.length - 1].addLatLng(point);
    this.lastLongitude = longitude;
  }

  setFollow(follow) {
    this.follow = follow;
    if (follow && this.marker) {
      this.map.panTo(this.marker.getLatLng());
    }
  }
}
