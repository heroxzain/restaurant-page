import "./styles.css";
import loadHome from "./home";
import loadMenu from "./menu";
import loadAbout from "./about";

loadHome();

document.querySelector(".home").addEventListener("click", () => {
  clear();
  loadHome();
});

document.querySelector(".menu").addEventListener("click", () => {
  clear();
  loadMenu();
});

document.querySelector(".about").addEventListener("click", () => {
  clear();
  loadAbout();
});

function clear() {
  document.getElementById("content").innerHTML = "";
}
