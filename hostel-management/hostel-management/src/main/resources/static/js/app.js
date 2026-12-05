const API = '/api/v1/hostel-students';
let TOTAL = 0, deleteId = null;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const modal = id => bootstrap.Modal.getOrCreateInstance($(id));
const alertBox = (id, msg) => { $(id).innerHTML = msg ? `<div class="alert alert-danger py-2">${esc(msg)}</div>` : ''; };

// each screen has its own address
const PATHS = {home: '/dashboard', addSec: '/add-student', viewSec: '/students', reportSec: '/reports'};
// re-read room occupancy from the database so every drop-down shows the live count, e.g. C101 (3/3)
function refreshRooms() {
  loadRooms('r2_room', $('r2_room').value, true);
  if (!$('addSec').classList.contains('d-none')) loadRooms('a_room', $('a_room').value);
}
function show(id, push = true) {
  ['home', 'addSec', 'viewSec', 'reportSec'].forEach(s => $(s).classList.add('d-none'));
  $(id).classList.remove('d-none');
  if (id === 'home') loadStats();
  if (id === 'reportSec' || id === 'addSec') refreshRooms();
  if (push && location.pathname !== PATHS[id]) history.pushState({}, '', PATHS[id]);
}
function route() {                       // open the screen that matches the address
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/add-student') openAdd(false);
  else if (path === '/students') { show('viewSec', false); loadAll(); }
  else if (path === '/reports') show('reportSec', false);
  else {
    show('home', false);
    if (path === '/' || path === '/index.html') history.replaceState({}, '', '/dashboard');
  }
}
window.addEventListener('popstate', route);

// fetch wrapper: handles 204 No Content and JSON error messages
async function api(url, opts) {
  const res = await fetch(url, Object.assign({cache: 'no-store'}, opts));   // never reuse an old answer: room counts must be live
  if (!res.ok) {
    let m = 'Something went wrong';
    try { m = (await res.json()).message || m; } catch (e) {}
    throw new Error(m);
  }
  return res.status === 204 ? null : res.json();
}
// today's date in the user's own time zone (toISOString() uses UTC and can show yesterday)
const todayLocal = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const jsonOpts = (method, body) => ({method, headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)});

/* ---------- dashboard statistics (live from the database) ---------- */
function countUp(el, to, fmt) {
  const from = Number(el.dataset.v || 0), t0 = performance.now();
  el.dataset.v = to;
  (function tick(t) {
    const k = Math.min((t - t0) / 600, 1), v = from + (to - from) * (1 - Math.pow(1 - k, 3));
    el.textContent = fmt(v);
    if (k < 1) requestAnimationFrame(tick);
  })(t0);
}
async function loadStats() {
  try {
    const [list, rooms] = await Promise.all([api(API), api(API + '/rooms')]);
    const beds = rooms.reduce((n, r) => n + r.capacity, 0);
    const pending = list.reduce((n, x) => n + Number(x.pendingFees), 0);
    countUp($('st_students'), list.length, v => Math.round(v));
    countUp($('st_rooms'), rooms.filter(r => r.occupied > 0).length, v => Math.round(v));
    countUp($('st_beds'), Math.max(beds - list.length, 0), v => Math.round(v));
    countUp($('st_pending'), pending, v => money(v).replace(/\.00$/, ''));
  } catch (e) { /* statistics are optional */ }
}

/* ---------- init ---------- */
async function loadTotal() {
  for (let i = 0; i < 3 && !TOTAL; i++) {          // retry, so one failed request can never leave the total at 0
    try { TOTAL = Number((await api(API + '/total-fees')).totalFees) || 0; } catch (e) {}
  }
  if (TOTAL) { $('r1_amt').max = TOTAL; $('a_paid').max = TOTAL; }   // pending/paid can never be more than the total fees
  return TOTAL;
}
const init = loadTotal;

/* past dates are disabled: the earliest selectable date is the real current date (refreshed on open, focus/click, every minute and on save).
   On Edit, a student's existing (older) date stays valid so other fields can still be updated. */
const refreshDateMax = () => {
  $('a_date').min = todayLocal();
  const orig = $('e_date').dataset.orig || '';
  $('e_date').min = (orig && orig < todayLocal()) ? orig : todayLocal();
};
['a_date', 'e_date'].forEach(id => ['focus', 'click', 'input'].forEach(ev => $(id).addEventListener(ev, refreshDateMax)));
setInterval(refreshDateMax, 60000);
refreshDateMax();

/* student name: ONLY English letters (a-z, A-Z) and single spaces.
   Anything else is blocked while typing (keypress / beforeinput), and removed if pasted or dropped (input) - so it never appears, not even at the end. */
const BAD_NAME_CHARS = /[^A-Za-z ]/g;
document.querySelectorAll('.name-only').forEach(inp => {
  inp.addEventListener('keypress', e => {                       // block the key before it is typed
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!/^[A-Za-z ]$/.test(e.key)) e.preventDefault();
    else if (e.key === ' ' && (inp.selectionStart === 0 || inp.value.slice(0, inp.selectionStart).endsWith(' '))) e.preventDefault();   // no leading / double space
  });
  inp.addEventListener('beforeinput', e => {                    // mobile keyboards, paste, drop
    if (e.data && BAD_NAME_CHARS.test(e.data)) e.preventDefault();
    BAD_NAME_CHARS.lastIndex = 0;
  });
  inp.addEventListener('input', () => {                         // final clean-up (paste of mixed text etc.)
    inp.value = inp.value.replace(BAD_NAME_CHARS, '').replace(/^ +/, '').replace(/ {2,}/g, ' ');
  });
});


/* pending = total - paid (live preview; the server recalculates on save) */
function calc(p) {
  const paid = $(p + '_paid').value === '' ? 0 : Number($(p + '_paid').value);
  $(p + '_pend').value = money(Math.max(TOTAL - paid, 0));
}

/* ---------- table ---------- */
function table(list, actions) {
  if (!list.length) return '<div class="text-muted mt-3">No records found.</div>';
  let h = `<div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr>
    <th>ID</th><th>Name</th><th>Room</th><th>Admission</th><th>Total</th><th>Paid</th><th>Pending</th>${actions ? '<th>Actions</th>' : ''}</tr></thead><tbody>`;
  list.forEach(s => {
    const pend = Number(s.pendingFees);
    h += `<tr><td><span class="id-badge">#${s.studentId}</span></td>
      <td class="nowrap"><div class="d-flex align-items-center gap-2"><span class="avatar">${esc((s.studentName.trim()[0] || '?').toUpperCase())}</span>${esc(s.studentName)}</div></td>
      <td><span class="room-chip"><i class="bi bi-door-open"></i> ${esc(s.roomNumber)}</span></td>
      <td class="nowrap">${s.admissionDate}</td><td>${money(s.totalFees)}</td><td>${money(s.feesPaid)}</td>
      <td><span class="badge rounded-pill ${pend > 0 ? 'text-bg-danger' : 'text-bg-success'}">${pend > 0 ? money(pend) : 'Cleared'}</span></td>`;
    if (actions) h += `<td class="text-nowrap"><button class="btn btn-sm btn-outline-primary" onclick="editStudent(${s.studentId})"><i class="bi bi-pencil-square"></i></button>
      <button class="btn btn-sm btn-outline-danger" onclick="confirmDelete(${s.studentId})"><i class="bi bi-trash"></i></button></td>`;
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}
const result = l => `<div class="count">${l.length} student(s) found</div>` + table(l, false);

/* ---------- ADD ---------- */
async function openAdd(push = true) {
  show('addSec', push);
  refreshDateMax();                                    // past dates are disabled in the calendar
  if (!$('a_date').value) $('a_date').value = todayLocal();
  if (!TOTAL) await loadTotal();                       // make sure the fixed total (50,000) is known
  $('a_total').value = money(TOTAL);
  $('a_paid').max = TOTAL;
  calc('a'); alertBox('a_alert', '');
  loadNextId();
  loadRooms('a_room');
}

// room drop-down: A101 (0/3) ... grouped by block, full rooms are disabled
async function loadRooms(selId, current = '', allowFull = false) {
  const sel = $(selId);
  try {
    const rooms = await api(API + '/rooms');
    let h = `<option value="" ${allowFull ? '' : 'disabled'} ${current ? '' : 'selected'}>Select a room</option>`;
    let block = '';
    rooms.forEach(r => {
      const b = r.roomNumber.charAt(0);
      if (b !== block) { if (block) h += '</optgroup>'; h += `<optgroup label="Block ${esc(b)}">`; block = b; }
      const mine = r.roomNumber === current;           // the student's own room stays selectable
      const full = r.full && !mine && !allowFull;
      h += `<option value="${esc(r.roomNumber)}" ${full ? 'disabled' : ''} ${mine ? 'selected' : ''}>`
         + `${esc(r.roomNumber)} (${r.occupied}/${r.capacity})${r.full ? ' - Full' : ''}</option>`;
    });
    if (block) h += '</optgroup>';
    if (current && !rooms.some(r => r.roomNumber === current)) {
      h += `<option value="${esc(current)}" selected>${esc(current)} (current room)</option>`;
    }
    sel.innerHTML = h;
  } catch (e) { sel.innerHTML = '<option value="" disabled selected>Could not load rooms</option>'; }
}

// primary key that the database will give to the next student
async function loadNextId() {
  try { $('a_id').value = '#' + (await api(API + '/next-id')).nextId; }
  catch (e) { $('a_id').value = 'Auto generated'; }
}
$('addForm').addEventListener('submit', async e => {
  e.preventDefault();
  refreshDateMax();
  const f = e.target; f.classList.add('was-validated');
  if (!f.checkValidity()) return;
  alertBox('a_alert', '');
  try {
    const saved = await api(API, jsonOpts('POST', {
      studentName: $('a_name').value.trim(), roomNumber: $('a_room').value,
      admissionDate: $('a_date').value, feesPaid: Number($('a_paid').value)}));
    f.reset(); f.classList.remove('was-validated');
    refreshRooms();                            // refresh counts everywhere, e.g. A101 (1/3)
    api(API + '/rooms').then(rs => { const r = rs.find(x => x.roomNumber === saved.roomNumber); $('saved_room').textContent = r ? `${r.roomNumber} (${r.occupied}/${r.capacity})` : saved.roomNumber; });
    $('a_date').value = todayLocal();
    if (Number(saved.totalFees)) TOTAL = Number(saved.totalFees);   // the server's total is the truth
    $('a_total').value = money(TOTAL);          // reset() clears the read-only box, so fill it again
    calc('a'); loadNextId();
    $('a_alert').innerHTML = `<div class="alert alert-success py-2">✅ Student saved &mdash; generated Student ID: <b>#${saved.studentId}</b></div>`;
    $('saved_id').textContent = '#' + saved.studentId;
    $('saved_pend').textContent = money(saved.pendingFees);
    modal('savedModal').show();
  } catch (err) { alertBox('a_alert', err.message); }
});

/* ---------- VIEW ---------- */
async function loadAll() {
  try { $('v_table').innerHTML = table(await api(API), true); }
  catch (e) { $('v_table').innerHTML = `<div class="alert alert-danger">${esc(e.message)}</div>`; }
}

/* ---------- DELETE (confirmation popup) ---------- */
function confirmDelete(id) { deleteId = id; $('del_id').textContent = '#' + id; modal('deleteModal').show(); }
async function doDelete() {
  try { await api(API + '/' + deleteId, {method: 'DELETE'}); modal('deleteModal').hide(); loadAll(); refreshRooms(); }
  catch (e) { alert(e.message); }
}

/* ---------- EDIT (ID locked) ---------- */
async function editStudent(id) {
  try {
    const s = await api(API + '/' + id);
    $('editForm').classList.remove('was-validated'); alertBox('e_alert', '');
    $('e_id').value = '#' + s.studentId; $('editForm').dataset.id = s.studentId;
    $('e_name').value = s.studentName; $('e_date').dataset.orig = s.admissionDate; refreshDateMax(); $('e_date').value = s.admissionDate;
    $('e_total').value = money(TOTAL); $('e_paid').value = s.feesPaid; $('e_paid').max = TOTAL;
    await loadRooms('e_room', s.roomNumber);
    calc('e'); modal('editModal').show();
  } catch (e) { alert(e.message); }
}
$('editForm').addEventListener('submit', async e => {
  e.preventDefault();
  refreshDateMax();
  const f = e.target; f.classList.add('was-validated');
  if (!f.checkValidity()) return;
  try {
    await api(API + '/' + f.dataset.id, jsonOpts('PUT', {
      studentName: $('e_name').value.trim(), roomNumber: $('e_room').value,
      admissionDate: $('e_date').value, feesPaid: Number($('e_paid').value)}));
    modal('editModal').hide(); loadAll(); refreshRooms();
  } catch (err) { alertBox('e_alert', err.message); }
});

/* ---------- REPORTS: Show opens a separate results page ---------- */
function goReport(formId, path, buildParams) {
  $(formId).addEventListener('submit', e => {
    e.preventDefault();
    location.href = path + '?' + buildParams();
  });
}
goReport('r1_form', '/reports/pending-fees', () => new URLSearchParams({amount: $('r1_amt').value}));
goReport('r2_form', '/reports/room', () => new URLSearchParams({roomNo: $('r2_room').value.trim()}));
goReport('r3_form', '/reports/admissions', () => new URLSearchParams({start: $('r3_s').value, end: $('r3_e').value}));

loadRooms('r2_room', '', true);   // Report 2: pick the room from the list (refreshed again whenever the screen opens)
init().then(route);
