import { loadHeaderFooter, getParam, todayString, showLoading, showError } from "./utils.mjs";
import PictureData from "./PictureData.mjs";
import PictureDisplay from "./PictureDisplay.mjs";
import DatePicker from "./DatePicker.mjs";

loadHeaderFooter();

const pictureElement = document.querySelector("#picture");
const dataSource = new PictureData();
const display = new PictureDisplay(pictureElement);

async function showPicture(date) {
  showLoading(pictureElement);
  try {
    const picture = await dataSource.getByDate(date);
    display.render(picture);
  } catch (error) {
    showError(pictureElement, `Sorry, we couldn't load the picture for this day. ${error.message}`);
  }
}

const datePicker = new DatePicker(showPicture);
datePicker.init(getParam("date") || todayString());
