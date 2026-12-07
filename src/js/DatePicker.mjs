import { addDays, todayString, FIRST_DATE } from "./utils.mjs";

// a random day between the first date and today
function randomDate() {
  const first = new Date(`${FIRST_DATE}T12:00:00`);
  const totalDays = Math.round((new Date() - first) / 86400000);
  return addDays(FIRST_DATE, Math.floor(Math.random() * (totalDays + 1)));
}

// the date input plus the Previous, Next and Surprise me buttons
export default class DatePicker {
  constructor(onDateChange) {
    this.onDateChange = onDateChange;
    this.input = document.querySelector("#dateInput");
    this.prevButton = document.querySelector("#prevButton");
    this.nextButton = document.querySelector("#nextButton");
    this.randomButton = document.querySelector("#randomButton");
    this.date = todayString();
  }

  init(startDate) {
    this.input.min = FIRST_DATE;
    this.input.max = todayString();

    this.input.addEventListener("change", () => {
      if (this.input.value) this.setDate(this.input.value);
    });
    this.prevButton.addEventListener("click", () => this.setDate(addDays(this.date, -1)));
    this.nextButton.addEventListener("click", () => this.setDate(addDays(this.date, 1)));
    this.randomButton.addEventListener("click", () => this.setDate(randomDate()));

    this.setDate(startDate);
  }

  setDate(date) {
    // keep the date between the first APOD and today
    if (date < FIRST_DATE) date = FIRST_DATE;
    if (date > todayString()) date = todayString();

    this.date = date;
    this.input.value = date;
    this.prevButton.disabled = date === FIRST_DATE;
    this.nextButton.disabled = date === todayString();

    // put the date in the url so the page can be shared or refreshed
    const url = new URL(window.location);
    url.searchParams.set("date", date);
    history.replaceState(null, "", url);

    this.onDateChange(date);
  }
}
