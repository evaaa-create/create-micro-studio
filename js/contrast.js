// Переводит "#rrggbb" в числа красного, зелёного, синего (0–255)
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

// Яркость одного канала по формуле WCAG
function channelValue(value) {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

// Яркость цвета: зелёный глаз видит ярче всего, синий слабее всего
function luminance(hex) {
  const rgb = hexToRgb(hex);
  return 0.2126 * channelValue(rgb.r) + 0.7152 * channelValue(rgb.g) + 0.0722 * channelValue(rgb.b);
}

// Контраст: от 1 (одинаковые цвета) до 21 (чёрный на белом)
function contrastRatio(hex1, hex2) {
  const l1 = luminance(hex1);
  const l2 = luminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const contrastChecks = [
  { key: "contrast.aaNormal", min: 4.5 },
  { key: "contrast.aaLarge", min: 3 },
  { key: "contrast.aaaNormal", min: 7 },
  { key: "contrast.aaaLarge", min: 4.5 }
];

function updateContrast() {
  const fg = document.getElementById("c-fg").value;
  const bg = document.getElementById("c-bg").value;

  const preview = document.getElementById("contrast-preview");
  preview.style.color = fg;
  preview.style.backgroundColor = bg;

  const ratio = contrastRatio(fg, bg);
  document.getElementById("contrast-ratio").textContent =
    t("contrast.ratio") + ": " + ratio.toFixed(2) + " : 1";

  const list = document.getElementById("contrast-results");
  list.textContent = "";

  contrastChecks.forEach(function (check) {
    const passed = ratio >= check.min;
    const item = document.createElement("li");
    item.className = passed ? "pass" : "fail";
    item.textContent = (passed ? "✓ " : "✗ ") + t(check.key) + ": " +
      (passed ? t("contrast.pass") : t("contrast.fail"));
    list.appendChild(item);
  });
}

function setupContrast() {
  const fg = document.getElementById("c-fg");
  const bg = document.getElementById("c-bg");
  const swap = document.getElementById("c-swap");
  if (!fg || !bg || !swap) return;

  fg.addEventListener("input", updateContrast);
  bg.addEventListener("input", updateContrast);

  swap.addEventListener("click", function () {
    const temp = fg.value;
    fg.value = bg.value;
    bg.value = temp;
    updateContrast();
  });

  updateContrast();
}

setupContrast();