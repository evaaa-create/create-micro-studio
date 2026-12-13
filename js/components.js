const headerHTML = `
  <header class="site-header">
  <a class="skip-link" href="#main-content" data-i18n="a11y.skip">Перейти к содержимому</a>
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
function createProductCard(product) {
   return `
   <article class="card">
    <h3>${pick(product, "name")}</h3>
    <p>${pick(product, "description")}</p>
    <p class="price"${tv(product.price)}></p>
    <p class="status">${tv(product.status)}</p>
    <p class="category">${tv(product.category)}</p>
    <a class="button" href="product.html?id=${product.id}">Подробнее</a>
   </article>
   `;
}
function renderProducts(containerId, list) {
   const container = document.getElementById(containerId);
   if (!container)return;

   if (list.lenght ===0) {
      container.innerHTML = "<p class='status'>Ничего не найдено.</p>";
      return;
   }
   container.innerHTML = list.map(createProductCard).join("");
}
document.getElementById("site-header").innerHTML = headerHTML;
document.getElementById("site-footer").innerHTML = footerHTML;

renderProducts("featured-list", products.slice(0, 2));

const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✨</text></svg>";
document.head.appendChild(favicon);
if (typeof applyTranslations === "function") {
  applyTranslations();
  const mainElement = document.querySelector("main");
if (mainElement && !mainElement.id) {
  mainElement.id = "main-content";
}
}