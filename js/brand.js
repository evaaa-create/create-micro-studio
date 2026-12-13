const brandStyles = {
  tech: {
    prefixes: ["Neo", "Pixel", "Byte", "Cyber", "Nova", "Zeta", "Hyper", "Meta"],
    suffixes: ["ly", "ify", "lab", "hub", "io", "ix", "ware", "tron"]
  },
  soft: {
    prefixes: ["Mellow", "Bloom", "Silk", "Cozy", "Luna", "Petal", "Honey", "Cloud"],
    suffixes: ["ia", "ie", "ora", "elle", "ly", "nest", "leaf", "wave"]
  },
  bold: {
    prefixes: ["Prime", "Titan", "Apex", "Forge", "Iron", "Rocket", "Atlas", "Core"],
    suffixes: ["works", "force", "hq", "one", "max", "craft", "peak", "zone"]
  }
};

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function generateNames(word, styleKey) {
  const style = brandStyles[styleKey];
  const base = capitalize(word.trim());
  const names = new Set();
  let attempts = 0;

  while (names.size < 12 && attempts < 300) {
    attempts++;
    const mode = base ? Math.floor(Math.random() * 3) : 2;
    let name;

    if (mode === 0) {
      name = pickRandom(style.prefixes) + base;
    } else if (mode === 1) {
      name = base + pickRandom(style.suffixes);
    } else {
      name = pickRandom(style.prefixes) + capitalize(pickRandom(style.suffixes));
    }

    names.add(name);
  }

  return Array.from(names);
}

function renderNames(names) {
  const list = document.getElementById("name-list");
  list.textContent = "";

  names.forEach(function (name) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = name;

    const button = document.createElement("button");
    button.className = "button";
    button.textContent = t("common.copy");
    button.dataset.name = name;

    card.appendChild(title);
    card.appendChild(button);
    list.appendChild(card);
  });
}

function runGenerator() {
  const word = document.getElementById("n-word").value;
  const style = document.getElementById("n-style").value;
  renderNames(generateNames(word, style));
}

function setupBrand() {
  const generate = document.getElementById("n-generate");
  const word = document.getElementById("n-word");
  const list = document.getElementById("name-list");
  if (!generate || !word || !list) return;

  generate.addEventListener("click", runGenerator);

  word.addEventListener("keydown", function (event) {
    if (event.key === "Enter") runGenerator();
  });

  list.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-name]");
    if (!button || !navigator.clipboard) return;

    navigator.clipboard.writeText(button.dataset.name);
    button.textContent = t("common.copied");
    setTimeout(function () {
      button.textContent = t("common.copy");
    }, 1500);
  });

  runGenerator();
}

setupBrand();