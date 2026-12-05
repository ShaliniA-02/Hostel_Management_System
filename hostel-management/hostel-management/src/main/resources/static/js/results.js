const API = '/api/v1/hostel-students';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});

const q = new URLSearchParams(location.search);
const reports = {
  pending:    {title: 'Pending Fees Report',   path: '/reports/pending-fees', keys: ['amount'],
               chips: () => [`Pending fees > ${money(q.get('amount') || 0)}`]},
  room:       {title: 'Room Occupants Report', path: '/reports/room',         keys: ['roomNo'],
               chips: () => [`Room ${q.get('roomNo')}`]},
  admissions: {title: 'Admissions Report',     path: '/reports/admissions',   keys: ['start', 'end'],
               chips: () => [`From ${q.get('start')}`, `To ${q.get('end')}`]}
};

function table(list) {
  if (!list.length) return '<div class="text-muted mt-3">No records found.</div>';
  let h = `<div class="table-responsive"><table class="table table-hover align-middle mb-0"><thead><tr>
    <th>ID</th><th>Name</th><th>Room</th><th>Admission</th><th>Total</th><th>Paid</th><th>Pending</th></tr></thead><tbody>`;
  list.forEach(s => {
    const pend = Number(s.pendingFees);
    h += `<tr><td><span class="id-badge">#${s.studentId}</span></td>
      <td class="nowrap"><div class="d-flex align-items-center gap-2"><span class="avatar">${esc((s.studentName.trim()[0] || '?').toUpperCase())}</span>${esc(s.studentName)}</div></td>
      <td><span class="room-chip"><i class="bi bi-door-open"></i> ${esc(s.roomNumber)}</span></td>
      <td class="nowrap">${s.admissionDate}</td><td>${money(s.totalFees)}</td><td>${money(s.feesPaid)}</td>
      <td><span class="badge rounded-pill ${pend > 0 ? 'text-bg-danger' : 'text-bg-success'}">${pend > 0 ? money(pend) : 'Cleared'}</span></td></tr>`;
  });
  return h + '</tbody></table></div>';
}

(async function () {
  const byPath = {'pending-fees': 'pending', 'room': 'room', 'admissions': 'admissions'};
  const r = reports[byPath[location.pathname.split('/').pop()] || q.get('type')];
  if (!r) { $('rp_out').innerHTML = '<div class="alert alert-danger">Unknown report. Please go back and choose a report.</div>'; return; }
  $('rp_title').textContent = r.title;
  document.title = r.title + ' - Hostel Management System';
  $('rp_filters').innerHTML = r.chips().map(c => `<span class="chip">${esc(c)}</span>`).join('');

  const params = new URLSearchParams();
  r.keys.forEach(k => { if (q.get(k)) params.set(k, q.get(k)); });   // send only the filters that were filled in
  try {
    const res = await fetch(API + r.path + '?' + params);
    if (!res.ok) {
      let m = 'Something went wrong';
      try { m = (await res.json()).message || m; } catch (e) {}
      throw new Error(m);
    }
    const list = await res.json();
    $('rp_out').className = '';
    $('rp_out').innerHTML = `<div class="count">${list.length} student(s) found</div>` + table(list);
  } catch (e) {
    $('rp_out').innerHTML = `<div class="alert alert-danger">${esc(e.message)}</div>`;
  }
})();
