let palette = [];

// Перевод цвета из HSL (оттенок, насыщенность, яркость) в HEX-код
function hslToHex(h, s, l) {
  s = s / 100;
  l = l / 100;
  const a = s * Math.min(l, 1 - l);

  function channel(n) {
    const k = (n + h / 30) % 12;
    const value = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * value).toString(16).padStart(2, "0");
  }

  return "#" + channel(0) + channel(8) + channel(4);
}

// Создаёт 5 гармоничных цветов
function generateColors() {
  const baseHue = Math.floor(Math.random() * 360);
  const offsets = [0, 20, 40, 180, 200];
  const lightness = [22, 38, 55, 72, 90];
  const result = [];

  for (let i = 0; i < 5; i++) {
    const hue = (baseHue + offsets[i]) % 360;
    const saturation = 45 + Math.floor(Math.random() * 36);
    result.push(hslToHex(hue, saturation, lightness[i]));
  }

  return result;
}

// Выбирает тёмный или белый текст, чтобы он читался на цвете
function textColorFor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150 ? "#222222" : "#ffffff";
}

function newPalette() {
  const fresh = generateColors();

  if (palette.length === 0) {
    palette = fresh.map(function (hex) {
      return { hex: hex, locked: false };
    });
  } else {
    palette.forEach(function (item, index) {
      if (!item.locked) {
        item.hex = fresh[index];
      }
    });
  }

  renderPalette();
}

function renderPalette() {
  const container = document.getElementById("palette");
  if (!container) return;

  container.textContent = "";

  palette.forEach(function (item, index) {
    const swatch = document.createElement("div");
    swatch.className = "swatch";
    swatch.style.backgroundColor = item.hex;
    swatch.style.color = textColorFor(item.hex);

    const hex = document.createElement("span");
    hex.className = "hex";
    hex.textContent = item.hex.toUpperCase();

    const copyButton = document.createElement("button");
    copyButton.textContent = t("palette.copy");
    copyButton.dataset.copy = item.hex;

    const lockButton = document.createElement("button");
    lockButton.textContent = item.locked ? t("palette.locked") : t("palette.lock");
    lockButton.dataset.lock = index;

    swatch.appendChild(hex);
    swatch.appendChild(copyButton);
    swatch.appendChild(lockButton);
    container.appendChild(swatch);
  });

  updateExport();
}

function updateExport() {
  const output = document.getElementById("palette-css");
  if (!output) return;

  let text = ":root {\n";
  palette.forEach(function (item, index) {
    text += "  --color-" + (index + 1) + ": " + item.hex + ";\n";
  });
  text += "}";

  output.textContent = text;
}

function showMessage(text) {
  const message = document.getElementById("palette-message");
  if (message) message.textContent = text;
}

function copyToClipboard(text, successMessage) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function () {
      showMessage(successMessage);
    }).catch(function () {
      showMessage(t("palette.copyFail"));
    });
  } else {
    showMessage(t("palette.copyFail"));
  }
}

function setupPalette() {
  const container = document.getElementById("palette");
  const newButton = document.getElementById("new-palette");
  const copyCssButton = document.getElementById("copy-palette-css");
  if (!container || !newButton) return;

  newButton.addEventListener("click", newPalette);

  document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
      event.preventDefault();
      newPalette();
    }
  });

  container.addEventListener("click", function (event) {
    const lockButton = event.target.closest("button[data-lock]");
    if (lockButton) {
      const index = Number(lockButton.dataset.lock);
      palette[index].locked = !palette[index].locked;
      renderPalette();
      return;
    }

    const copyButton = event.target.closest("button[data-copy]");
    if (copyButton) {
      copyToClipboard(copyButton.dataset.copy.toUpperCase(), t("palette.copied"));
    }
  });

  if (copyCssButton) {
    copyCssButton.addEventListener("click", function () {
      copyToClipboard(document.getElementById("palette-css").textContent, t("palette.cssCopied"));
    });
  }

  newPalette();
}

setupPalette();