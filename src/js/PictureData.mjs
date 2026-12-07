import { getLocalStorage, setLocalStorage, FIRST_DATE } from "./utils.mjs";

// NASA Image and Video Library - free, no API key needed
const baseURL = "https://images-api.nasa.gov/search";
const CACHE_KEY = "picture-cache";

// each day uses one of these topics, so the pictures change every day
const topics = [
  "nebula",
  "galaxy",
  "jupiter",
  "saturn",
  "mars",
  "aurora",
  "international space station",
  "moon",
  "star cluster",
  "comet",
  "earth from space",
  "solar flare",
  "webb telescope",
  "milky way",
  "eclipse",
  "spacewalk",
  "supernova",
  "hubble",
  "rocket launch",
  "black hole",
];

// how many days after FIRST_DATE this date is
function dayNumber(date) {
  const ms = new Date(`${date}T12:00:00`) - new Date(`${FIRST_DATE}T12:00:00`);
  return Math.round(ms / 86400000);
}

// the description sometimes has HTML in it, so keep only the text
function cleanText(html = "") {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent.trim();
}

// pick the biggest image link that is not too huge
function pickImage(links = []) {
  let images = links.filter((link) => link.render === "image" || /\.(jpe?g|png)$/i.test(link.href));
  // skip the tiny thumbnail if there is something bigger
  const notThumbs = images.filter((link) => !link.href.includes("~thumb"));
  if (notThumbs.length > 0) images = notThumbs;
  const sized = images.filter((link) => link.width && link.width <= 1600).sort((a, b) => b.width - a.width);
  return (sized[0] || images[0])?.href;
}

// turn one NASA result into the simple object our page uses
function toPicture(item, date, topic) {
  const info = item.data[0];
  const credit = info.photographer || info.secondary_creator || info.center || "NASA";
  return {
    date,
    topic,
    id: info.nasa_id,
    title: info.title,
    explanation: cleanText(info.description),
    url: pickImage(item.links),
    // the full size picture, used in the full screen view
    hdUrl: item.links.find((link) => link.rel === "canonical")?.href || pickImage(item.links),
    taken: info.date_created ? info.date_created.slice(0, 10) : "",
    credit,
  };
}

export default class PictureData {
  // get the space picture for one date ("YYYY-MM-DD")
  async getByDate(date) {
    // use the saved copy if we already loaded this day
    const cache = getLocalStorage(CACHE_KEY) || {};
    if (cache[date]) {
      return cache[date];
    }

    const day = dayNumber(date);
    const topic = topics[day % topics.length];

    const response = await fetch(`${baseURL}?q=${encodeURIComponent(topic)}&media_type=image`);
    if (!response.ok) {
      throw new Error("NASA's image service did not answer.");
    }
    const data = await response.json();
    const items = data.collection.items.filter((item) => item.links && item.data);

    if (items.length === 0) {
      throw new Error("No pictures were found for this day.");
    }

    // same date = same picture every time
    const index = Math.floor(day / topics.length) % items.length;
    const picture = toPicture(items[index], date, topic);

    // read the cache again, because other pictures may have been saved while we waited
    const latestCache = getLocalStorage(CACHE_KEY) || {};
    latestCache[date] = picture;
    setLocalStorage(CACHE_KEY, latestCache);
    return picture;
  }
}
