import { formatDate, escapeHtml } from "./utils.mjs";
import { isFavorite, toggleFavorite } from "./Favorites.mjs";
import { openModal } from "./Modal.mjs";

function heartLabel(saved) {
  return saved ? "&#9829; Saved" : "&#9825; Save to Favorites";
}

function pictureTemplate(picture) {
  const title = escapeHtml(picture.title);
  const taken = picture.taken ? ` &middot; Taken ${picture.taken}` : "";
  const saved = isFavorite(picture.date);
  return `<article class="picture">
    <button class="picture__media" aria-label="View ${title} full screen">
      <img class="picture__image" src="${picture.url}" alt="${title}" />
      <span class="picture__zoom">Click to view full screen</span>
    </button>
    <div class="picture__info">
      <p class="picture__topic">Today's topic: ${escapeHtml(picture.topic)}</p>
      <h2 class="picture__title">${title}</h2>
      <p class="picture__meta">${formatDate(picture.date)} &middot; Credit: ${escapeHtml(picture.credit)}${taken}</p>
      <button class="button heart-button${saved ? " saved" : ""}" aria-pressed="${saved}">${heartLabel(saved)}</button>
      <p class="picture__explanation">${escapeHtml(picture.explanation)}</p>
    </div>
  </article>`;
}

// small card used on the gallery and favorites pages
export function pictureCardTemplate(picture, buttonHtml = "") {
  const title = escapeHtml(picture.title);
  return `<li class="card">
    <a class="card__link" href="/?date=${picture.date}">
      <img class="card__image" src="${picture.url}" alt="${title}" loading="lazy" />
      <div class="card__body">
        <p class="card__date">${formatDate(picture.date)}</p>
        <h3 class="card__title">${title}</h3>
      </div>
    </a>
    ${buttonHtml}
  </li>`;
}

export default class PictureDisplay {
  constructor(element) {
    this.element = element;
  }

  render(picture) {
    this.element.innerHTML = pictureTemplate(picture);

    this.element.querySelector(".picture__media").addEventListener("click", () => openModal(picture));

    const heart = this.element.querySelector(".heart-button");
    heart.addEventListener("click", () => {
      const saved = toggleFavorite(picture);
      heart.innerHTML = heartLabel(saved);
      heart.classList.toggle("saved", saved);
      heart.setAttribute("aria-pressed", saved);
    });
  }
}
