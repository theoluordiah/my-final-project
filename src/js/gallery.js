import { loadHeaderFooter, todayString, addDays, showLoading, showError } from "./utils.mjs";
import PictureData from "./PictureData.mjs";
import { pictureCardTemplate } from "./PictureDisplay.mjs";

loadHeaderFooter();

const DAYS = 12;
const galleryElement = document.querySelector("#gallery");
const dataSource = new PictureData();

async function showGallery() {
  showLoading(galleryElement);

  // the last 12 days, newest first
  const dates = [];
  for (let i = 0; i < DAYS; i++) {
    dates.push(addDays(todayString(), -i));
  }

  // load them all at the same time, and keep the ones that worked
  const results = await Promise.allSettled(dates.map((date) => dataSource.getByDate(date)));
  const pictures = results.filter((result) => result.status === "fulfilled").map((result) => result.value);

  if (pictures.length === 0) {
    showError(galleryElement, "Sorry, we couldn't load the gallery right now. Please try again later.");
    return;
  }

  galleryElement.innerHTML = `<ul class="card-grid">${pictures.map((picture) => pictureCardTemplate(picture)).join("")}</ul>`;
}

showGallery();
