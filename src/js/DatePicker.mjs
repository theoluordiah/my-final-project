import { addDays, todayString, FIRST_DATE } from "./utils.mjs";

// the date input plus the Previous and Next buttons
export default class DatePicker {
  constructor(onDateChange) {
    this.onDateChange = onDateChange;
    this.input = document.querySelector("#dateInput");
    this.prevButton = document.querySelector("#prevButton");
    this.nextButton = document.querySelector("#nextButton");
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
