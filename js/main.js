import { startTimer } from "./timer.js";
import { getSaleEndDate } from "./api";

getSaleEndDate().then((date) => {
  startTimer(date, "sale-timer");
});
