function createLinkButton(url, text) {
  const link = document.createElement("a");
  link.className = "button";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = text;
  return link;
}

function setupMembership() {
  const area = document.getElementById("membership-links");
  if (!area) return;

  if (siteLinks.waitlist) {
    area.appendChild(createLinkButton(siteLinks.waitlist, t("membership.join")));
  } else {
    const message = document.createElement("p");
    message.textContent = t("membership.noLink");
    area.appendChild(message);
  }

  if (siteLinks.telegram) {
    area.appendChild(createLinkButton(siteLinks.telegram, t("membership.telegram")));
  }
}

setupMembership();