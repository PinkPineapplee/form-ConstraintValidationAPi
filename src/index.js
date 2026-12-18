// index.js
import {createFormUI} from "./add-ons/formUI.js";

createFormUI();

const div = document.querySelector(".page-layout");
  const img = document.createElement("img");
    img.src ="src/add-ons/StockCake-vectorize_svg-10000934033.svg";
    div.backGroundImage = img;