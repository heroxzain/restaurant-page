import restaurant from "./images/restaurant.jpg";

const menu = [
  { tag: "h2", text: "Description" },
  { tag: "p", text: "A cozy place where fresh ingredients meet simple cooking. We serve comforting meals, warm drinks, and desserts made daily by our chefs." },
  { tag: "p", text: "Whether you're here for a quick lunch or a relaxed dinner, This restaurant is a place where good food brings people together." },
  { tag: "h2", text: "Opening Hours" },
  { tag: "p", text: "Mon – Thu : 10:00 – 21:00" },
  { tag: "p", text: "Fri – Sat : 10:00 – 23:00" },
  { tag: "p", text: "Sunday : Closed" },
];

export default function loadHome() {
    const content = document.querySelector("#content");
    const container = document.createElement("div");

    let title = document.createElement("h1");
    title.textContent = "Home";
    content.appendChild(title);

    let image = document.createElement("img");
    image.src = restaurant;
    image.alt = "Image of a Restaurant's Interior";
    content.appendChild(image);

    menu.forEach(item => {
        const el = document.createElement(item.tag);
        el.textContent = item.text;
        container.appendChild(el);
    });

    content.appendChild(container);
}
