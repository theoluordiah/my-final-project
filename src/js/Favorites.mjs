import { getLocalStorage, setLocalStorage } from "./utils.mjs";

const FAVORITES_KEY = "favorites";

export function getFavorites() {
  return getLocalStorage(FAVORITES_KEY) || [];
}

export function isFavorite(date) {
  return getFavorites().some((picture) => picture.date === date);
}

export function addFavorite(picture) {
  const favorites = getFavorites();
  if (!isFavorite(picture.date)) {
    favorites.unshift(picture);
    setLocalStorage(FAVORITES_KEY, favorites);
  }
}

export function removeFavorite(date) {
  const favorites = getFavorites().filter((picture) => picture.date !== date);
  setLocalStorage(FAVORITES_KEY, favorites);
}

// adds it if it is not saved, removes it if it is. returns true if it is saved now
export function toggleFavorite(picture) {
  if (isFavorite(picture.date)) {
    removeFavorite(picture.date);
    return false;
  }
  addFavorite(picture);
  return true;
}
