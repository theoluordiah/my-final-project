import { formatDate } from "./utils.mjs";

function pictureTemplate(picture) {
  const taken = picture.taken ? ` &middot; Taken ${picture.taken}` : "";
  return `<article class="picture">
    <div class="picture__media">
      <img class="picture__image" src="${picture.url}" alt="${picture.title}" />
    </div>
    <div class="picture__info">
      <p class="picture__topic">Today's topic: ${picture.topic}</p>
      <h2 class="picture__title">${picture.title}</h2>
      <p class="picture__meta">${formatDate(picture.date)} &middot; Credit: ${picture.credit}${taken}</p>
      <p class="picture__explanation">${picture.explanation}</p>
    </div>
  </article>`;
}

export default class PictureDisplay {
  constructor(element) {
    this.element = element;
  }

  render(picture) {
    this.element.innerHTML = pictureTemplate(picture);
  }
}
