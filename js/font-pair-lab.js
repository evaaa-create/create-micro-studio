const headingSelect = document.getElementById("heading-font");
const bodySelect = document.getElementById("body-font");
const headingTextInput = document.getElementById("heading-text");
const bodyTextInput = document.getElementById("body-text");
const colorBgInput = document.getElementById("color-bg");
const colorTextInput = document.getElementById("color-text");
const colorHeadingInput = document.getElementById("color-heading");
const previewBox = document.querySelector(".lab-preview");
const previewHeading = document.getElementById("preview-heading");
const previewBody = document.getElementById("preview-body");
const savedList = document.getElementById("saved-list");
const presetList = document.getElementById("preset-list");
const moodSelect = document.getElementById("mood-select");
const exportCode = document.getElementById("export-code");
const copyMessage = document.getElementById("copy-message");
const saveMessage = document.getElementById("save-message");
const contrastInfo = document.getElementById("contrast-info");

// Тип шрифта (serif, sans-serif...) для запасного шрифта
function fontType(name) {
  const found = fonts.find(function (font) {
    return font.name === name;
  });
  return found ? found.type : "sans-serif";
}

// Проверка, что значение — цвет вида #rrggbb
function isHexColor(value) {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

function fillFontSelect(select, defaultName) {
  select.innerHTML = fonts.map(function (font) {
    const selected = font.name === defaultName ? "selected" : "";
    return `<option value="${font.name}" ${selected}>${font.name} (${font.type})</option>`;
  }).join("");
}

function fillMoodSelect() {
  const moods = [];
  presetPairs.forEach(function (pair) {
    if (!moods.includes(pair.mood)) {
      moods.push(pair.mood);
    }
  });

  moodSelect.innerHTML = `<option value="all">${t("lab.allMoods")}</option>` + moods.map(function (mood) {
    return `<option value="${mood}">${tv(mood)}</option>`;
  }).join("");
}

function buildFontUrl() {
  return "https://fonts.googleapis.com/css2?family=" + headingSelect.value.replaceAll(" ", "+") +
    "&family=" + bodySelect.value.replaceAll(" ", "+") + "&display=swap";
}

function buildCssRules() {
  const headingFont = headingSelect.value;
  const bodyFont = bodySelect.value;
  return `body {
  font-family: "${bodyFont}", ${fontType(bodyFont)};
  background-color: ${colorBgInput.value};
  color: ${colorTextInput.value};
}

h1, h2, h3 {
  font-family: "${headingFont}", ${fontType(headingFont)};
  color: ${colorHeadingInput.value};
}`;
}

function updateExport() {
  const fontLink = `<link href="${buildFontUrl()}" rel="stylesheet">`;
  exportCode.textContent = fontLink + "\n\n" + buildCssRules();
}

function updateContrastInfo() {
  const ratio = contrastRatio(colorTextInput.value, colorBgInput.value);
  const good = ratio >= 4.5;
  const verdict = good ? t("lab.contrastOk") : t("lab.contrastLow");
  contrastInfo.textContent = t("lab.contrast") + ": " + ratio.toFixed(2) + " : 1 — " + verdict;
  contrastInfo.className = good ? "status" : "status contrast-warning";
}

function updatePreview() {
  previewHeading.style.fontFamily = `"${headingSelect.value}", ${fontType(headingSelect.value)}`;
  previewBody.style.fontFamily = `"${bodySelect.value}", ${fontType(bodySelect.value)}`;
  previewHeading.textContent = headingTextInput.value;
  previewBody.textContent = bodyTextInput.value;

  previewBox.style.setProperty("--preview-bg", colorBgInput.value);
  previewBox.style.setProperty("--preview-text", colorTextInput.value);
  previewBox.style.setProperty("--preview-heading", colorHeadingInput.value);

  updateExport();
  updateContrastInfo();
}

function pickRandomFont() {
  const index = Math.floor(Math.random() * fonts.length);
  return fonts[index].name;
}

function randomPair() {
  headingSelect.value = pickRandomFont();
  bodySelect.value = pickRandomFont();
  updatePreview();
}

function renderPresets() {
  const mood = moodSelect.value;

  presetList.innerHTML = presetPairs.map(function (pair, index) {
    if (mood !== "all" && pair.mood !== mood) return "";
    return `
      <article class="card">
        <h3 style="font-family: '${pair.heading}', ${fontType(pair.heading)}">${pick(pair, "name")}</h3>
        <p style="font-family: '${pair.body}', ${fontType(pair.body)}">${pair.heading} + ${pair.body}</p>
        <p class="status">${tv(pair.mood)}</p>
        <button class="button" type="button" data-preset="${index}">${t("lab.apply")}</button>
      </article>
    `;
  }).join("");
}

function applyPreset(index) {
  const pair = presetPairs[index];
  headingSelect.value = pair.heading;
  bodySelect.value = pair.body;
  updatePreview();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function isKnownFont(name) {
  return fonts.some(function (font) {
    return font.name === name;
  });
}

function getSavedPairs() {
  const raw = localStorage.getItem("savedPairs");
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (error) {
    return [];
  }
}

function storePairs(pairs) {
  localStorage.setItem("savedPairs", JSON.stringify(pairs));
}

function savePair() {
  const pairs = getSavedPairs();
  pairs.push({
    heading: headingSelect.value,
    body: bodySelect.value,
    bg: colorBgInput.value,
    text: colorTextInput.value,
    headingColor: colorHeadingInput.value
  });
  storePairs(pairs);
  renderSavedPairs();
  saveMessage.textContent = t("lab.savedOk");
}

function deletePair(index) {
  const pairs = getSavedPairs();
  pairs.splice(index, 1);
  storePairs(pairs);
  saveMessage.textContent = "";
  renderSavedPairs();
}

function applySaved(index) {
  const pair = getSavedPairs()[index];
  if (!pair || !isKnownFont(pair.heading) || !isKnownFont(pair.body)) return;

  headingSelect.value = pair.heading;
  bodySelect.value = pair.body;
  if (isHexColor(pair.bg)) colorBgInput.value = pair.bg;
  if (isHexColor(pair.text)) colorTextInput.value = pair.text;
  if (isHexColor(pair.headingColor)) colorHeadingInput.value = pair.headingColor;

  updatePreview();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSavedPairs() {
  const pairs = getSavedPairs();

  if (pairs.length === 0) {
    savedList.innerHTML = `<p class='status'>${t("lab.noSaved")}</p>`;
    return;
  }

  savedList.innerHTML = pairs.map(function (pair, index) {
    if (!isKnownFont(pair.heading) || !isKnownFont(pair.body)) return "";

    // Цвета берём только если они выглядят как #rrggbb, иначе — значения по умолчанию
    const bg = isHexColor(pair.bg) ? pair.bg : "#ffffff";
    const text = isHexColor(pair.text) ? pair.text : "#222222";
    const headingColor = isHexColor(pair.headingColor) ? pair.headingColor : text;

    return `
      <article class="card saved-pair" style="background-color: ${bg}; color: ${text}">
        <h3 style="font-family: '${pair.heading}', ${fontType(pair.heading)}; color: ${headingColor}">${pair.heading}</h3>
        <p style="font-family: '${pair.body}', ${fontType(pair.body)}">${t("lab.bodyPrefix")}${pair.body}</p>
        <button class="button" type="button" data-apply="${index}">${t("lab.apply")}</button>
        <button class="button" type="button" data-index="${index}">${t("lab.delete")}</button>
      </article>
    `;
  }).join("");
}

function copyExport() {
  if (!navigator.clipboard) {
    copyMessage.textContent = t("lab.noClipboard");
    return;
  }

  navigator.clipboard.writeText(exportCode.textContent).then(function () {
    copyMessage.textContent = t("common.copied");
  }).catch(function () {
    copyMessage.textContent = t("lab.copyFail");
  });
}

// Скачивает готовый CSS-файл (шрифты подключаются строкой @import)
function downloadCss() {
  const text = `@import url("${buildFontUrl()}");\n\n` + buildCssRules();
  const blob = new Blob([text], { type: "text/css" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "font-pair.css";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

headingTextInput.value = t("lab.sampleHeading");
bodyTextInput.value = t("lab.sampleBody");

fillFontSelect(headingSelect, "Playfair Display");
fillFontSelect(bodySelect, "Inter");
fillMoodSelect();
renderPresets();
updatePreview();
renderSavedPairs();

headingSelect.addEventListener("change", updatePreview);
bodySelect.addEventListener("change", updatePreview);
headingTextInput.addEventListener("input", updatePreview);
bodyTextInput.addEventListener("input", updatePreview);
colorBgInput.addEventListener("input", updatePreview);
colorTextInput.addEventListener("input", updatePreview);
colorHeadingInput.addEventListener("input", updatePreview);
moodSelect.addEventListener("change", renderPresets);

document.getElementById("random-pair").addEventListener("click", randomPair);
document.getElementById("save-pair").addEventListener("click", savePair);
document.getElementById("copy-css").addEventListener("click", copyExport);
document.getElementById("download-css").addEventListener("click", downloadCss);

savedList.addEventListener("click", function (event) {
  const applyButton = event.target.closest("button[data-apply]");
  if (applyButton) {
    applySaved(Number(applyButton.dataset.apply));
    return;
  }

  const deleteButton = event.target.closest("button[data-index]");
  if (deleteButton) {
    deletePair(Number(deleteButton.dataset.index));
  }
});

presetList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-preset]");
  if (!button) return;
  applyPreset(Number(button.dataset.preset));
});