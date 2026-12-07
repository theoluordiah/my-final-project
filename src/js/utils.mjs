// ---------- header and footer ----------

async function loadTemplate(path) {
  const response = await fetch(path);
  return await response.text();
}

export async function loadHeaderFooter() {
  const header = document.querySelector("#main-header");
  const footer = document.querySelector("#main-footer");

  header.innerHTML = await loadTemplate("/partials/header.html");
  footer.innerHTML = await loadTemplate("/partials/footer.html");

  document.querySelector("#year").textContent = new Date().getFullYear();
  setupMenu();
  highlightCurrentPage();
}

// hamburger menu for small screens
function setupMenu() {
  const button = document.querySelector("#menuButton");
  const nav = document.querySelector("#mainNav");
  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
  });
}

// underline the link for the page we are on
function highlightCurrentPage() {
  const links = document.querySelectorAll("#mainNav a");
  links.forEach((link) => {
    if (link.getAttribute("href") === window.location.pathname) {
      link.classList.add("active");
    }
  });
}

// ---------- local storage ----------

export function getLocalStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function setLocalStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // storage is full or blocked, the app still works without it
  }
}

// ---------- url ----------

export function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// ---------- dates ----------
// dates are kept as "YYYY-MM-DD" strings because that is what the NASA API uses

export const FIRST_DATE = "1995-06-16";

export function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayString() {
  return toDateString(new Date());
}

export function addDays(dateString, days) {
  // noon so daylight saving time never moves us to the wrong day
  const date = new Date(`${dateString}T12:00:00`);
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

export function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ---------- text ----------

// makes text safe to put inside HTML (a title with " or < won't break the page)
export function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// ---------- messages ----------

export function showLoading(element) {
  element.innerHTML = `<div class="loading"><div class="spinner"></div><p>Loading...</p></div>`;
}

export function showError(element, message) {
  element.innerHTML = `<div class="error-message"><p>${message}</p></div>`;
}
