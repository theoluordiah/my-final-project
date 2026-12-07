// full screen view of a picture
let modal;
let lastFocused;

function createModal() {
  modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Full screen picture");
  modal.innerHTML = `
    <button class="modal__close" aria-label="Close full screen">&times;</button>
    <img class="modal__image" src="" alt="" />
    <p class="modal__caption"></p>`;
  document.body.appendChild(modal);

  modal.querySelector(".modal__close").addEventListener("click", closeModal);
  // clicking the dark area around the picture closes it too
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

export function openModal(picture) {
  if (!modal) createModal();
  lastFocused = document.activeElement;

  const image = modal.querySelector(".modal__image");
  // show the normal size first, then swap in the big one when it has loaded
  image.src = picture.url;
  image.alt = picture.title;
  const big = new Image();
  big.onload = () => {
    if (image.alt === picture.title) image.src = big.src;
  };
  big.src = picture.hdUrl || picture.url;

  modal.querySelector(".modal__caption").textContent = picture.title;
  modal.classList.add("open");
  document.body.classList.add("no-scroll");
  modal.querySelector(".modal__close").focus();
}

export function closeModal() {
  modal.classList.remove("open");
  document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}
