// ---------- Конструктор ----------
function getValue(id) {
  return document.getElementById(id).value.trim();
}

function buildPrompt() {
  const output = document.getElementById("builder-output");
  if (!output) return;

  const role = getValue("b-role");
  const task = getValue("b-task");
  const context = getValue("b-context");
  const format = getValue("b-format");
  const tone = getValue("b-tone");

  const parts = [];
  if (role) parts.push("Ты — " + role + ".");
  if (task) parts.push("Задача: " + task);
  if (context) parts.push("Контекст: " + context);
  if (format) parts.push("Формат ответа: " + format + ".");
  if (tone) parts.push("Тон: " + tone + ".");

  output.textContent = parts.join("\n\n");
}

function copyText(text, messageId) {
  const message = document.getElementById(messageId);
  if (!text) return;
  copyTextToClipboard(text).then(function (ok) {
    if (message) message.textContent = ok ? t("common.copied") : t("palette.copyFail");
  });
}  
  if (message) {
    message.textContent = t("palette.copyFail");
  }

function setupBuilder() {
  const ids = ["b-role", "b-task", "b-context", "b-format", "b-tone"];
  ids.forEach(function (id) {
    const element = document.getElementById(id);
    if (!element) return;
    element.addEventListener("input", buildPrompt);
    element.addEventListener("change", buildPrompt);
  });

  const copyButton = document.getElementById("copy-builder");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      copyText(document.getElementById("builder-output").textContent, "builder-message");
    });
  }
}

// ---------- Подборка ----------
function isNewPrompt(dateString) {
  const days = (Date.now() - new Date(dateString).getTime()) / 86400000;
  return days <= 7;
}

function renderPrompts() {
  const list = document.getElementById("prompt-list");
  if (!list) return;

  const query = document.getElementById("prompt-search").value.trim().toLowerCase();
  const category = document.getElementById("prompt-category").value;

  const result = prompts
    .filter(function (p) {
      const matchesCategory = category === "Все" || p.category === category;
      const matchesQuery = (p.title + " " + p.text).toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    })
    .sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });

  list.textContent = "";

  if (result.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = t("common.notFound");
    list.appendChild(empty);
    return;
  }

  result.forEach(function (p) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = p.title;
    card.appendChild(title);

    const status = document.createElement("p");
    status.className = "status";
    status.textContent = tv(p.category) + " · " + p.date + (isNewPrompt(p.date) ? " · " + t("common.new") : "");
    card.appendChild(status);

    const text = document.createElement("pre");
    text.className = "prompt-text";
    text.textContent = p.text;
    card.appendChild(text);

    const button = document.createElement("button");
    button.className = "button";
    button.textContent = t("common.copy");
    button.dataset.id = p.id;
    card.appendChild(button);

    list.appendChild(card);
  });
}

function setupLibrary() {
  const select = document.getElementById("prompt-category");
  const search = document.getElementById("prompt-search");
  const list = document.getElementById("prompt-list");
  if (!select || !search || !list) return;

  const categories = ["Все"];
  prompts.forEach(function (p) {
    if (!categories.includes(p.category)) categories.push(p.category);
  });

  categories.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = tv(name);
    select.appendChild(option);
  });

  search.addEventListener("input", renderPrompts);
  select.addEventListener("change", renderPrompts);

  list.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-id]");
    if (!button) return;
    const found = prompts.find(function (p) {
      return p.id === button.dataset.id;
    });
    if (found && navigator.clipboard) {
      navigator.clipboard.writeText(found.text);
      button.textContent = t("common.copied");
      setTimeout(function () {
        button.textContent = t("common.copy");
      }, 1500);
    }
  });

  renderPrompts();
}

setupBuilder();
setupLibrary();