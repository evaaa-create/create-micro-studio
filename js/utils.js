// Копирует текст в буфер. Возвращает обещание: true (получилось) или false (нет).
function copyTextToClipboard(text) {
  if (!navigator.clipboard) {
    return Promise.resolve(false);
  }
  return navigator.clipboard.writeText(text)
    .then(function () { return true; })
    .catch(function () { return false; });
}