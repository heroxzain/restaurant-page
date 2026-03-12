const menu = [
  { tag: "h1", text: "About" },
  { tag: "p", text: "Our Restaurant started as a small neighborhood café with a simple goal: serve fresh food that feels homemade." },
  { tag: "p", text: "Our kitchen focuses on seasonal ingredients and simple recipes that highlight natural flavors." },
  { tag: "p", text: "Every dish is prepared fresh, and we believe good meals are meant to be shared." },
  { tag: "h2", text: "Address" },
  { tag: "p", text: "River Street 24" },
  { tag: "p", text: "Downtown" },
  { tag: "h2", text: "Phone" },
  { tag: "p", text: "+123 456 789" },
];

export default function loadAbout() {
    const content = document.querySelector("#content");
    const container = document.createElement("div");

    menu.forEach(item => {
        const el = document.createElement(item.tag);
        el.textContent = item.text;
        container.appendChild(el);
    });

    content.appendChild(container);
}
