document.addEventListener('DOMContentLoaded', () => {
  const nf = new Intl.NumberFormat();
  // Load API functions
  // Assumes api.js is loaded before this script
  let rooms = [];
  let bookings = [];


  const navRooms = document.getElementById('navRoomsCount');
  const navBookings = document.getElementById('navBookingsCount');
  const tbody = document.querySelector('#bookingsTable tbody');

  // Fetch and render dashboard stats and bookings from backend
  async function loadDashboard() {
    try {
      // Fetch rooms and bookings from backend
      const [roomsRes, bookingsRes] = await Promise.all([
        getRooms(),
        getBookings()
      ]);
      rooms = Array.isArray(roomsRes.data) ? roomsRes.data : [];
      bookings = Array.isArray(bookingsRes.data) ? bookingsRes.data : [];

      // Stats
      const totalRooms = rooms.length;
      const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
      setText('totalRooms', nf.format(totalRooms));
      setText('occupiedRooms', nf.format(occupiedRooms));
      if(navRooms) navRooms.textContent = nf.format(totalRooms);

      // Bookings-based values
      const today = new Date().toISOString().slice(0,10);
      const checkinsToday = bookings.filter(b => b.checkin === today).length;
      const totalRevenue = bookings.reduce((s, b) => s + (Number(b.amount) || 0), 0);
      const nfINR = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
      setText('checkinsToday', nf.format(checkinsToday));
      setText('revenue', nfINR.format(totalRevenue));
      if(navBookings) navBookings.textContent = nf.format(bookings.length);

      // Render bookings table
      renderRows(bookings);
    } catch (e) {
      // fallback: show 0s
      setText('totalRooms', '0');
      setText('occupiedRooms', '0');
      setText('checkinsToday', '0');
      setText('revenue', '₹0');
      if(navRooms) navRooms.textContent = '0';
      if(navBookings) navBookings.textContent = '0';
      tbody.innerHTML = '<tr><td colspan="7">Unable to load data from server.</td></tr>';
    }
  }

  function renderRows(list){
    tbody.innerHTML = '';
    list.forEach(b => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td data-label="ID">${escapeHtml(b.id)}</td>
        <td data-label="Guest">${escapeHtml(b.guest || b.name || '')}<br/><small>${escapeHtml(b.email || '')}</small></td>
        <td data-label="Room">${escapeHtml(b.room)}</td>
        <td data-label="Check-in">${formatDate(b.checkin)}</td>
        <td data-label="Check-out">${formatDate(b.checkout)}</td>
        <td data-label="Status"><span class="status ${statusClass(b.status)}">${escapeHtml(b.status)}</span></td>
        <td data-label="Amount" class="amount">$${Number(b.amount).toFixed(2)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Initial load
  loadDashboard();

  // Search/filter
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if(!q){ renderRows(bookings); return }
    const filtered = bookings.filter(b => (
      (b.guest || b.name || '').toLowerCase().includes(q) ||
      (b.email||'').toLowerCase().includes(q) ||
      String(b.room).toLowerCase().includes(q) ||
      (b.status||'').toLowerCase().includes(q) ||
      (b.id||'').toLowerCase().includes(q)
    ));
    renderRows(filtered);
  });

  // Topbar search (mirrors the bottom search)
  const searchTop = document.getElementById('searchTop');
  if(searchTop){
    searchTop.addEventListener('input', (e)=>{
      const q = e.target.value.trim().toLowerCase();
      // keep the bottom search in sync visually
      const s2 = document.getElementById('searchInput'); if(s2) s2.value = e.target.value;
      if(!q){ renderRows(bookings); return }
      const filtered = bookings.filter(b => (
        (b.guest || b.name || '').toLowerCase().includes(q) ||
        (b.email||'').toLowerCase().includes(q) ||
        String(b.room).toLowerCase().includes(q) ||
        (b.status||'').toLowerCase().includes(q) ||
        (b.id||'').toLowerCase().includes(q)
      ));
      renderRows(filtered);
    });
  }
  // Listen for header-wide search events
  window.addEventListener('header:search', (e)=>{
    const qraw = (e && e.detail && typeof e.detail.query === 'string') ? e.detail.query : '';
    const q = qraw.trim().toLowerCase();
    const s2 = document.getElementById('searchInput'); if(s2) s2.value = qraw;
    if(!q){ renderRows(bookings); return }
    const filtered = bookings.filter(b => (
      (b.guest || b.name || '').toLowerCase().includes(q) ||
      (b.email||'').toLowerCase().includes(q) ||
      String(b.room).toLowerCase().includes(q) ||
      (b.status||'').toLowerCase().includes(q) ||
      (b.id||'').toLowerCase().includes(q)
    ));
    renderRows(filtered);
  });

  // Sidebar toggle for small screens — also toggle light-theme for contrast-aware hotel name
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('sidebarToggle');
  if(toggle && sidebar){
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      sidebar.classList.toggle('light-theme');
    });
  }

  // Notifications button (toggle simple panel)
  // Notifications: handled by shared `header.js`. Listen for header notification clicks and open modals here.
  window.addEventListener('header:notification:click', (e)=>{
    const n = (e && e.detail) ? e.detail : null;
    if(!n) return;
    if(n.bookingId){
      openBookingModal(n.bookingId);
    } else {
      openNotificationModal(n);
    }
  });

  // Modal helpers
  const notifModal = document.getElementById('notifModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalOk = document.getElementById('modalOk');
  function openModal(html){ if(!notifModal) return; modalBody.innerHTML = html; notifModal.classList.add('open'); notifModal.setAttribute('aria-hidden','false'); }
  function closeModal(){ if(!notifModal) return; notifModal.classList.remove('open'); notifModal.setAttribute('aria-hidden','true'); }
  if(modalClose) modalClose.addEventListener('click', closeModal);
  if(modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if(modalOk) modalOk.addEventListener('click', closeModal);

  function openNotificationModal(n){
    openModal(`<p>${escapeHtml(n.text)}</p><p class="time">${escapeHtml(n.time)}</p>`);
  }

  function openBookingModal(bookingId){
    const booking = bookings.find(b => b.id === bookingId || b.id === bookingId.replace(/^#/,''));
    let html = '';
    if(booking){
      html = `
        <h4>Booking ${escapeHtml(booking.id)}</h4>
        <p><strong>Guest:</strong> ${escapeHtml(booking.guest || booking.name || '')}</p>
        <p><strong>Room:</strong> ${escapeHtml(booking.room)}</p>
        <p><strong>Check-in:</strong> ${formatDate(booking.checkin)}</p>
        <p><strong>Check-out:</strong> ${formatDate(booking.checkout)}</p>
        <p><strong>Amount:</strong> $${Number(booking.amount).toFixed(2)}</p>
      `;
      // highlight the table row for that booking if present
      const rows = document.querySelectorAll('#bookingsTable tbody tr');
      rows.forEach(r => r.classList.remove('highlight'));
      const found = Array.from(rows).find(r => {
        const idCell = r.querySelector('td[data-label="ID"]');
        return idCell && idCell.textContent.trim() === booking.id;
      });
      if(found){
        found.classList.add('highlight');
        found.scrollIntoView({behavior:'smooth',block:'center'});
      }
    } else {
      html = `<p>No details found for ${escapeHtml(bookingId)}</p>`;
    }
    openModal(html);
  }
  // Profile and notifications are handled centrally in `header.js`.

  // Set the year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Helpers
  function formatDate(iso){
    if(!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString(undefined, {year:'numeric',month:'short',day:'numeric'});
  }
  function statusClass(status){
    const s = status.toLowerCase();
    if(s.includes('book')) return 'booked';
    if(s.includes('check-in') || s.includes('checked-in')) return 'checkedin';
    if(s.includes('out')) return 'checkedout';
    return 'booked';
  }
  function escapeHtml(text){
    return String(text)
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;')
      .replace(/'/g,'&#039;');
  }
  function setText(id, txt){ const el = document.getElementById(id); if(el) el.textContent = txt }
  function percentDelta(prev, current){
    if(prev === 0) return '—';
    const p = Math.round(((current - prev)/prev) * 100);
    return (p>0? '+'+p : p)+'%';
  }
  function setDelta(id, text){ const el = document.getElementById(id); if(!el) return; el.textContent = text; el.classList.remove('positive','negative','neutral'); if(text==='—') el.classList.add('neutral'); else if(text.startsWith('+')) el.classList.add('positive'); else if(text.startsWith('-')) el.classList.add('negative'); else el.classList.add('neutral'); }

  // generateRooms no longer needed (data comes from backend)
});
