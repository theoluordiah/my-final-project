import { loadHeaderFooter } from "./utils.mjs";
import IssData from "./IssData.mjs";
import IssMap from "./IssMap.mjs";

loadHeaderFooter();

const UPDATE_EVERY = 5000; // 5 seconds

const dataSource = new IssData();
const issMap = new IssMap("map");
const statusElement = document.querySelector("#issStatus");
let timer = null;

function number(value, decimals = 2) {
  return value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function updatePanel(position) {
  document.querySelector("#issLat").textContent = `${number(position.latitude)}°`;
  document.querySelector("#issLon").textContent = `${number(position.longitude)}°`;
  document.querySelector("#issAlt").textContent = `${number(position.altitude, 0)} km`;
  document.querySelector("#issSpeed").textContent = `${number(position.velocity, 0)} km/h`;
  document.querySelector("#issDay").textContent =
    position.visibility === "daylight" ? "☀ In sunlight" : "☾ In Earth's shadow";

  const time = new Date(position.timestamp * 1000).toLocaleTimeString();
  statusElement.textContent = `Last updated ${time}`;
  statusElement.classList.remove("error-text");
}

async function updateIss() {
  try {
    const position = await dataSource.getPosition();
    issMap.update(position);
    updatePanel(position);
  } catch {
    statusElement.textContent = "Can't reach the ISS location service right now. Trying again...";
    statusElement.classList.add("error-text");
  }
}

function start() {
  if (timer) return;
  updateIss();
  timer = setInterval(updateIss, UPDATE_EVERY);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

// stop asking for the location when the tab is hidden, start again when it comes back
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
  else start();
});

document.querySelector("#followCheckbox").addEventListener("change", (event) => {
  issMap.setFollow(event.target.checked);
});

start();
