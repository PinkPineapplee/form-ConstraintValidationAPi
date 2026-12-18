// index.js
import {createFormUI} from "./add-ons/formUI.js";
import './styles.css';

createFormUI();

const div = document.querySelector(".page-layout");
  const formDiv = document.createElement("div");
  formDiv.className= "formDiv";
  formDiv.append(createFormUI())
   div.append(formDiv);