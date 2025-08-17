import { startTimer } from "./timer.js";
import { getSaleDate } from "./api.js";
import { debounce, wait } from "./utils.js";

async function init() {
  console.log("Загрузка");

  const saleEnd = await getSaleDate();
  startTimer(saleEnd, "sale-timer");


  window.addEventListener("resize", debounce(() => {
    console.log("Розмір вікна:", window.innerWidth);
  }, 500));


  await wait(1000);
  console.log("1 секунда пройшла:", new Date());
}

init();

