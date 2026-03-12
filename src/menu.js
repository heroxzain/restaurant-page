const menu = [
  { tag: "h1", text: "Menu" },

  { tag: "h2", text: "Main Dishes" },
  { tag: "h3", text: "Grilled Chicken Bowl" },
  { tag: "h3", text: "Classic Beef Burger" },
  { tag: "h3", text: "Vegetable Pasta" },
  { tag: "h3", text: "Spicy Ramen" },

  { tag: "h2", text: "Drinks" },
  { tag: "h3", text: "Fresh Lemonade" },
  { tag: "h3", text: "Iced Coffee" },
  { tag: "h3", text: "Green Tea" },
  { tag: "h3", text: "Milkshake" },

  { tag: "h2", text: "Desserts" },
  { tag: "h3", text: "Chocolate Cake" },
  { tag: "h3", text: "Cheesecake" },
  { tag: "h3", text: "Ice Cream" }
];

export default function loadMenu() {
    const content = document.querySelector("#content");
    const container = document.createElement("div");

    menu.forEach(item => {
        const el = document.createElement(item.tag);
        el.textContent = item.text;
        container.appendChild(el);
    });

    content.appendChild(container);
}