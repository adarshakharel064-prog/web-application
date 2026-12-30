const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2);

/* name|pokemon|category|tags|price|was|rating|reviews|rarity|stock|new|sold|emoji|hue|set|condition */
const P =
  `Pikachu, Base Set 58|Pikachu|Trading Cards||12|0|4.9|214|Common|3|0|310|⚡|48|Base Set|Near Mint
Charizard Holo, Base Set 4|Charizard|Trading Cards|legendary|349|399|4.9|388|Rare|2|0|420|🔥|15|Base Set|Lightly Played
Mewtwo Holo, Base Set 10|Mewtwo|Trading Cards|legendary|42|55|4.8|97|Rare|8|0|160|🔮|275|Base Set|Near Mint
Gengar Holo, Fossil 5|Gengar|Trading Cards||68|0|4.7|64|Rare|4|1|140|👻|260|Fossil|Near Mint
Eevee, Jungle 51|Eevee|Trading Cards||2.5|0|4.5|40|Common|60|0|500|🦊|28|Jungle|Moderately Played
Snorlax, Jungle 27|Snorlax|Trading Cards||9|12|4.4|33|Rare|0|0|90|😴|190|Jungle|Heavily Played
Booster Pack|Mixed|Booster Packs|sealed|5.5|0|4.6|520|Common|100|1|900|🎴|220|Sample Set A|Sealed
Booster Box, 36 Packs|Mixed|Booster Packs|sealed|139|165|4.8|182|Rare|6|0|240|📦|205|Sample Set B|Sealed
Elite Trainer Box|Mixed|Booster Packs|Elite Trainer sealed|49|60|4.8|301|Rare|9|1|350|🎁|285|Sample Set A|Sealed
Pikachu Figure|Pikachu|Figures|merch collectible|24|0|4.7|118|Rare|15|0|200|🏆|45|—|New
Bulbasaur Plush|Bulbasaur|Plush Toys|merch|22|30|4.9|260|Common|20|0|280|🌱|130|—|New
Squirtle Plush|Squirtle|Plush Toys|merch|21|0|4.8|174|Common|0|0|230|🐢|200|—|New
Trainer Hoodie|Pikachu|Clothing|merch|54|68|4.6|75|Uncommon|11|1|110|🧥|240|—|New
Ball-Motif Cap|Mixed|Clothing|merch|16|0|4.3|58|Common|25|0|95|🧢|355|—|New
Card Binder, 360 Slots|Mixed|Accessories|merch collectible|29|36|4.8|410|Uncommon|30|0|600|📒|225|—|New
Card Sleeves, 100|Mixed|Accessories|merch|8|0|4.7|690|Common|80|1|750|🛡️|170|—|New
Gengar Plush|Gengar|Plush Toys|merch|26|0|4.8|91|Common|14|1|120|👻|270|—|New
Jigglypuff Plush|Jigglypuff|Plush Toys|merch|19|25|4.7|132|Common|18|0|210|🎀|330|—|New
Charizard Figure|Charizard|Figures|merch collectible|38|0|4.8|86|Rare|7|1|130|🐉|20|—|New
Eevee Figure|Eevee|Figures|merch collectible|18|22|4.6|64|Common|21|0|100|🦊|30|—|New
Graphic Tee|Mixed|Clothing|merch|22|0|4.4|49|Common|40|1|85|👕|210|—|New
Trainer Backpack|Mixed|Clothing|merch|45|58|4.7|77|Uncommon|9|0|115|🎒|0|—|New
Play Mat|Mixed|Accessories|merch|24|0|4.8|143|Common|16|0|220|🟩|150|—|New
Deck Box|Mixed|Accessories|merch|7|0|4.5|201|Common|50|0|330|🗃️|250|—|New`
    .split("\n")
    .map((l, i) => {
      const [
        name,
        pokemon,
        cat,
        tags,
        price,
        was,
        rating,
        reviews,
        rarity,
        stock,
        isNew,
        sold,
        emoji,
        hue,
        set,
        cond,
      ] = l.split("|");
      return {
        id: i + 1,
        name,
        pokemon,
        cat,
        tags,
        price: +price,
        was: +was,
        rating: +rating,
        reviews: +reviews,
        rarity,
        stock: +stock,
        isNew: +isNew,
        sold: +sold,
        emoji,
        hue,
        set,
        cond,
      };
    });
/* Images: TCGdex scans for singles, your own photos in images/ for merchandise */
const scans = [
  "base/base1/58",
  "base/base1/4",
  "base/base1/10",
  "base/base3/5",
  "base/base2/51",
  "base/base2/27",
];
P.forEach(
  (p, i) =>
    (p.img = scans[i]
      ? `https://assets.tcgdex.net/en/${scans[i]}/high.webp`
      : p.cat !== "Trading Cards"
        ? ""
        : ""),
);
/* Not listed until they have real photos. Filtering after parsing keeps saved cart IDs correct. */
["Booster Pack", "Elite Trainer Box", "Deck Box"].forEach((n) =>
  P.splice(
    P.findIndex((p) => p.name === n),
    1,
  ),
);
const byId = (id) => P.find((p) => p.id === +id);

/* Storage that survives missing or corrupt data */
function load(store, key, fallback) {
  try {
    const v = JSON.parse(
      window[store].getItem("pokevault_" + key) ?? window[store].getItem(key),
    );
    return v &&
      typeof v === typeof fallback &&
      Array.isArray(v) === Array.isArray(fallback)
      ? v
      : fallback;
  } catch {
    return fallback;
  }
}
function save(store, key, v) {
  try {
    window[store].setItem("pokevault_" + key, JSON.stringify(v));
  } catch {}
}

const clean = (t) => String(t ?? "").replace(/[<>&"'`]/g, "");
const okImg = (u) => /^https:\/\/assets\.tcgdex\.net\/[\w./-]+$/.test(u);
const extra = load("localStorage", "extra", []).filter(
  (c) => c && okImg(c.img),
);
function listCard(c) {
  const p = {
    id: 1000 + P.filter((x) => x.id >= 1000).length,
    name: clean(c.name),
    pokemon: clean(c.name),
    cat: "Trading Cards",
    tags: "",
    price: 8,
    was: 0,
    rating: 0,
    reviews: 0,
    rarity: clean(c.rarity),
    stock: 5,
    isNew: 1,
    sold: 0,
    emoji: "🎴",
    hue: 220,
    set: clean(c.set),
    cond: "Near Mint",
    img: c.img,
    ref: clean(c.ref),
  };
  P.push(p);
  return p;
}
extra.forEach(listCard);
const clamp = (n, p) => Math.min(p.stock, Math.max(1, Math.floor(+n) || 1));
const cart = Object.fromEntries(
  Object.entries(load("localStorage", "cart", {}))
    .filter(([id]) => byId(id)?.stock)
    .map(([id, n]) => [id, clamp(n, byId(id))]),
);
let wish = load("localStorage", "wish", []).filter(byId);
let recent = load("sessionStorage", "recent", []).filter(byId);

function toast(text) {
  const t = Object.assign(document.createElement("div"), {
    className: "toast",
    textContent: text,
  });
  ($("dialog[open]") || $("#toasts")).append(t);
  setTimeout(() => t.remove(), 2500);
}

/* Product cards */
const thumb = (p) =>
  p.img
    ? `<img class="thumb" src="${p.img}" alt="" onerror="this.replaceWith('${p.emoji}')">`
    : p.emoji;
const off = (p) => (p.was ? Math.round((1 - p.price / p.was) * 100) : 0);
const badge = (p) =>
  p.was
    ? `SALE -${off(p)}%`
    : p.isNew
      ? "NEW"
      : p.sold > 400
        ? "BESTSELLER"
        : /Secret|Ultra|Special/.test(p.rarity)
          ? "RARE"
          : "";
const art = (p) =>
  `<button class="art ${p.cat === "Trading Cards" ? "card" : ""}" style="--h:${p.hue}" data-view="${p.id}" aria-label="View ${p.name}"><i>${p.emoji}</i>${p.img ? `<img src="${p.img}" alt="" loading="lazy" onerror="this.remove()">` : ""}${badge(p) && `<em>${badge(p)}</em>`}</button>`;
const price = (p) =>
  `<strong>${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</strong>`;
const heart = (p) =>
  `<button class="icon heart ${wish.includes(p.id) ? "on" : ""}" data-wish="${p.id}" aria-pressed="${wish.includes(p.id)}" aria-label="Wishlist ${p.name}">${wish.includes(p.id) ? "♥" : "♡"}</button>`;
const addBtn = (p) =>
  `<button class="btn" data-add="${p.id}" ${p.stock ? "" : "disabled"}>${p.stock ? "Add to cart" : "Sold out"}</button>`;
const card = (p) =>
  `<article class="product">${art(p)}<h3>${p.name}</h3><small>${p.cat}, ${p.rarity}</small><small>${p.reviews ? `★ ${p.rating} (${p.reviews} reviews)` : "No reviews yet"}</small>${price(p)}<small>${p.stock ? `In stock: ${p.stock}` : "Out of stock"}</small><div class="row">${addBtn(p)}${heart(p)}</div><button class="link" data-view="${p.id}">Quick view</button></article>`;

/* Search, filter, sort */
const controls = [
  "q",
  "cat",
  "rarity",
  "price",
  "sort",
  "stock",
  "sale",
  "top",
  "fresh",
].map((id) => $("#" + id));
const hay = (p) =>
  `${p.name} ${p.pokemon} ${p.cat} ${p.tags} ${p.rarity}`.toLowerCase();
const matches = (p, q) =>
  q
    .toLowerCase()
    .split(/\s+/)
    .every((w) => hay(p).includes(w));
const sorters = {
  sold: (a, b) => b.sold - a.sold,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  new: (a, b) => b.isNew - a.isNew || b.id - a.id,
  rate: (a, b) => b.rating - a.rating,
  az: (a, b) => a.name.localeCompare(b.name),
};

function render() {
  const f = Object.fromEntries(
    controls.map((c) => [c.id, c.type === "checkbox" ? c.checked : c.value]),
  );
  save("sessionStorage", "filters", f);
  const [min, max] = f.price ? f.price.split("-").map(Number) : [0, Infinity];
  const list = P.filter(
    (p) =>
      matches(p, f.q) &&
      (!f.cat || p.cat === f.cat) &&
      (!f.rarity || p.rarity === f.rarity) &&
      p.price >= min &&
      p.price <= max &&
      (!f.stock || p.stock) &&
      (!f.sale || p.was) &&
      (!f.top || p.rating >= 4.8) &&
      (!f.fresh || p.isNew),
  ).sort(sorters[f.sort]);
  $("#count").textContent = list.length
    ? `${list.length} products`
    : "No products match. Try another search or reset the filters.";
  $("#grid").innerHTML = list.map(card).join("");
  $("#wishGrid").innerHTML = wish.length
    ? wish.map((id) => card(byId(id))).join("")
    : '<p class="note">No saved items yet. Tap ♡ on any product.</p>';
  $("#addAll").hidden = !wish.length;
  $("#recentBox").hidden = !recent.length;
  $("#recent").innerHTML = recent.map((id) => card(byId(id))).join("");
  syncCart();
}
function reset() {
  controls.forEach((c) =>
    c.type === "checkbox"
      ? (c.checked = false)
      : (c.value = c.id === "sort" ? "sold" : ""),
  );
}
function counts() {
  $("#cartN").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#wishN").textContent = wish.length;
  save("localStorage", "cart", cart);
  save("localStorage", "wish", wish);
  save(
    "localStorage",
    "cart_details",
    Object.entries(cart).map(([id, qty]) => ({
      name: byId(id).name,
      qty,
      price: byId(id).price,
    })),
  );
  save(
    "localStorage",
    "wish_details",
    wish.map((id) => byId(id).name),
  );
  syncCart();
}

function syncCart() {
  const items = Object.entries(cart).map(([id, n]) => [byId(id), n]);
  document.querySelectorAll("[data-add]:not(:disabled)").forEach((b) => {
    const n = cart[b.dataset.add];
    b.textContent = n ? `✓ In cart (${n}) +` : "Add to cart";
    b.classList.toggle("added", !!n);
  });
  $("#tray").hidden = !items.length;
  $("#picked").innerHTML = items
    .map(
      ([p, n]) =>
        `<button data-view="${p.id}" title="${p.name}">${thumb(p)}<b>${n}</b></button>`,
    )
    .join("");
  $("#trayTotal").textContent = money(
    items.reduce((s, [p, n]) => s + p.price * n, 0),
  );
}
function fly(from, p) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = from.getBoundingClientRect(),
    b = $("#cartBtn").getBoundingClientRect();
  const el = Object.assign(document.createElement("div"), {
    className: "fly",
    innerHTML: thumb(p),
  });
  el.style.cssText = `left:${a.left}px;top:${a.top}px`;
  ($("dialog[open]") || document.body).append(el);
  el.animate(
    [
      {},
      {
        transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(.2) rotate(360deg)`,
        opacity: 0.3,
      },
    ],
    { duration: 800, easing: "ease-in" },
  ).onfinish = () => {
    el.remove();
    $("#cartBtn").animate([{ scale: 1 }, { scale: 1.35 }, { scale: 1 }], 350);
  };
}

/* Product details (also the quick view) */
let viewing = 0;
function view(id) {
  const p = byId(id);
  viewing = p.id;
  recent = [p.id, ...recent.filter((x) => x !== p.id)].slice(0, 4);
  save("sessionStorage", "recent", recent);
  const info = {
    Pokémon: p.pokemon,
    Card: p.cat === "Trading Cards" ? p.name : "—",
    Rarity: p.rarity,
    Set: p.set,
    Condition: p.cond,
    Type: p.cat,
    Stock: p.stock || "Sold out",
  };
  const related = P.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 3);
  $("#modal").innerHTML =
    `<button class="icon close" data-close aria-label="Close">✕</button><div class="detail">${art(p)}<div><h2>${p.name}</h2>${price(p)}<p>${p.name} from the ${p.cat.toLowerCase()} shelf. Sample listing: check condition and stock below.</p>${p.credit ? `<p><a class="link" href="${p.credit}" target="_blank" rel="noopener">Illustrative photo: credit and licence</a></p>` : ""}<dl>${Object.entries(
      info,
    )
      .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
      .join(
        "",
      )}</dl><div class="row"><input class="qty" id="mq" type="number" min="1" max="${p.stock}" value="1" aria-label="Quantity">${addBtn(p)}${heart(p)}</div></div></div><h3>Related products</h3>${related.map((r) => `<button class="link" data-view="${r.id}">${r.name}</button> `).join("") || "<p>None yet.</p>"}`;
  if (!$("#modal").open) $("#modal").showModal();
  render();
}

/* Cart, wishlist and demo checkout share one drawer */
let panel = "cart",
  confirmClear = false;
function drawer(name = panel) {
  panel = name;
  const items = Object.entries(cart).map(([id, n]) => [byId(id), n]);
  const total = items.reduce((s, [p, n]) => s + p.price * n, 0);
  const ship = !total || total >= 75 ? 0 : 6;
  const sum = `<p>Items: ${items.reduce((s, [, n]) => s + n, 0)}<br>Subtotal: ${money(total)}<br>Shipping: ${money(ship)}</p><h3>Estimated total: ${money(total + ship)}</h3>`;
  const empty = (text) =>
    `<p>${text}</p><a class="btn" href="#shop" data-close>Browse products</a>`;
  let body;
  if (name === "wish")
    body =
      "<h2>Wishlist</h2>" +
      (wish.length
        ? wish
            .map((id) => {
              const p = byId(id);
              return `<div class="line">${thumb(p)}<span>${p.name}<br>${money(p.price)}</span>${p.stock ? `<button class="btn" data-move="${id}">Move to cart</button>` : "Sold out"}${heart(p)}</div>`;
            })
            .join("")
        : empty("Tap a heart to save something here."));
  else if (name === "checkout")
    body = `<h2>Demo checkout</h2><p>This is a demo. No payment is taken and no details are collected.</p>${sum}<button class="btn" data-order>Place demo order</button>`;
  else
    body =
      "<h2>Your cart</h2>" +
      (items.length
        ? items
            .map(
              ([p, n]) =>
                `<div class="line">${thumb(p)}<span>${p.name}<br>${money(p.price)} each</span><input class="qty" type="number" min="1" max="${p.stock}" value="${n}" data-qty="${p.id}" aria-label="Quantity of ${p.name}"><button class="link" data-remove="${p.id}">Remove</button></div>`,
            )
            .join("") +
          sum +
          `<div class="row"><button class="btn" data-checkout>Checkout</button><button class="link" data-clear>${confirmClear ? "Confirm clear" : "Clear cart"}</button></div><button class="link" data-close>Continue shopping</button>`
        : empty("Your cart is empty."));
  const toasts = [...$("#drawer").querySelectorAll(".toast")];
  $("#drawer").innerHTML =
    `<button class="icon close" data-close aria-label="Close">✕</button>${body}`;
  $("#drawer").append(...toasts);
  if (!$("#drawer").open) $("#drawer").showModal();
}

function add(id, n = 1) {
  const p = byId(id),
    have = cart[p.id] || 0;
  if (have >= p.stock) return toast(`No more ${p.name} in stock`);
  cart[p.id] = clamp(have + clamp(n, p), p);
  counts();
  toast(`Added ${p.name} to cart`);
}
function toggleWish(id) {
  const had = wish.includes(id);
  wish = had ? wish.filter((x) => x !== id) : [...wish, id];
  counts();
  render();
  if ($("#modal").open) view(viewing);
  if ($("#drawer").open) drawer();
  toast(had ? "Removed from wishlist" : "Saved to wishlist");
}

/* One click handler for everything */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button,a,dialog");
  if (!t) return;
  const d = t.dataset;
  if (t.tagName === "DIALOG") {
    if (e.target === t) {
      const r = t.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        t.close();
    }
    return;
  }
  if ("close" in d) t.closest("dialog").close();
  if ("view" in d) view(d.view);
  if (d.mon) explore(d.mon);
  if (d.pick) pick(d.pick);
  if (d.add) {
    fly(t, byId(d.add));
    add(d.add, t.closest("#modal") ? $("#mq").value : 1);
  }
  if (d.wish) toggleWish(+d.wish);
  if (d.move) {
    add(d.move);
    wish = wish.filter((x) => x !== +d.move);
    counts();
    render();
    drawer();
  }
  if (d.remove) {
    delete cart[d.remove];
    counts();
    drawer();
  }
  if ("clear" in d) {
    if (confirmClear) Object.keys(cart).forEach((k) => delete cart[k]);
    confirmClear = !confirmClear;
    counts();
    drawer();
  }
  if ("checkout" in d) drawer("checkout");
  if ("order" in d) {
    Object.keys(cart).forEach((k) => delete cart[k]);
    counts();
    $("#drawer").close();
    toast("Demo order placed. Nothing was charged.");
  }
  if ("q" in d || "new" in d || "sale" in d) {
    reset();
    $("#q").value = d.q || "";
    $("#fresh").checked = "new" in d;
    $("#sale").checked = "sale" in d;
    render();
    if (t.closest("#cats,#suggest")) $("#shop").scrollIntoView();
  }
  if (t.closest("#nav") || t.closest("#suggest")) {
    $("#nav").classList.remove("open");
    $("#burger").setAttribute("aria-expanded", false);
    $("#suggest").innerHTML = "";
  }
});
document.addEventListener("change", (e) => {
  const id = e.target.dataset.qty;
  if (id) {
    cart[id] = clamp(e.target.value, byId(id));
    counts();
    drawer();
  }
});

controls.forEach((c) => c.addEventListener("input", render));
$("#q").addEventListener("input", (e) => {
  const q = e.target.value.trim();
  const hits = q ? P.filter((p) => matches(p, q)).slice(0, 5) : [];
  $("#suggest").innerHTML =
    hits
      .map((p) => `<button data-view="${p.id}">${thumb(p)} ${p.name}</button>`)
      .join("") || (q ? "<button disabled>No matching products</button>" : "");
});
$("#q").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    $("#suggest").innerHTML = "";
    $("#shop").scrollIntoView();
  }
});
$("#addAll").onclick = () => {
  wish.forEach((id) => byId(id).stock && !cart[id] && add(id));
};
$("#viewCart").onclick = () => drawer("cart");
$("#q").addEventListener("change", (e) => {
  const q = e.target.value.trim();
  if (q)
    save(
      "sessionStorage",
      "searches",
      [
        q,
        ...load("sessionStorage", "searches", []).filter((x) => x !== q),
      ].slice(0, 8),
    );
});
save("sessionStorage", "searches", load("sessionStorage", "searches", []));
save("sessionStorage", "recent", recent);
$("#reset").onclick = () => {
  reset();
  render();
};
$("#cartBtn").onclick = () => {
  confirmClear = false;
  drawer("cart");
};
$("#wishBtn").onclick = () => drawer("wish");
$("#login").onclick = () => toast("Sign in is not available in this demo");
$("#burger").onclick = (e) =>
  e.currentTarget.setAttribute(
    "aria-expanded",
    $("#nav").classList.toggle("open"),
  );
$("#up").onclick = () => scrollTo({ top: 0 });
addEventListener("scroll", () =>
  $("#up").classList.toggle("show", scrollY > 500),
);

/* Theme */
const setTheme = (t) => {
  document.documentElement.dataset.theme = t;
  save("localStorage", "theme", t);
};
setTheme(
  load(
    "localStorage",
    "theme",
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  ),
);
$("#theme").onclick = () =>
  setTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  );

$("#news").onsubmit = (e) => {
  e.preventDefault();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#email").value);
  $("#msg").textContent = ok
    ? "Subscribed (demo only, nothing was sent)."
    : "Enter an email like name@example.com.";
  if (ok) e.target.reset();
};

/* Hero tilt */
$(".hero").onpointermove = (e) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $("#fan").style.transform =
    `rotateY(${(e.clientX / innerWidth - 0.5) * 25}deg) rotateX(${(0.5 - e.clientY / innerHeight) * 12}deg)`;
};

/* Live card explorer */
let found = [],
  shown = 0;
function showCards() {
  shown += 8;
  $("#xgrid").innerHTML = found
    .slice(0, shown)
    .map(
      (c) =>
        `<article class="product"><button class="art card" style="--h:220" data-pick="${clean(c.id)}" aria-label="View ${clean(c.name)}"><img src="${c.image}/low.webp" alt="" loading="lazy"></button><h3>${clean(c.name)}</h3><small>Card ${clean(c.localId)}</small><button class="btn" data-pick="${clean(c.id)}">View in shop</button></article>`,
    )
    .join("");
  $("#more").hidden = shown >= found.length;
}
const api = async (path) => {
  const r = await fetch("https://api.tcgdex.net/v2/en/cards" + path);
  if (!r.ok) throw Error();
  return r.json();
};
let latest = "";
async function explore(name) {
  latest = name;
  $("#xmsg").textContent = "Loading cards…";
  try {
    const list = await api("?name=" + encodeURIComponent(name));
    if (latest !== name) return;
    found = list.filter(
      (c) => c.image && okImg(c.image) && !c.image.includes("/tcgp/"),
    );
    shown = 0;
    showCards();
    $("#xmsg").textContent = found.length
      ? `${found.length} cards found for ${name}`
      : "No cards found. Check the spelling.";
  } catch {
    $("#xmsg").textContent =
      "Cards could not load. Check your connection and try again.";
  }
}
async function pick(ref) {
  let p = P.find((x) => x.ref === ref);
  if (!p)
    try {
      const c = await api("/" + encodeURIComponent(ref));
      p = P.find((x) => x.ref === ref);
      if (!p) {
        const item = {
          ref,
          name: c.name,
          rarity: c.rarity,
          set: c.set?.name,
          img: c.image + "/high.webp",
        };
        if (!okImg(item.img)) throw Error();
        p = listCard(item);
        extra.push(item);
        save("localStorage", "extra", extra);
      }
    } catch {
      return toast("That card could not load. Try again.");
    }
  view(p.id);
}
$("#mons").innerHTML = [
  "Pikachu",
  "Charizard",
  "Eevee",
  "Mewtwo",
  "Gengar",
  "Snorlax",
  "Lugia",
  "Rayquaza",
  "Umbreon",
  "Mew",
]
  .map((n) => `<button data-mon="${n}">${n}</button>`)
  .join("");
$("#find").onsubmit = (e) => {
  e.preventDefault();
  const n = $("#mon").value.trim();
  if (n) explore(n);
};
$("#more").onclick = showCards;
explore("Pikachu");

/* Photos: merchandise shows only files that you add to images/. No automatic web search. */
["photos", "photos2"].forEach((k) => {
  try {
    localStorage.removeItem(k);
    localStorage.removeItem("pokevault_" + k);
  } catch {}
});
const slug = (p) =>
  p.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
const exists = (src) =>
  new Promise((done) => {
    const i = new Image();
    i.onload = () => done(true);
    i.onerror = () => done(false);
    i.src = src;
  });
async function photo(p) {
  const own = `images/${slug(p)}.jpg`;
  if (await exists(own)) p.img = own;
}
function tiles() {
  document.querySelectorAll("#cats button").forEach((b) => {
    const p = P.find((x) => x.img && matches(x, b.dataset.q));
    if (p) b.querySelector("span").innerHTML = thumb(p);
  });
}

/* Category tiles */
$("#cats").innerHTML = [
  ["🎴", "Trading cards", "Singles for decks and binders", "Trading Cards"],
  ["✨", "Rare and legendary", "Chase cards and holos", "legendary"],
  ["📦", "Booster boxes", "Sealed boxes", "Booster"],
  ["🏆", "Figures", "Shelf-ready display pieces", "Figures"],
  ["🧸", "Plush toys", "Soft companions", "Plush"],
  ["🧢", "Clothing and accessories", "Wear and protect", "Clothing"],
  ["📒", "Collectibles", "Binders and figures", "collectible"],
]
  .map(
    ([i, n, s, q]) =>
      `<button data-q="${q}"><span>${i}</span><strong>${n}</strong><small>${s}</small></button>`,
  )
  .join("");

/* Scroll reveal */
const io = new IntersectionObserver((es) =>
  es.forEach((x) => {
    if (x.isIntersecting) {
      x.target.classList.add("in");
      io.unobserve(x.target);
    }
  }),
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* Restore this session's filters */
const saved = load("sessionStorage", "filters", {});
controls.forEach((c) => {
  if (c.id in saved)
    c.type === "checkbox"
      ? (c.checked = !!saved[c.id])
      : (c.value = saved[c.id]);
});
if (!sorters[$("#sort").value]) $("#sort").value = "sold";
counts();
render();
tiles();
(async () => {
  for (const p of P.filter((p) => !p.img && p.id < 1000)) await photo(p);
  render();
  tiles();
  if ($("#drawer").open) drawer();
})();
