function getProductId() {
  return new URLSearchParams(window.location.search).get("id");
}

function renderProductDetail() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  container.textContent = "";
  const product = products.find(function (p) {
    return p.id === getProductId();
  });

  if (!product) {
    const missing = document.createElement("p");
    missing.textContent = t("catalog.notFound");
    container.appendChild(missing);
    return;
  }

  document.title = pick(product, "name") + " — CREATE MICRO STUDIO";

  const title = document.createElement("h1");
  title.textContent = pick(product, "name");

  const meta = document.createElement("p");
  meta.className = "status";
  meta.textContent = tv(product.category) + " · " + tv(product.status);

  const description = document.createElement("p");
  description.textContent = pick(product, "description");

  container.appendChild(title);
  container.appendChild(meta);
  container.appendChild(description);

  if (product.details) {
    const details = document.createElement("p");
    details.textContent = pick(product, "details");
    container.appendChild(details);
  }

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = tv(product.price);
  container.appendChild(price);

  if (product.url) {
    const open = document.createElement("a");
    open.className = "button";
    open.href = product.url;
    open.textContent = product.category === "Инструменты" ? t("catalog.openTool") : t("catalog.openTemplate");
    container.appendChild(open);
  } else if (typeof siteLinks !== "undefined" && siteLinks.waitlist) {
    const waitlist = document.createElement("a");
    waitlist.className = "button";
    waitlist.href = siteLinks.waitlist;
    waitlist.target = "_blank";
    waitlist.rel = "noopener";
    waitlist.textContent = t("catalog.waitlist");
    container.appendChild(waitlist);
  } else {
    const soon = document.createElement("button");
    soon.className = "button";
    soon.type = "button";
    soon.disabled = true;
    soon.textContent = t("catalog.getAccess");
    container.appendChild(soon);
  }
}

function filterProducts() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const category = document.getElementById("category-select").value;

  const result = products.filter(function (p) {
    const matchesCategory = category === "Все" || p.category === category;
    const text = (pick(p, "name") + " " + pick(p, "description")).toLowerCase();
    return matchesCategory && text.includes(query);
  });

  renderProducts("product-list", result);
}

function setupCatalog() {
  const search = document.getElementById("search-input");
  const select = document.getElementById("category-select");
  if (!search || !select) return;

  search.placeholder = t("catalog.searchPh");

  const categories = ["Все"];
  products.forEach(function (p) {
    if (!categories.includes(p.category)) categories.push(p.category);
  });

  select.textContent = "";
  categories.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = tv(name);
    select.appendChild(option);
  });

  search.addEventListener("input", filterProducts);
  select.addEventListener("change", filterProducts);

  filterProducts();
}

renderProductDetail();
setupCatalog();