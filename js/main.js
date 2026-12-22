/* PolySun site — shared header/footer, product data, product listing & detail */
const PRODUCTS = [
  {
    id: "high-tenacity-polyester-thread",
    name: "High Tenacity Polyester Thread",
    category: "High Tenacity",
    specs: "120D/3, 150D/3, 210D/3, 420D/3, 840D/3, 1260D/3",
    color: ["#e08a2e", "#c9721f"],
    desc: "Engineered for exceptional strength and versatility, our high tenacity polyester yarn delivers superior seam integrity from delicate garments to heavy-duty leather, luggage and safety equipment. Available from 120D to 1260D.",
    apps: ["Leather goods & bags", "Footwear", "Automotive upholstery", "Canvas & tents", "Safety equipment"],
    table: {
      "Denier range": "120D – 1260D",
      "Material": "100% polyester (high tenacity)",
      "Light weight": "120D/3, 150D/2, 150D/3 — wallets, raincoats, leather clothing",
      "Medium weight": "210D/3, 250D/3 — handbags, gloves, luggage, sofa upholstery",
      "Heavy duty": "420D/3, 500D/3 — car seats, belts, canvas, backpacks",
      "Extra heavy": "630D/3, 840D/3, 1260D/3 — industrial kites, packaging, mark threads"
    }
  },
  {
    id: "polyester-bonded-thread",
    name: "Polyester Bonded Thread",
    category: "Bonded Thread",
    specs: "150D/3, 210D/3, 280D/3, 420D/3",
    color: ["#2f8fd0", "#1f6fb2"],
    desc: "Bonded filament polyester thread with excellent abrasion resistance and low friction. Ideal for outdoor products, tents, canvas, furniture upholstery and marine gear.",
    apps: ["Tents & canvas", "Outdoor products", "Furniture upholstery", "Marine gear"],
    table: {
      "Specifications": "150D/3, 210D/3, 280D/3, 420D/3",
      "Finish": "Bonded, low-friction coating",
      "Feature": "UV and chemical resistant",
      "Best for": "Heavy seams requiring high durability"
    }
  },
  {
    id: "nylon-bonded-thread",
    name: "Nylon Bonded Thread",
    category: "Bonded Thread",
    specs: "210D/3, 420D/3, 630D/3",
    color: ["#4cbf9a", "#2e9c7c"],
    desc: "Heavy-duty continuous filament nylon bonded thread with outstanding tensile strength for leather, shoes, bags, handbags and upholstery.",
    apps: ["Leather goods", "Shoes & footwear", "Handbags", "Upholstery"],
    table: {
      "Specifications": "210D/3, 420D/3, 630D/3",
      "Material": "Nylon 6.6 bonded filament",
      "Advantage": "Superior strength and knot security",
      "Best for": "High-stress leather and outdoor seams"
    }
  },
  {
    id: "polyester-spun-yarn",
    name: "Polyester Spun Yarn & Sewing Thread",
    category: "Sewing Thread",
    specs: "40/2, 42/2, 20/2, 60/3, 12/4, 12/5",
    color: ["#7b6cd8", "#5646b8"],
    desc: "Versatile polyester spun yarn and sewing thread in optical white, bleach white and black. Widely exported to Vietnam, Thailand, Malaysia, Philippines and Indonesia.",
    apps: ["Garments", "General sewing", "Knitting", "Tatting", "Home textiles"],
    table: {
      "Counts": "40/2, 42/2, 20/2, 60/3, 12/4, 12/5",
      "Colors": "Optical white, bleach white, black, custom",
      "Feature": "No BPA options available",
      "Packing": "Cones, customized per order"
    }
  },
  {
    id: "bag-closing-thread",
    name: "Industrial Bag Closing Thread",
    category: "Bag Closing",
    specs: "10/3, 10/4, 10/5, 20/6, 20/8, 20/9",
    color: ["#e0a82e", "#c68a17"],
    desc: "Industrial bag closing sewing thread for PP woven sacks with good tensile strength and low breakage for high-speed sack sealing. Supplied to the Middle East market.",
    apps: ["PP woven sacks", "High-speed sack sealing", "Packaging"],
    table: {
      "Counts": "10/3, 10/4, 10/5, 20/6, 20/8, 20/9",
      "Strength": "Good tensile strength, low breakage",
      "Colors": "White / custom colors",
      "Packing": "150–250g cones, OEM & bulk supply"
    }
  },
  {
    id: "embroidery-thread",
    name: "Polyester Embroidery Thread",
    category: "Embroidery",
    specs: "75D/2, 120D/2, 150D/2",
    color: ["#e06f8a", "#c14e6d"],
    desc: "Low-shrinkage filament polyester embroidery yarn with smooth finish and consistent color, suitable for high-speed embroidery machines.",
    apps: ["Machine embroidery", "Apparel decoration", "Home textiles"],
    table: {
      "Specifications": "75D/2, 120D/2, 150D/2",
      "Material": "Polyester filament",
      "Feature": "Low shrinkage, color-fast",
      "Best for": "High-speed embroidery"
    }
  },
  {
    id: "elastic-thread",
    name: "PBT / PTT Elastic Thread",
    category: "Elastic Thread",
    specs: "TKT110, TKT120, 200D, 300D, 450D",
    color: ["#3aa0a8", "#227f88"],
    desc: "High-stretch PBT and PTT elastic sewing threads offering excellent recovery and softness for stretch fabrics and specialty garments.",
    apps: ["Stretch garments", "Elastic seams", "Specialty textiles"],
    table: {
      "Types": "PBT-FLEX, PTT-FLEX",
      "Specifications": "TKT110, TKT120, 200D, 300D, 450D",
      "Feature": "High elasticity, good recovery",
      "Best for": "Stretch and performance wear"
    }
  },
  {
    id: "poly-poly-core-yarn",
    name: "Poly/Poly Core Spun Yarn",
    category: "Sewing Thread",
    specs: "20/2, 29/2, 40/2, 45/2",
    color: ["#5f8fd0", "#3b6fb0"],
    desc: "Polyester-wrapped polyester core spun yarn combining strength and soft handle, suitable for a wide range of industrial and garment sewing applications.",
    apps: ["Garment sewing", "Industrial sewing", "General purpose thread"],
    table: {
      "Counts": "20/2, 29/2, 40/2, 45/2",
      "Structure": "Polyester core / polyester sheath",
      "Feature": "High strength, smooth finish",
      "Best for": "General and industrial sewing"
    }
  },
  {
    id: "flat-braided-thread",
    name: "Polyester Flat Braided Thread",
    category: "Specialty",
    specs: "On dyeing tube, custom widths",
    color: ["#b06fd0", "#8c4fb0"],
    desc: "Flat braided polyester thread supplied on dyeing tubes for specialized industrial and decorative applications.",
    apps: ["Decorative stitching", "Industrial braiding", "Specialty textiles"],
    table: {
      "Form": "Flat braided, on dyeing tube",
      "Material": "Polyester",
      "Colors": "Custom dyeing available"
    }
  }
];

const PRODUCT_IMAGES = {
  "high-tenacity-polyester-thread": "252",
  "polyester-bonded-thread": "314",
  "nylon-bonded-thread": "240",
  "polyester-spun-yarn": "263",
  "bag-closing-thread": "328",
  "embroidery-thread": "282",
  "elastic-thread": "296",
  "poly-poly-core-yarn": "220",
  "flat-braided-thread": "232"
};

function photoHTML(p) {
  const id = PRODUCT_IMAGES[p.id] || "252";
  return `<img src="images/${id}.jpg" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='https://www.polysunthread.com/pic/big/${id}_0.jpg'">`;
}

const CATEGORIES = ["All", "High Tenacity", "Bonded Thread", "Sewing Thread", "Bag Closing", "Embroidery", "Elastic Thread", "Specialty"];

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}

function headerHTML(active) {
  const nav = [
    ["index.html", "Home"], ["products.html", "Products"], ["about.html", "About Us"], ["news.html", "News"], ["contact.html", "Contact"]
  ];
  const links = nav.map(([href, label]) =>
    `<a href="${href}" class="${active === label ? 'active' : ''}">${label}</a>`).join("");
  return `<header class="site-header"><div class="container header-inner">
    <a href="index.html" class="brand"><span class="brand-mark">P</span>Poly<span>Sun</span></a>
    <nav class="nav" id="nav">${links}<a href="contact.html" class="nav-cta">Get a quote</a></nav>
    <button class="menu-toggle" id="menuToggle" aria-label="Menu">&#9776;</button>
  </div></header>`;
}

function footerHTML() {
  return `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div><h5>PolySun Thread</h5><p>JIANGYIN POLYSUN CO., LTD — a trusted manufacturer and trader delivering premium textile solutions to global markets.</p></div>
      <div><h5>Explore</h5><a href="index.html">Home</a><a href="products.html">Products</a><a href="about.html">About Us</a><a href="news.html">News</a><a href="contact.html">Contact</a></div>
      <div><h5>Products</h5><a href="products.html">High Tenacity Thread</a><a href="products.html">Bonded Thread</a><a href="products.html">Bag Closing Thread</a><a href="products.html">Embroidery Thread</a></div>
      <div><h5>Contact</h5><a href="mailto:yang@polysunthread.com">yang@polysunthread.com</a><a href="tel:+8613812593955">+86-13812593955</a><p>Jiangyin Wanda Plaza, No.317 West Renmin Rd, Jiangyin, Jiangsu, China</p></div>
    </div>
    <div class="footer-bottom">&copy; ${new Date().getFullYear()} JIANGYIN POLYSUN CO., LTD. All rights reserved.</div>
  </div></footer>`;
}

function initShell(active) {
  document.body.insertAdjacentHTML("afterbegin", headerHTML(active));
  document.body.insertAdjacentHTML("beforeend", footerHTML());
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (toggle) toggle.addEventListener("click", () => nav.classList.toggle("open"));
}

function renderProductGrid(targetId, filter = "All") {
  const grid = document.getElementById(targetId);
  if (!grid) return;
  const list = PRODUCTS.filter(p => filter === "All" || p.category === filter);
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb">
        ${photoHTML(p)}
      </div>
      <div class="card-body">
        <span class="tag">${esc(p.category)}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="specs">${esc(p.specs)}</div>
        <a class="more" href="product.html?id=${p.id}">View details &rarr;</a>
      </div>
    </article>`).join("");
}

function initFilters() {
  const bar = document.getElementById("filters");
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map((c, i) =>
    `<button class="filter ${i === 0 ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  bar.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    bar.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProductGrid("productGrid", btn.dataset.cat);
  });
}

function renderDetail() {
  const root = document.getElementById("detailRoot");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  const rows = Object.entries(p.table).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  const apps = p.apps.map(a => `<li>${esc(a)}</li>`).join("");
  root.innerHTML = `
    <div class="crumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / ${esc(p.name)}</div>
    <div class="detail">
      <div class="detail-visual">
        ${photoHTML(p)}
      </div>
      <div>
        <span class="tag">${esc(p.category)}</span>
        <h1>${esc(p.name)}</h1>
        <p class="desc">${esc(p.desc)}</p>
        <h3>Technical specifications</h3>
        <table class="table">${rows}</table>
        <h3>Applications</h3>
        <ul class="bullets">${apps}</ul>
        <a class="btn btn-primary" href="contact.html?subject=${encodeURIComponent(p.name)}">Request a sample &rarr;</a>
      </div>
    </div>`;
  document.title = `${p.name} | PolySun Thread`;
}

function initContact() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const subject = new URLSearchParams(location.search).get("subject");
  if (subject) form.elements.subject.value = `Inquiry: ${subject}`;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Name: ${d.get('name')}\nCompany: ${d.get('company')}\nEmail: ${d.get('email')}\nSubject: ${d.get('subject')}\n\n${d.get('message')}`;
    location.href = `mailto:yang@polysunthread.com?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const active = document.body.dataset.page || "";
  initShell(active);
  renderProductGrid("homeProductGrid");
  renderProductGrid("productGrid");
  initFilters();
  renderDetail();
  initContact();
});
