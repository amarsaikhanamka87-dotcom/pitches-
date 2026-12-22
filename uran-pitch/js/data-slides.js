// Writes the figures from window.PITCH_DATA into every [data-field] slot; count-up.js then animates them.
(() => {
  const data = window.PITCH_DATA;
  if (!data) return;

  const valueAt = (path) => path.split('.').reduce((node, key) => (node == null ? null : node[key]), data);

  document.querySelectorAll('[data-field]').forEach((slot) => {
    const value = Number(valueAt(slot.dataset.field));
    const number = document.createElement('span');
    number.dataset.count = String(value);
    if (value >= 1000) number.dataset.comma = '';
    number.textContent = value.toLocaleString('en-US');
    slot.replaceChildren(number);
  });
})();
