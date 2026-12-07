import { loadHeaderFooter, escapeHtml } from "./utils.mjs";
import { getFavorites, removeFavorite } from "./Favorites.mjs";
import { pictureCardTemplate } from "./PictureDisplay.mjs";

loadHeaderFooter();

const favoritesElement = document.querySelector("#favorites");

function removeButton(picture) {
  return `<button class="card__remove" data-date="${picture.date}" aria-label="Remove ${escapeHtml(picture.title)} from favorites">Remove</button>`;
}

function showFavorites() {
  const favorites = getFavorites();

  if (favorites.length === 0) {
    favoritesElement.innerHTML = `<div class="empty-message">
      <p>You haven't saved any pictures yet.</p>
      <p>Click <strong>&#9825; Save to Favorites</strong> on a picture to keep it here.</p>
      <a class="button" href="/">Find a picture</a>
    </div>`;
    return;
  }

  favoritesElement.innerHTML = `<p class="count">${favorites.length} saved picture${favorites.length === 1 ? "" : "s"}</p>
    <ul class="card-grid">${favorites.map((picture) => pictureCardTemplate(picture, removeButton(picture))).join("")}</ul>`;
}

// one listener for all the Remove buttons
favoritesElement.addEventListener("click", (event) => {
  const button = event.target.closest(".card__remove");
  if (!button) return;
  removeFavorite(button.dataset.date);
  showFavorites();
});

showFavorites();
