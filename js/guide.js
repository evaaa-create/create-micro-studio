function renderGuide() {
  const list = document.getElementById("guide-steps");
  if (!list) return;

  guideSteps.forEach(function (step) {
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.textContent = pick(step, "title");

    const text = document.createElement("p");
    text.textContent = pick(step, "text");

    item.appendChild(title);
    item.appendChild(text);
    list.appendChild(item);
  });
}

renderGuide();