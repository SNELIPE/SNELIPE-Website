// SNELIPE website script
const WA_NUMBER = "8801575833801";
const B2B_MIN = 15;

// To add a product: copy one block, change the details, and add 2 photos named
// p-ID-1.jpg (product) and p-ID-2.jpg (box). Set stock:false to show "Out of stock".
const PRODUCTS = [
  { id: "niacinamide", name: "Niacinamide 10% + Zinc 1%", type: "Vitamins", size: "30 ml", price: 1250, stock: true,
    desc: "Helps improve the appearance of uneven skin tone, visible pores and excess oil." },
  { id: "salicylic", name: "Salicylic Acid 2% Solution", type: "Direct Acids", size: "30 ml", price: 1899, stock: true,
    desc: "An exfoliating serum that helps target blemishes and improve the appearance of congested skin." },
  { id: "ha", name: "Hyaluronic Acid 2% + B5", type: "Hydrators & Oils", size: "30 ml", price: 1699, stock: true,
    desc: "A hydrating serum that helps maintain skin moisture and gives skin a plumper, smoother appearance." },
  { id: "glucoside", name: "Glucoside Foaming Cleanser", type: "Cleansers", size: "150 ml", price: 2350, stock: true,
    desc: "A gentle gel cleanser that removes dirt and impurities while maintaining skin hydration." },
  { id: "caffeine", name: "Caffeine Solution 5% + EGCG", type: "More Molecules", size: "30 ml", price: 2150, stock: true,
    desc: "An eye serum that helps reduce the appearance of puffiness and dark circles." },
  { id: "squalane", name: "Squalane Cleanser", type: "Cleansers", size: "50 ml", price: 1899, stock: true,
    desc: "A gentle cleansing balm that removes makeup and impurities while leaving skin soft." },
  { id: "glycolic", name: "Glycolic Acid 7% Exfoliating Toner", type: "Direct Acids", size: "100 ml", price: 2150, stock: true,
    desc: "An exfoliating toner that helps improve skin texture and enhance the appearance of radiance." },
  { id: "azelaic", name: "Azelaic Acid Suspension 10%", type: "Direct Acids", size: "30 ml", price: 2350, stock: true,
    desc: "A lightweight brightening formula that helps improve the appearance of uneven skin tone and blemishes." },
  { id: "nmf", name: "Natural Moisturizing Factors + HA", type: "Hydrators & Oils", size: "30 ml", price: 1699, stock: true,
    desc: "A moisturizing cream that hydrates skin and supports its natural moisture barrier." }
];

const waLink = (t) => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(t);
const money = (n) => "\u09F3" + n.toLocaleString("en-US");
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(a.getAttribute("data-wa").replace("{min}", B2B_MIN));
});
document.querySelectorAll(".js-min").forEach((s) => (s.textContent = B2B_MIN));

const grid = document.getElementById("product-grid");
if (grid) {
  const filters = document.getElementById("filters");
  let active = "All";

  const card = (p) => {
    const c = el("article", "card");
    const img = el("div", "img");
    const main = new Image();
    main.src = "p-" + p.id + "-1.jpg";
    main.alt = "The Ordinary " + p.name;
    main.loading = "lazy";
    img.appendChild(main);
    if (!p.stock) img.appendChild(el("span", "badge out", "Out of stock"));

    const thumbs = el("div", "thumbs");
    [1, 2].forEach((n) => {
      const b = el("button", n === 1 ? "on" : "");
      b.type = "button";
      b.setAttribute("aria-label", n === 1 ? "Product photo" : "Box photo");
      const t = new Image();
      t.src = "p-" + p.id + "-" + n + ".jpg";
      t.alt = "";
      b.appendChild(t);
      b.onclick = () => {
        main.src = "p-" + p.id + "-" + n + ".jpg";
        thumbs.querySelectorAll("button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
      };
      thumbs.appendChild(b);
    });

    const body = el("div", "body");
    body.append(
      el("small", "", "The Ordinary \u00B7 " + p.type),
      el("h3", "", p.name),
      el("p", "meta", p.size),
      el("p", "", p.desc),
      el("div", "price", money(p.price))
    );
    const btn = el("a", "btn btn-dark", p.stock ? "Order on WhatsApp" : "Ask about restock");
    btn.target = "_blank";
    btn.rel = "noopener";
    btn.href = waLink(
      "Hi SNELIPE, I want to order: The Ordinary " + p.name + " (" + p.size + ") - " + money(p.price) + ". Quantity: 1"
    );
    body.appendChild(btn);
    c.append(img, thumbs, body);
    return c;
  };

  const render = () => {
    grid.textContent = "";
    PRODUCTS.filter((p) => active === "All" || p.type === active).forEach((p) => grid.appendChild(card(p)));
  };

  if (PRODUCTS.length) {
    document.getElementById("empty").hidden = true;
    ["All"].concat([...new Set(PRODUCTS.map((p) => p.type))]).forEach((t) => {
      const b = el("button", "pill" + (t === "All" ? " on" : ""), t);
      b.type = "button";
      b.onclick = () => {
        active = t;
        filters.querySelectorAll(".pill").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        render();
      };
      filters.appendChild(b);
    });
    render();
  }
}

const list = document.getElementById("b2b-list");
if (list) {
  PRODUCTS.forEach((p) => {
    const li = el("li");
    li.append(el("b", "", p.name), el("span", "", p.size + " \u00B7 min " + B2B_MIN + " pcs"));
    list.appendChild(li);
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
