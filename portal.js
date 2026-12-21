const $ = id => document.getElementById(id);
const key = 'campus-it-demo-v1';
let tickets = [];
try {
  tickets = JSON.parse(localStorage.getItem(key) || '[]');
} catch {
  $('saved').textContent = 'Browser storage unavailable.';
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function show(id) {
  document.querySelector('dialog[open]')?.close();
  if (id === 'tickets') renderTickets();
  $(id).showModal();
  $(id).scrollTop = 0;
}

document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => show(button.dataset.open);
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
});

function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
    tickets = next;
    return true;
  } catch {
    alert('Unable to save changes. Check your browser storage settings.');
    return false;
  }
}

$('example').onclick = () => {
  if (($('device').value || $('details').value) && !confirm('Replace this draft with the printer example?')) return;
  $('device').value = 'D203';
  $('issue').value = 'Printer';
  $('details').value = 'At 10:15 am the printer displayed “Paper jam”. Paper is stuck in the main tray.';
  $('details').setCustomValidity('');
};
$('details').oninput = () => $('details').setCustomValidity('');
$('request').onsubmit = event => {
  event.preventDefault();
  const text = $('details').value.trim();
  if (!text) {
    $('details').setCustomValidity('Enter a description.');
    $('details').reportValidity();
    return;
  }
  const ticket = {
    id: Date.now(), device: $('device').value.toUpperCase(),
    type: $('issue').value, text
  };
  if (save([ticket, ...tickets])) {
    $('request').reset();
    show('tickets');
  }
};

function renderTickets() {
  const list = $('saved');
  list.replaceChildren();
  if (!tickets.length) list.append(element('p', 'No tickets saved yet.'));
  for (const t of tickets) {
    const card = document.createElement('article');
    const subject = 'Lab A - ' + t.device + ' - ' + t.type;
    const message = subject + '\n' + t.text;
    const actions = document.createElement('div');
    actions.className = 'actions';
    const email = element('a', 'Open email draft');
    email.href = 'mailto:helpdesk@example.org?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(message);
    const copy = element('button', 'Copy report');
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(message);
        copy.textContent = 'Copied';
      } catch {
        const box = document.createElement('textarea');
        box.readOnly = true;
        box.value = message;
        card.append(box);
        box.select();
        copy.textContent = 'Copy selected text';
      }
    };
    const remove = element('button', 'Delete');
    remove.onclick = () => {
      if (confirm('Delete this local demo ticket?') && save(tickets.filter(item => item.id !== t.id))) renderTickets();
    };
    for (const action of [email, copy, remove]) {
      action.className = 'link';
      actions.append(action);
    }
    card.append(element('strong', t.device + ' · ' + t.type),
      element('p', new Date(t.id).toLocaleString() + '\n' + t.text), actions);
    list.append(card);
  }
}

// The supplied CSV contains four simple fields without quoted commas.
async function loadDevices() {
  const list = $('inventory');
  try {
    const response = await fetch('devices_clean.csv');
    if (!response.ok) throw Error();
    const devices = (await response.text()).trim().split(/\r?\n/).slice(1).map(row => row.split(','));
    function filter() {
      list.replaceChildren();
      const term = $('search').value.trim().toLowerCase();
      for (const [id, type, status] of devices) {
        if (!(id + ' ' + type).toLowerCase().includes(term)) continue;
        if ($('status').value !== 'All' && $('status').value !== status) continue;
        const row = element('button', id + ' · ' + type);
        const state = element('small', status);
        state.dataset.status = status;
        row.append(state, element('span', '›'));
        row.onclick = () => {
          if ($('details').value && $('device').value !== id && !confirm('Use the existing description for ' + id + '?')) return;
          $('device').value = id;
          $('issue').value = type === 'Router' ? 'Wi-Fi' : type === 'Printer' ? 'Printer' : 'Computer';
          show('report');
          $('details').focus();
        };
        list.append(row);
      }
      if (!list.childElementCount) list.append(element('p', 'No matching devices. Try another ID or status.'));
    }
    $('search').oninput = $('status').onchange = filter;
    filter();
  } catch {
    list.textContent = 'Start the local web server and check that devices_clean.csv is available.';
  }
}
loadDevices();

// Match the Python estimator, including its low-space threshold.
$('estimate').oninput = () => $('result').textContent = '';
$('estimate').onsubmit = event => {
  event.preventDefault();
  const sizes = $('sizes').value.split(',').map(Number);
  const capacity = Number($('space').value) * 1024;
  const speed = Number($('speed').value);
  const total = sizes.reduce((sum, size) => sum + size, 0);
  const seconds = total * 8 / speed;
  if (![...sizes, capacity, speed, seconds].every(n => n > 0 && Number.isFinite(n))) {
    $('result').textContent = 'Use positive numbers for every file, free space and speed.';
    return;
  }
  const remaining = capacity - total;
  const parts = [];
  const rounded = Math.round(seconds * 100) / 100;
  if (rounded >= 3600) parts.push(Math.floor(rounded / 3600) + 'h');
  if (rounded >= 60) {
    if (Math.floor(rounded / 60) % 60) parts.push(Math.floor(rounded / 60) % 60 + 'm');
    const rest = Number((rounded % 60).toFixed(2));
    if (rest) parts.push(rest + 's');
  }
  const duration = parts.length ? ' (' + parts.join(' ') + ')' : '';
  let result = total.toFixed(2) + ' MB · ' + seconds.toFixed(2) + ' seconds' + duration;
  if (remaining < 0) result += '\nDoes not fit. You need ' + (-remaining).toFixed(2) + ' MB more.';
  else {
    result += '\nBackup fits. ' + remaining.toFixed(2) + ' MB will remain.';
    if (remaining < capacity * 0.1) result += '\nLow space — less than 10% will remain.';
  }
  $('result').textContent = result;
};
