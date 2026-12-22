// Draws the dashboard and social slides from window.PITCH_DATA. A missing value is shown as [DATA REQUIRED], never guessed.
(() => {
  const data = window.PITCH_DATA;
  if (!data) return;
  const ROLE_COLORS = { designer: '#6b1d26', tailor: '#b3332b', student: '#e08a72', hobbyist: '#b8925a', other: '#8a7b6e' };

  const valueAt = (path) => path.split('.').reduce((node, key) => (node == null ? null : node[key]), data);
  const isMissing = (value) => value === null || value === undefined || value === '';

  function needPill() {
    const pill = document.createElement('span');
    pill.className = 'need';
    pill.textContent = '[DATA REQUIRED]';
    return pill;
  }

  function countingNumber(value) {
    const number = document.createElement('span');
    number.dataset.count = String(value);
    if (value >= 1000) number.dataset.comma = '';
    number.textContent = value.toLocaleString('en-US');
    return number;
  }

  function fillNumbers() {
    document.querySelectorAll('[data-field]').forEach((slot) => {
      const value = valueAt(slot.dataset.field);
      slot.replaceChildren(isMissing(value) ? needPill() : countingNumber(Number(value)));
    });
    document.querySelectorAll('[data-text]').forEach((slot) => {
      const value = valueAt(slot.dataset.text);
      slot.replaceChildren(isMissing(value) ? needPill() : document.createTextNode(String(value)));
    });
  }

  function fillRoles() {
    const donut = document.getElementById('roles-donut');
    if (!donut) return;
    const roles = data.dashboard.roles;
    const known = Object.values(roles).every((people) => !isMissing(people));
    const base = Number(data.dashboard.rolesAnswered) || Object.values(roles).reduce((sum, people) => sum + (Number(people) || 0), 0);
    if (!known || !base) {
      donut.classList.add('empty');
      return;
    }
    let turned = 0;
    const stops = Object.entries(roles).map(([role, people]) => {
      const share = (people / base) * 100;
      const stop = `${ROLE_COLORS[role]} ${turned}% ${turned + share}%`;
      turned += share;
      return stop;
    });
    donut.style.background = `conic-gradient(${stops.join(', ')})`;
    document.querySelectorAll('[data-role]').forEach((row) => {
      row.querySelector('.pct').textContent = `${Math.round((roles[row.dataset.role] / base) * 100)}%`;
    });
  }

  // Bars sized against the largest value in their group; the number sits beside the bar.
  function fillBars(selector, attribute, values) {
    const rows = Array.from(document.querySelectorAll(selector));
    const numbers = rows.map((row) => values[row.dataset[attribute]]);
    const largest = Math.max(1, ...numbers.filter((value) => !isMissing(value)).map(Number));
    rows.forEach((row, index) => {
      const value = numbers[index];
      const count = row.querySelector('.n');
      if (isMissing(value)) {
        row.classList.add('empty');
        count.replaceChildren(needPill());
        return;
      }
      row.querySelector('.fill').style.setProperty('--w', `${(Number(value) / largest) * 100}%`);
      count.replaceChildren(countingNumber(Number(value)));
    });
  }

  function fillSocialFlags() {
    document.querySelectorAll('[data-paid]').forEach((slot) => {
      const paid = data.social[slot.dataset.paid].paid;
      slot.replaceChildren(isMissing(paid) ? needPill() : document.createTextNode(paid ? 'Төлбөртэй' : 'Органик'));
    });
    document.querySelectorAll('[data-check]').forEach((slot) => {
      slot.hidden = Boolean(data.social[slot.dataset.check].checked);
    });
  }

  fillNumbers();
  fillRoles();
  fillBars('[data-stage]', 'stage', data.dashboard.funnel);
  fillBars('[data-source]', 'source', data.dashboard.sources);
  fillSocialFlags();
})();
