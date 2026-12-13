// ---------- Хранилище в браузере ----------
function readList(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    // если браузер не даёт сохранить, просто ничего не произойдёт
  }
}

function getFavorites() {
  return readList("favPrompts");
}

function toggleFavorite(id) {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index === -1) {
    favorites.push(id);
  } else {
    favorites.splice(index, 1);
  }
  writeList("favPrompts", favorites);
}

// Копирует текст и на секунду меняет надпись на кнопке
function flashCopied(button, text) {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(text).then(function () {
    button.textContent = t("common.copied");
    setTimeout(function () {
      button.textContent = t("common.copy");
    }, 1500);
  }).catch(function () {
    // ничего: копирование не удалось
  });
}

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
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function () {
      if (message) message.textContent = t("common.copied");
    }).catch(function () {
      if (message) message.textContent = t("palette.copyFail");
    });
  } else if (message) {
    message.textContent = t("palette.copyFail");
  }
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
  const favOnly = document.getElementById("prompt-fav-only").checked;
  const favorites = getFavorites();

  const result = prompts
    .filter(function (p) {
      const matchesCategory = category === "Все" || p.category === category;
      const matchesQuery = (pick(p, "title") + " " + pick(p, "text")).toLowerCase().includes(query);
      const matchesFav = !favOnly || favorites.includes(p.id);
      return matchesCategory && matchesQuery && matchesFav;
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
    title.textContent = pick(p, "title");
    card.appendChild(title);

    const status = document.createElement("p");
    status.className = "status";
    status.textContent = tv(p.category) + " · " + p.date + (isNewPrompt(p.date) ? " · " + t("common.new") : "");
    card.appendChild(status);

    const text = document.createElement("pre");
    text.className = "prompt-text";
    text.textContent = pick(p, "text");
    card.appendChild(text);

    const copyButton = document.createElement("button");
    copyButton.className = "button";
    copyButton.type = "button";
    copyButton.textContent = t("common.copy");
    copyButton.dataset.id = p.id;
    card.appendChild(copyButton);

    const isFavorite = favorites.includes(p.id);
    const favButton = document.createElement("button");
    favButton.className = "button fav-button";
    favButton.type = "button";
    favButton.textContent = isFavorite ? "★" : "☆";
    favButton.dataset.fav = p.id;
    favButton.setAttribute("aria-label", t("library.favToggle"));
    favButton.setAttribute("aria-pressed", String(isFavorite));
    card.appendChild(favButton);

    list.appendChild(card);
  });
}

function setupLibrary() {
  const select = document.getElementById("prompt-category");
  const search = document.getElementById("prompt-search");
  const favOnly = document.getElementById("prompt-fav-only");
  const list = document.getElementById("prompt-list");
  if (!select || !search || !favOnly || !list) return;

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
  favOnly.addEventListener("change", renderPrompts);

  list.addEventListener("click", function (event) {
    const favButton = event.target.closest("button[data-fav]");
    if (favButton) {
      toggleFavorite(favButton.dataset.fav);
      renderPrompts();
      return;
    }

    const button = event.target.closest("button[data-id]");
    if (!button) return;
    const found = prompts.find(function (p) {
      return p.id === button.dataset.id;
    });
    if (found) flashCopied(button, pick(found, "text"));
  });

  renderPrompts();
}

// ---------- Мои промпты ----------
function renderMyPrompts() {
  const list = document.getElementById("my-list");
  if (!list) return;

  const mine = readList("myPrompts");
  list.textContent = "";

  if (mine.length === 0) {
    const empty = document.createElement("p");
    empty.className = "status";
    empty.textContent = t("my.empty");
    list.appendChild(empty);
    return;
  }

  mine.forEach(function (item) {
    if (!item || typeof item.title !== "string" || typeof item.text !== "string") return;

    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.title;
    card.appendChild(title);

    const text = document.createElement("pre");
    text.className = "prompt-text";
    text.textContent = item.text;
    card.appendChild(text);

    const copyButton = document.createElement("button");
    copyButton.className = "button";
    copyButton.type = "button";
    copyButton.textContent = t("common.copy");
    copyButton.dataset.myCopy = item.id;
    card.appendChild(copyButton);

    const deleteButton = document.createElement("button");
    deleteButton.className = "button fav-button";
    deleteButton.type = "button";
    deleteButton.textContent = t("common.delete");
    deleteButton.dataset.myDelete = item.id;
    card.appendChild(deleteButton);

    list.appendChild(card);
  });
}

function setupMyPrompts() {
  const addButton = document.getElementById("my-add");
  const list = document.getElementById("my-list");
  if (!addButton || !list) return;

  const titleInput = document.getElementById("my-title");
  const textInput = document.getElementById("my-text");
  const message = document.getElementById("my-message");

  addButton.addEventListener("click", function () {
    const title = titleInput.value.trim();
    const text = textInput.value.trim();

    if (!title || !text) {
      message.textContent = t("my.needText");
      return;
    }

    const mine = readList("myPrompts");
    if (mine.length >= 50) mine.shift();
    mine.push({
      id: "u" + Date.now(),
      title: title.slice(0, 80),
      text: text.slice(0, 2000)
    });
    writeList("myPrompts", mine);

    titleInput.value = "";
    textInput.value = "";
    message.textContent = t("my.saved");
    renderMyPrompts();
  });

  list.addEventListener("click", function (event) {
    const copyButton = event.target.closest("button[data-my-copy]");
    if (copyButton) {
      const item = readList("myPrompts").find(function (p) {
        return p.id === copyButton.dataset.myCopy;
      });
      if (item) flashCopied(copyButton, item.text);
      return;
    }

    const deleteButton = event.target.closest("button[data-my-delete]");
    if (deleteButton) {
      const rest = readList("myPrompts").filter(function (p) {
        return p.id !== deleteButton.dataset.myDelete;
      });
      writeList("myPrompts", rest);
      renderMyPrompts();
    }
  });

  renderMyPrompts();
}

setupBuilder();
setupLibrary();
setupMyPrompts();