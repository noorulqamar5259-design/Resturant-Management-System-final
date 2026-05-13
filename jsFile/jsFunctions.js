// =========================================================
//  RESTAURANT WEBSITE — jsFunctions.js
// =========================================================

/* ---------- Navbar Toggle ---------- */
function initNavbar() {
  const toggle = document.getElementById('menuToggle');
  const navUl = document.querySelector('nav ul');

  if (!toggle || !navUl) return;

  toggle.addEventListener('click', () => {
    navUl.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navUl.contains(e.target)) {
      navUl.classList.remove('open');
    }
  });
}

/* ---------- Dark Mode ---------- */
function initDarkMode() {
  const btn = document.getElementById('darkModeToggle');

  if (!btn) return;

  const savedTheme = localStorage.getItem('theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);

  btn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  btn.addEventListener('click', () => {
    const currentTheme =
      document.documentElement.getAttribute('data-theme');

    const nextTheme =
      currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute(
      'data-theme',
      nextTheme
    );

    localStorage.setItem('theme', nextTheme);

    btn.textContent =
      nextTheme === 'dark' ? '☀️' : '🌙';
  });
}

/* ---------- Menu Filter ---------- */
function initMenuFilter() {
  const buttons = document.querySelectorAll('.filter-tabs button');
  const cards = document.querySelectorAll('.menu-card');

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {

      buttons.forEach((b) => {
        b.classList.remove('active');
      });

      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach((card) => {

        const shouldShow =
          filter === 'all' ||
          card.dataset.category === filter;

        card.style.display = shouldShow ? '' : 'none';
      });
    });
  });
}

/* ---------- Gallery Lightbox ---------- */
function initLightbox() {

  const lightbox = document.getElementById('lightbox');
  const lightImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');

  const items = document.querySelectorAll('.gallery-item');

  if (!lightbox || !lightImg) return;

  items.forEach((item) => {

    item.addEventListener('click', () => {

      const img = item.querySelector('img');

      lightImg.src = img.src;
      lightImg.alt = img.alt;

      lightbox.classList.add('open');

      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
}

/* ---------- Review Form Submission ---------- */
function initReviewForm() {

  const form = document.getElementById('reviewForm');

  if (!form) return;

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    const name =
      form.querySelector('#reviewName').value.trim();

    const rating =
      form.querySelector('#reviewRating').value;

    const text =
      form.querySelector('#reviewText').value.trim();

    if (!name || !text) {
      showToast('Please fill all fields.', 'error');
      return;
    }

    const tbody =
      document.querySelector('#reviewsTable tbody');

    if (tbody) {

      const stars =
        '★'.repeat(Number(rating)) +
        '☆'.repeat(5 - Number(rating));

      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${name}</td>
        <td class="review-stars">${stars}</td>
        <td>${text}</td>
        <td>
          <span class="badge badge-yellow">
            Pending
          </span>
        </td>
      `;

      tbody.prepend(row);
    }

    showToast(
      'Review submitted! Thank you.',
      'success'
    );

    form.reset();
  });
}

/* ---------- Booking Form ---------- */
function initBookingForm() {

  const form = document.getElementById('bookingForm');

  if (!form) return;

  const today =
    new Date().toISOString().split('T')[0];

  const dateInput =
    form.querySelector('#bookingDate');

  if (dateInput) {
    dateInput.min = today;
  }

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    showToast(
      '🎉 Table booked successfully! We look forward to seeing you.',
      'success'
    );

    form.reset();
  });
}

/* ---------- Toast Notification ---------- */
function showToast(message, type = 'success') {

  let toast = document.getElementById('toastNotif');

  if (!toast) {

    toast = document.createElement('div');

    toast.id = 'toastNotif';

    document.body.appendChild(toast);
  }

  toast.className =
    type === 'success'
      ? 'toast toast-success'
      : 'toast toast-error';

  toast.textContent = message;

  toast.style.opacity = '1';

  clearTimeout(toast._timer);

  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 3500);
}

/* ---------- Table Row Highlight ---------- */
function initTableHighlight() {

  const rows =
    document.querySelectorAll('tbody tr');

  rows.forEach((row) => {

    row.addEventListener('click', () => {

      rows.forEach((r) => {
        r.classList.remove('table-row-selected');
      });

      row.classList.toggle('table-row-selected');
    });
  });
}

/* ---------- Scroll Reveal Animation ---------- */
function initScrollReveal() {

  const elements =
    document.querySelectorAll(
      '.card, .feature-item, .gallery-item'
    );

  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('reveal-visible');
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  elements.forEach((el) => {

    el.classList.add('reveal-hidden');

    observer.observe(el);
  });
}

/* ---------- INIT ALL ---------- */
document.addEventListener('DOMContentLoaded', () => {

  initNavbar();

  initDarkMode();

  initMenuFilter();

  initLightbox();

  initReviewForm();

  initBookingForm();

  initTableHighlight();

  initScrollReveal();

  initDashboard();
});

// =========================================================
//  DASHBOARD
// =========================================================

/* ---------- Stock Data ---------- */
var stock = [
  { id:1,  name:'Wagyu Beef',        category:'Proteins',  qty:25, unit:'kg',  price:85.00 },
  { id:2,  name:'Atlantic Salmon',   category:'Proteins',  qty:18, unit:'kg',  price:42.00 },
  { id:3,  name:'Black Truffle',     category:'Produce',   qty:3,  unit:'kg',  price:320.00 },
  { id:4,  name:'Tagliatelle Pasta', category:'Dry Goods', qty:7,  unit:'kg',  price:8.50 },
  { id:5,  name:'Pecorino Romano',   category:'Dairy',     qty:12, unit:'kg',  price:28.00 },
  { id:6,  name:'Truffle Oil',       category:'Spices',    qty:5,  unit:'L',   price:65.00 },
  { id:7,  name:'Prosecco (Case)',   category:'Beverages', qty:30, unit:'btl', price:22.00 },
  { id:8,  name:'Aged Cheddar',      category:'Dairy',     qty:9,  unit:'kg',  price:18.50 },
  { id:9,  name:'Brioche Buns',      category:'Dry Goods', qty:60, unit:'pcs', price:1.20 },
  { id:10, name:'Crème Brûlée Mix',  category:'Desserts',  qty:4,  unit:'kg',  price:14.00 },
];

var currentModal = null;
var selectedId   = null;
var chartsInited = false;

/* ---------- Dashboard Entry Point ---------- */
function initDashboard() {
  if (!document.getElementById('stockTableBody')) return;

  initClock();
  refreshDashboard();
  initCharts();

  document.getElementById('btnViewStock').addEventListener('click', function () { openModal('view'); });
  document.getElementById('btnInsertStock').addEventListener('click', function () { openModal('insert'); });
  document.getElementById('btnUpdateStock').addEventListener('click', function () { selectedId = null; openModal('update'); });
  document.getElementById('btnDeleteStock').addEventListener('click', function () { selectedId = null; openModal('delete'); });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('stockModal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
  document.getElementById('stockSearch').addEventListener('input', renderTable);
  document.getElementById('stockCategoryFilter').addEventListener('change', renderTable);
  document.getElementById('stockExportBtn').addEventListener('click', exportCSV);
}

/* ---------- Clock ---------- */
function initClock() {
  function tick() {
    var now     = new Date();
    var clockEl = document.getElementById('dashClock');
    var dateEl  = document.getElementById('dashDate');
    if (clockEl) clockEl.textContent = now.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true });
    if (dateEl)  dateEl.textContent  = now.toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- KPI Update ---------- */
function updateKPIs() {
  var totalVal = stock.reduce(function (s, i) { return s + i.qty * i.price; }, 0);
  var lowCount = stock.filter(function (i) { return i.qty <= 5; }).length;
  var cats     = new Set(stock.map(function (i) { return i.category; })).size;

  document.getElementById('kpiTotalVal').textContent    = stock.length;
  document.getElementById('kpiLowVal').textContent      = lowCount;
  document.getElementById('kpiCatVal').textContent      = cats;
  document.getElementById('kpiValueVal').textContent    = '$' + totalVal.toLocaleString('en-US', { maximumFractionDigits:0 });
  document.getElementById('actionViewCount').textContent = stock.length + ' items';
}

/* ---------- Status Badge ---------- */
function getStatusBadge(qty) {
  if (qty <= 5)  return '<span class="badge badge-red">Low Stock</span>';
  if (qty <= 10) return '<span class="badge badge-yellow">Medium</span>';
  return '<span class="badge badge-green">In Stock</span>';
}

/* ---------- Render Table ---------- */
function renderTable() {
  var search    = document.getElementById('stockSearch').value.toLowerCase();
  var catFilter = document.getElementById('stockCategoryFilter').value;

  var filtered = stock.filter(function (s) {
    var matchQ = s.name.toLowerCase().includes(search) || s.category.toLowerCase().includes(search);
    var matchC = catFilter === 'all' || s.category === catFilter;
    return matchQ && matchC;
  });

  var tbody = document.getElementById('stockTableBody');
  tbody.innerHTML = filtered.map(function (s, i) {
    return '<tr>' +
      '<td>' + (i + 1) + '</td>' +
      '<td>' + s.name + '</td>' +
      '<td>' + s.category + '</td>' +
      '<td>' + s.qty + ' ' + s.unit + '</td>' +
      '<td>$' + s.price.toFixed(2) + '</td>' +
      '<td>$' + (s.qty * s.price).toFixed(2) + '</td>' +
      '<td>' + getStatusBadge(s.qty) + '</td>' +
      '<td>' +
        '<button class="tbl-btn tbl-btn-edit" onclick="openUpdateModal(' + s.id + ')">✏ Edit</button>' +
        '<button class="tbl-btn tbl-btn-del"  onclick="openDeleteModal(' + s.id + ')">🗑</button>' +
      '</td>' +
    '</tr>';
  }).join('');

  document.getElementById('tableRowCount').textContent =
    'Showing ' + filtered.length + ' of ' + stock.length + ' items';
}

/* ---------- Low Stock Alerts ---------- */
function renderAlerts() {
  var low  = stock.filter(function (s) { return s.qty <= 10; }).sort(function (a, b) { return a.qty - b.qty; });
  var list = document.getElementById('alertList');
  if (!low.length) {
    list.innerHTML = '<li class="alert-empty">✅ All stock levels are healthy.</li>';
    return;
  }
  list.innerHTML = low.map(function (s) {
    return '<li class="alert-item">' +
      '<span class="alert-item-name">' + s.name + '</span>' +
      '<span class="alert-item-qty">' + s.qty + ' ' + s.unit + ' left</span>' +
    '</li>';
  }).join('');
}

/* ---------- Dashboard Toast ---------- */
function showDashToast(msg) {
  var t = document.getElementById('dashToast');
  t.textContent = msg;
  t.classList.add('toast-success', 'toast-visible');
  clearTimeout(t._timer);
  t._timer = setTimeout(function () {
    t.classList.remove('toast-visible');
  }, 3500);
}

/* ---------- Modal ---------- */
function openModal(type) {
  currentModal = type;
  var overlay = document.getElementById('stockModal');
  var content = document.getElementById('modalContent');
  overlay.classList.add('open');

  if (type === 'view') {
    content.innerHTML =
      '<p class="modal-title">👁️ View All Stock</p>' +
      '<p class="modal-sub">Browse current inventory below or use the table search on the dashboard.</p>' +
      '<p>Total Items: <strong>' + stock.length + ' records loaded</strong></p>' +
      '<p>Use the <strong>Stock Table</strong> section on the dashboard to filter, search, and select individual rows.</p>' +
      '<div class="modal-actions">' +
        '<button class="btn-outline" onclick="closeModal()">Close</button>' +
        '<button onclick="closeModal()">Go to Table →</button>' +
      '</div>';
  }

  if (type === 'insert') {
    content.innerHTML =
      '<p class="modal-title">➕ Insert New Stock Item</p>' +
      '<p class="modal-sub">Fill in the details to add a new inventory record.</p>' +
      '<div class="modal-body">' +
        '<label for="mi-name">Item Name</label>' +
        '<input type="text" id="mi-name" placeholder="e.g. Pancetta" />' +
        '<label for="mi-cat">Category</label>' +
        '<div class="select-container"><select id="mi-cat">' +
          '<option value="">Select category</option>' +
          '<option>Beverages</option><option>Proteins</option><option>Produce</option>' +
          '<option>Dairy</option><option>Dry Goods</option><option>Spices</option><option>Desserts</option>' +
        '</select></div>' +
        '<label for="mi-qty">Quantity</label>' +
        '<input type="number" id="mi-qty" placeholder="e.g. 20" min="0" />' +
        '<label for="mi-unit">Unit</label>' +
        '<input type="text" id="mi-unit" placeholder="e.g. kg, L, pcs" />' +
        '<label for="mi-price">Unit Price ($)</label>' +
        '<input type="number" id="mi-price" placeholder="e.g. 12.50" min="0" step="0.01" />' +
      '</div>' +
      '<div class="modal-actions">' +
        '<button class="btn-outline" onclick="closeModal()">Cancel</button>' +
        '<button class="btn-green" onclick="handleInsert()">Add to Stock ✓</button>' +
      '</div>';
  }

  if (type === 'update') {
    var opts = stock.map(function (s) { return '<option value="' + s.id + '">' + s.name + '</option>'; }).join('');
    content.innerHTML =
      '<p class="modal-title">✏️ Update Stock Record</p>' +
      '<p class="modal-sub">Select an item and modify its details.</p>' +
      '<div class="modal-body">' +
        '<label for="mu-id">Select Item</label>' +
        '<div class="select-container"><select id="mu-id" onchange="prefillUpdate(this.value)">' +
          '<option value="">— Choose an item —</option>' + opts +
        '</select></div>' +
        '<label for="mu-qty">New Quantity</label>' +
        '<input type="number" id="mu-qty" placeholder="Enter new quantity" min="0" />' +
        '<label for="mu-price">New Unit Price ($)</label>' +
        '<input type="number" id="mu-price" placeholder="Enter new price" min="0" step="0.01" />' +
      '</div>' +
      '<div class="modal-actions">' +
        '<button class="btn-outline" onclick="closeModal()">Cancel</button>' +
        '<button class="btn-yellow" onclick="handleUpdate()">Save Changes ✓</button>' +
      '</div>';
    if (selectedId) {
      document.getElementById('mu-id').value = selectedId;
      prefillUpdate(selectedId);
    }
  }

  if (type === 'delete') {
    var opts2 = stock.map(function (s) { return '<option value="' + s.id + '">' + s.name + '</option>'; }).join('');
    content.innerHTML =
      '<p class="modal-title">🗑️ Delete Stock Item</p>' +
      '<p class="modal-sub modal-sub-danger">⚠️ This action is permanent and cannot be undone.</p>' +
      '<div class="modal-body">' +
        '<label for="md-id">Select Item to Remove</label>' +
        '<div class="select-container"><select id="md-id">' +
          '<option value="">— Choose an item —</option>' + opts2 +
        '</select></div>' +
        '<p class="modal-note">Please confirm you want to permanently remove this item from the inventory database.</p>' +
      '</div>' +
      '<div class="modal-actions">' +
        '<button class="btn-outline" onclick="closeModal()">Cancel</button>' +
        '<button class="btn-red" onclick="handleDelete()">Delete Permanently 🗑️</button>' +
      '</div>';
    if (selectedId) document.getElementById('md-id').value = selectedId;
  }
}

function closeModal() {
  document.getElementById('stockModal').classList.remove('open');
  currentModal = null;
  selectedId   = null;
}

/* ---------- CRUD Handlers ---------- */
function handleInsert() {
  var name     = document.getElementById('mi-name').value.trim();
  var category = document.getElementById('mi-cat').value;
  var qty      = parseFloat(document.getElementById('mi-qty').value);
  var unit     = document.getElementById('mi-unit').value.trim();
  var price    = parseFloat(document.getElementById('mi-price').value);

  if (!name || !category || isNaN(qty) || !unit || isNaN(price)) {
    showDashToast('Please fill in all fields.');
    return;
  }

  stock.push({ id: Date.now(), name: name, category: category, qty: qty, unit: unit, price: price });
  closeModal();
  refreshDashboard();
  showDashToast('✅ "' + name + '" added to inventory!');
}

function prefillUpdate(id) {
  selectedId = parseInt(id);
  var item   = stock.find(function (s) { return s.id === selectedId; });
  if (!item) return;
  var qtyEl   = document.getElementById('mu-qty');
  var priceEl = document.getElementById('mu-price');
  if (qtyEl)   qtyEl.value   = item.qty;
  if (priceEl) priceEl.value = item.price;
}

function handleUpdate() {
  var idEl    = document.getElementById('mu-id');
  var qtyEl   = document.getElementById('mu-qty');
  var priceEl = document.getElementById('mu-price');

  var id    = parseInt(idEl ? idEl.value : selectedId);
  var qty   = parseFloat(qtyEl ? qtyEl.value : '');
  var price = parseFloat(priceEl ? priceEl.value : '');

  if (!id)                    { showDashToast('Please select an item.'); return; }
  if (isNaN(qty) || isNaN(price)) { showDashToast('Please enter valid values.'); return; }

  var item = stock.find(function (s) { return s.id === id; });
  if (item) { item.qty = qty; item.price = price; }

  var name = item ? item.name : '';
  closeModal();
  refreshDashboard();
  showDashToast('✅ "' + name + '" updated successfully!');
}

function handleDelete() {
  var idEl = document.getElementById('md-id');
  var id   = parseInt(idEl ? idEl.value : selectedId);

  if (!id) { showDashToast('Please select an item to delete.'); return; }

  var item = stock.find(function (s) { return s.id === id; });
  var name = item ? item.name : '';
  stock    = stock.filter(function (s) { return s.id !== id; });

  closeModal();
  refreshDashboard();
  showDashToast('🗑️ "' + name + '" removed from inventory.');
}

/* ---------- Open modals from table row buttons ---------- */
function openUpdateModal(id) {
  selectedId = id;
  openModal('update');
}

function openDeleteModal(id) {
  selectedId = id;
  openModal('delete');
}

/* ---------- Export CSV ---------- */
function exportCSV() {
  var rows = ['#,Name,Category,Quantity,Unit Price,Total Value,Status'];
  stock.forEach(function (s, i) {
    var status = s.qty <= 5 ? 'Low Stock' : s.qty <= 10 ? 'Medium' : 'In Stock';
    rows.push((i + 1) + ',"' + s.name + '","' + s.category + '",' + s.qty + ' ' + s.unit + ',$' + s.price.toFixed(2) + ',$' + (s.qty * s.price).toFixed(2) + ',' + status);
  });
  var blob = new Blob([rows.join('\n')], { type:'text/csv' });
  var url  = URL.createObjectURL(blob);
  var a    = document.createElement('a');
  a.href = url; a.download = 'stock_report.csv'; a.click();
  URL.revokeObjectURL(url);
  showDashToast('📥 CSV exported successfully!');
}

/* ---------- Charts ---------- */
function initCharts() {
  if (chartsInited) return;
  chartsInited = true;

  var script   = document.createElement('script');
  script.src   = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
  script.onload = function () { buildCharts(); };
  document.head.appendChild(script);
}

function buildCharts() {
  var W = window;
  if (!W.Chart) return;

  var colors = ['#C8860A','#FF6B35','#8B1A1A','#F5E6C8','#D4A853','#9A8060','#4a90d9','#22c55e'];
  var opts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend:  { labels: { color:'#D4A853', font:{ family:'Inter', size:12 } } },
      tooltip: { backgroundColor:'#1C1008', borderColor:'#C8860A', borderWidth:1, titleColor:'#F5E6C8', bodyColor:'#9A8060' }
    }
  };

  var catMap = {}, valMap = {};
  stock.forEach(function (s) {
    catMap[s.category] = (catMap[s.category] || 0) + s.qty;
    valMap[s.category] = (valMap[s.category] || 0) + s.qty * s.price;
  });

  var barEl = document.getElementById('chartBar');
  if (barEl) new W.Chart(barEl, {
    type: 'bar',
    data: {
      labels: Object.keys(catMap),
      datasets: [{ label:'Units in Stock', data:Object.values(catMap), backgroundColor:colors.map(function (c) { return c + 'CC'; }), borderColor:colors, borderWidth:1.5, borderRadius:6 }]
    },
    options: Object.assign({}, opts, { scales: { x:{ ticks:{color:'#9A8060'}, grid:{color:'rgba(255,255,255,0.04)'} }, y:{ ticks:{color:'#9A8060'}, grid:{color:'rgba(255,255,255,0.04)'}, beginAtZero:true } } })
  });

  var donutEl = document.getElementById('chartDoughnut');
  if (donutEl) new W.Chart(donutEl, {
    type: 'doughnut',
    data: {
      labels: Object.keys(valMap),
      datasets: [{ data:Object.values(valMap), backgroundColor:colors.map(function (c) { return c + 'BB'; }), borderColor:colors, borderWidth:2, hoverOffset:10 }]
    },
    options: Object.assign({}, opts, { cutout:'62%', plugins: Object.assign({}, opts.plugins, { legend: Object.assign({}, opts.plugins.legend, { position:'bottom' }) }) })
  });

  var lineEl = document.getElementById('chartLine');
  if (lineEl) new W.Chart(lineEl, {
    type: 'line',
    data: {
      labels: ['December','January','February','March','April','May'],
      datasets: [
        { label:'Items Added',   data:[18,25,14,30,22,27], borderColor:'#C8860A', backgroundColor:'rgba(200,134,10,0.12)', pointBackgroundColor:'#C8860A', pointRadius:5, fill:true, tension:0.4 },
        { label:'Items Removed', data:[8,12,6,15,9,11],   borderColor:'#FF6B35', backgroundColor:'rgba(255,107,53,0.08)', pointBackgroundColor:'#FF6B35', pointRadius:5, fill:true, tension:0.4 }
      ]
    },
    options: Object.assign({}, opts, { scales: { x:{ ticks:{color:'#9A8060'}, grid:{color:'rgba(255,255,255,0.04)'} }, y:{ ticks:{color:'#9A8060'}, grid:{color:'rgba(255,255,255,0.04)'}, beginAtZero:true } } })
  });
}

/* ---------- Refresh All Dashboard Sections ---------- */
function refreshDashboard() {
  updateKPIs();
  renderTable();
  renderAlerts();
}