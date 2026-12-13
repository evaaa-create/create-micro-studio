const headerHTML = `
  <a class="skip-link" href="#main-content" data-i18n="a11y.skip">Перейти к содержимому</a>
  <header class="site-header">
    <div class="container">
      <nav>
        <a href="index.html" data-i18n="nav.home">Главная</a>
        <a href="products.html" data-i18n="nav.products">Продукты</a>
        <a href="tools.html" data-i18n="nav.tools">Инструменты</a>
        <a href="resources.html" data-i18n="nav.resources">Ресурсы</a>
        <a href="updates.html" data-i18n="nav.updates">Что нового</a>
        <a href="membership.html" data-i18n="nav.membership">Членство</a>
        <a href="about.html" data-i18n="nav.about">О студии</a>
        <a href="account.html" data-i18n="nav.account">Аккаунт</a>
        <span class="lang-switch">
          <button type="button" data-lang="ru" aria-label="Русский">RU</button>
          <button type="button" data-lang="uz" aria-label="O'zbekcha">UZ</button>
          <button type="button" data-theme-toggle></button>
        </span>
      </nav>
    </div>
  </header>
`;

const footerHTML = `
  <footer class="site-footer">
    <div class="container">
      <p>&copy; 2026 CREATE MICRO STUDIO · <a href="privacy.html" data-i18n="nav.privacy">Конфиденциальность</a></p>
    </div>
  </footer>
`;

// Карточка продукта (собирается через createElement, а не innerHTML)
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = pick(product, "name");

  const meta = document.createElement("p");
  meta.className = "status";
  meta.textContent = tv(product.category) + " · " + tv(product.status);

  const description = document.createElement("p");
  description.textContent = pick(product, "description");

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = tv(product.price);

  const detailsLink = document.createElement("a");
  detailsLink.className = "button";
  detailsLink.href = "product.html?id=" + encodeURIComponent(product.id);
  detailsLink.textContent = t("catalog.details");

  card.appendChild(title);
  card.appendChild(meta);
  card.appendChild(description);
  card.appendChild(price);
  card.appendChild(detailsLink);

  if (product.url) {
    const openLink = document.createElement("a");
    openLink.className = "button";
    openLink.href = product.url;
    openLink.textContent = t("common.open");
    card.appendChild(openLink);
  }

  return card;
}

function renderProducts(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "";

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = t("common.notFound");
    container.appendChild(empty);
    return;
  }

  list.forEach(function (product) {
    container.appendChild(createProductCard(product));
  });
}

const headerSlot = document.getElementById("site-header");
if (headerSlot) headerSlot.innerHTML = headerHTML;

const footerSlot = document.getElementById("site-footer");
if (footerSlot) footerSlot.innerHTML = footerHTML;

renderProducts("featured-list", products.slice(0, 2));

// Значок вкладки
const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✨</text></svg>";
document.head.appendChild(favicon);

// Адрес для ссылки «Перейти к содержимому»
const mainElement = document.querySelector("main");
if (mainElement && !mainElement.id) {
  mainElement.id = "main-content";
}

if (typeof applyTranslations === "function") {
  applyTranslations();
}