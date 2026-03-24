/* ════════════════════════════════════════════════════════════
   ASSETFLOW — APP.JS
   Pure vanilla JS, no dependencies.
   ════════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────────────────
   SEED DATA
────────────────────────────────────────────────────────── */
const SEED_ASSETS = [
  {
    id: 'asset-001',
    name: 'MacBook Pro 16"',
    category: 'IT Equipment',
    serialNumber: 'C02ZK1LQMD6T',
    purchaseDate: '2023-03-15',
    purchasePrice: 2799.00,
    currentValue: 2100.00,
    status: 'Active',
    location: 'HQ – Floor 3, Desk 12',
    notes: 'Issued to marketing team lead. AppleCare+ until 2026.',
    createdAt: '2023-03-15T09:00:00Z'
  },
  {
    id: 'asset-002',
    name: 'Dell UltraSharp 27" Monitor',
    category: 'IT Equipment',
    serialNumber: 'CN-0P2419-12345',
    purchaseDate: '2023-03-15',
    purchasePrice: 649.99,
    currentValue: 520.00,
    status: 'Active',
    location: 'HQ – Floor 3, Desk 12',
    notes: 'Paired with MacBook Pro 16".',
    createdAt: '2023-03-15T09:05:00Z'
  },
  {
    id: 'asset-003',
    name: 'HP LaserJet Pro M404',
    category: 'Office Equipment',
    serialNumber: 'VNC3J12345',
    purchaseDate: '2022-08-10',
    purchasePrice: 329.00,
    currentValue: 210.00,
    status: 'Maintenance',
    location: 'HQ – Floor 2, Print Room',
    notes: 'Awaiting toner cartridge replacement. Service ticket #4892.',
    createdAt: '2022-08-10T11:30:00Z'
  },
  {
    id: 'asset-004',
    name: 'Ford F-150 Pickup Truck',
    category: 'Vehicles',
    serialNumber: '1FTFW1E52NFB12345',
    purchaseDate: '2023-01-20',
    purchasePrice: 42500.00,
    currentValue: 36000.00,
    status: 'Active',
    location: 'Warehouse – Bay 1',
    notes: 'Company delivery vehicle. Next service due at 30,000 miles.',
    createdAt: '2023-01-20T08:00:00Z'
  },
  {
    id: 'asset-005',
    name: 'Chevy Silverado 1500',
    category: 'Vehicles',
    serialNumber: '3GCUYDED0NG123456',
    purchaseDate: '2021-06-05',
    purchasePrice: 38900.00,
    currentValue: 26000.00,
    status: 'Maintenance',
    location: 'Off-site – Service Center',
    notes: 'Transmission service in progress. Expected return: 2024-02-15.',
    createdAt: '2021-06-05T10:00:00Z'
  },
  {
    id: 'asset-006',
    name: 'Herman Miller Aeron Chair',
    category: 'Furniture',
    serialNumber: 'HM-AER-2023-007',
    purchaseDate: '2023-05-01',
    purchasePrice: 1495.00,
    currentValue: 1300.00,
    status: 'Active',
    location: 'HQ – Floor 1, CEO Office',
    notes: '12-year warranty registered.',
    createdAt: '2023-05-01T13:00:00Z'
  },
  {
    id: 'asset-007',
    name: 'Standing Desk (72" x 30")',
    category: 'Furniture',
    serialNumber: 'SD-7230-0042',
    purchaseDate: '2023-05-01',
    purchasePrice: 899.00,
    currentValue: 750.00,
    status: 'Active',
    location: 'HQ – Floor 2, Open Office',
    notes: 'Electric height-adjustable. User manual in facilities cabinet.',
    createdAt: '2023-05-01T13:30:00Z'
  },
  {
    id: 'asset-008',
    name: 'Cisco Catalyst 2960-X Switch',
    category: 'IT Equipment',
    serialNumber: 'FOC2118Y0LM',
    purchaseDate: '2022-02-14',
    purchasePrice: 3200.00,
    currentValue: 2400.00,
    status: 'Active',
    location: 'HQ – Server Room',
    notes: '48-port managed switch. Firmware updated 2024-01.',
    createdAt: '2022-02-14T07:00:00Z'
  },
  {
    id: 'asset-009',
    name: 'Adobe Creative Cloud License',
    category: 'Software',
    serialNumber: 'ACC-ENT-00887-2024',
    purchaseDate: '2024-01-01',
    purchasePrice: 5400.00,
    currentValue: 5400.00,
    status: 'Active',
    location: 'Cloud / All Workstations',
    notes: 'Enterprise plan – 10 seats. Renewal due Jan 2025.',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 'asset-010',
    name: 'Forklift – Toyota 8FBE15',
    category: 'Machinery',
    serialNumber: 'TY8FBE15-230481',
    purchaseDate: '2020-11-03',
    purchasePrice: 22000.00,
    currentValue: 13500.00,
    status: 'Active',
    location: 'Warehouse – Floor Level',
    notes: 'Annual safety inspection passed Oct 2023. Certified operator required.',
    createdAt: '2020-11-03T09:00:00Z'
  },
  {
    id: 'asset-011',
    name: 'Conference Room Projector',
    category: 'Office Equipment',
    serialNumber: 'EP-EB-2247U-5541',
    purchaseDate: '2022-09-22',
    purchasePrice: 1199.00,
    currentValue: 820.00,
    status: 'Active',
    location: 'HQ – Floor 1, Boardroom',
    notes: 'Epson EB-2247U. Lamp hours: 1,200 of 4,000.',
    createdAt: '2022-09-22T14:00:00Z'
  },
  {
    id: 'asset-012',
    name: 'iPad Pro 12.9" (6th Gen)',
    category: 'IT Equipment',
    serialNumber: 'DMPXQ2HKPN',
    purchaseDate: '2023-10-12',
    purchasePrice: 1099.00,
    currentValue: 980.00,
    status: 'Inactive',
    location: 'Storage – IT Closet',
    notes: 'Awaiting assignment to new hire. Fully wiped.',
    createdAt: '2023-10-12T10:00:00Z'
  },
  {
    id: 'asset-013',
    name: 'Industrial Air Compressor',
    category: 'Machinery',
    serialNumber: 'IA-IR-T30-0078',
    purchaseDate: '2021-03-18',
    purchasePrice: 4800.00,
    currentValue: 3100.00,
    status: 'Active',
    location: 'Warehouse – East Wing',
    notes: '80-gallon 5HP unit. Oil changed every 3 months.',
    createdAt: '2021-03-18T08:00:00Z'
  },
  {
    id: 'asset-014',
    name: 'Reception Lobby Sofa Set',
    category: 'Furniture',
    serialNumber: 'FURN-SOFA-REC-001',
    purchaseDate: '2023-07-30',
    purchasePrice: 3400.00,
    currentValue: 3100.00,
    status: 'Active',
    location: 'HQ – Floor 1, Lobby',
    notes: '3-piece set. Fabric: Slate Gray. Stain protection applied.',
    createdAt: '2023-07-30T11:00:00Z'
  },
  {
    id: 'asset-015',
    name: 'Microsoft 365 Business Plan',
    category: 'Software',
    serialNumber: 'MS365-ENT-2024-OB7',
    purchaseDate: '2024-01-01',
    purchasePrice: 6000.00,
    currentValue: 6000.00,
    status: 'Active',
    location: 'Cloud / All Users',
    notes: '25 user licenses. Includes Teams, Exchange, SharePoint.',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

/* ──────────────────────────────────────────────────────────
   LOCAL STORAGE
────────────────────────────────────────────────────────── */
const STORAGE_KEY = 'assetflow_assets';

function loadAssets() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  // First run — seed data
  saveAssets(SEED_ASSETS);
  return SEED_ASSETS.map(a => ({ ...a }));
}

function saveAssets(assets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
}

/* ──────────────────────────────────────────────────────────
   STATE
────────────────────────────────────────────────────────── */
let assets = loadAssets();
let currentView = 'dashboard';
let sortCol = 'name';
let sortDir = 'asc';
let editingId = null;
let pendingDeleteId = null;
let searchQuery = '';
let filterCategory = '';
let filterStatus = '';

/* ──────────────────────────────────────────────────────────
   DOM REFERENCES
────────────────────────────────────────────────────────── */
const sidebar         = document.getElementById('sidebar');
const sidebarToggle   = document.getElementById('sidebarToggle');
const navLinks        = document.querySelectorAll('.nav-link');
const pageTitle       = document.getElementById('pageTitle');
const topbarDate      = document.getElementById('topbarDate');
const addAssetBtn     = document.getElementById('addAssetBtn');

const viewDashboard   = document.getElementById('view-dashboard');
const viewInventory   = document.getElementById('view-inventory');

// Dashboard
const statTotalAssets  = document.getElementById('statTotalAssets');
const statActiveAssets = document.getElementById('statActiveAssets');
const statTotalPurchase= document.getElementById('statTotalPurchase');
const statCurrentValue = document.getElementById('statCurrentValue');
const statCategories   = document.getElementById('statCategories');
const statMaintenance  = document.getElementById('statMaintenance');
const categoryChart    = document.getElementById('categoryChart');
const statusDonut      = document.getElementById('statusDonut');
const statusLegend     = document.getElementById('statusLegend');
const recentTableBody  = document.getElementById('recentTableBody');
const cardLinks        = document.querySelectorAll('.card-link');

// Inventory
const searchInput      = document.getElementById('searchInput');
const searchClear      = document.getElementById('searchClear');
const categoryFilter   = document.getElementById('categoryFilter');
const statusFilter     = document.getElementById('statusFilter');
const resultCount      = document.getElementById('resultCount');
const inventoryTableBody = document.getElementById('inventoryTableBody');
const tableEmpty       = document.getElementById('tableEmpty');
const clearFiltersBtn  = document.getElementById('clearFiltersBtn');
const thSortable       = document.querySelectorAll('.sortable-table th.sortable');

// Modal
const modalOverlay  = document.getElementById('modalOverlay');
const modalTitle    = document.getElementById('modalTitle');
const modalClose    = document.getElementById('modalClose');
const modalCancel   = document.getElementById('modalCancel');
const assetForm     = document.getElementById('assetForm');
const assetId       = document.getElementById('assetId');
const fieldName     = document.getElementById('fieldName');
const fieldCategory = document.getElementById('fieldCategory');
const fieldSerial   = document.getElementById('fieldSerial');
const fieldStatus   = document.getElementById('fieldStatus');
const fieldPurchaseDate = document.getElementById('fieldPurchaseDate');
const fieldLocation = document.getElementById('fieldLocation');
const fieldPurchasePrice = document.getElementById('fieldPurchasePrice');
const fieldCurrentValue  = document.getElementById('fieldCurrentValue');
const fieldNotes    = document.getElementById('fieldNotes');
const errorName     = document.getElementById('errorName');
const errorCategory = document.getElementById('errorCategory');
const errorStatus   = document.getElementById('errorStatus');

// Confirm delete
const confirmOverlay  = document.getElementById('confirmOverlay');
const confirmClose    = document.getElementById('confirmClose');
const confirmCancel   = document.getElementById('confirmCancel');
const confirmDelete   = document.getElementById('confirmDelete');
const confirmAssetName= document.getElementById('confirmAssetName');

// Toast
const toastContainer  = document.getElementById('toastContainer');

/* ──────────────────────────────────────────────────────────
   HELPERS
────────────────────────────────────────────────────────── */
function fmt(n) {
  if (n === null || n === undefined || n === '') return '—';
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtDate(d) {
  if (!d) return '—';
  const [y, m, day] = d.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(m)-1]} ${parseInt(day)}, ${y}`;
}

function uid() {
  return 'asset-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,7);
}

function badgeHTML(status) {
  const map = { Active: 'badge-active', Inactive: 'badge-inactive', Maintenance: 'badge-maintenance' };
  return `<span class="badge ${map[status] || ''}">${status || '—'}</span>`;
}

function setDate() {
  const d = new Date();
  topbarDate.textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

/* ──────────────────────────────────────────────────────────
   VIEW NAVIGATION
────────────────────────────────────────────────────────── */
function switchView(view) {
  currentView = view;
  viewDashboard.classList.toggle('hidden', view !== 'dashboard');
  viewInventory.classList.toggle('hidden', view !== 'inventory');
  pageTitle.textContent = view === 'dashboard' ? 'Dashboard' : 'Asset Inventory';
  navLinks.forEach(l => l.classList.toggle('active', l.dataset.view === view));
  if (view === 'dashboard') renderDashboard();
  if (view === 'inventory') { populateCategoryFilter(); renderInventory(); }
}

navLinks.forEach(link => {
  link.addEventListener('click', e => { e.preventDefault(); switchView(link.dataset.view); });
});

cardLinks.forEach(link => {
  link.addEventListener('click', e => { e.preventDefault(); switchView(link.dataset.view); });
});

/* ──────────────────────────────────────────────────────────
   SIDEBAR TOGGLE
────────────────────────────────────────────────────────── */
sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
  document.body.classList.toggle('sidebar-collapsed');
});

/* ──────────────────────────────────────────────────────────
   DASHBOARD
────────────────────────────────────────────────────────── */
function renderDashboard() {
  // Stat cards
  const total = assets.length;
  const active = assets.filter(a => a.status === 'Active').length;
  const maintenance = assets.filter(a => a.status === 'Maintenance').length;
  const inactive = assets.filter(a => a.status === 'Inactive').length;
  const totalPurchase = assets.reduce((s, a) => s + (parseFloat(a.purchasePrice) || 0), 0);
  const totalCurrent  = assets.reduce((s, a) => s + (parseFloat(a.currentValue)  || 0), 0);
  const categories = [...new Set(assets.map(a => a.category).filter(Boolean))];

  statTotalAssets.textContent  = total;
  statActiveAssets.textContent = `${active} Active`;
  statTotalPurchase.textContent = fmt(totalPurchase);
  statCurrentValue.textContent  = `Current: ${fmt(totalCurrent)}`;
  statCategories.textContent   = categories.length;
  statMaintenance.textContent  = maintenance;

  renderCategoryChart(categories);
  renderStatusDonut(active, inactive, maintenance);
  renderRecentTable();
}

const BAR_COLORS = ['#4f8ef7','#22c55e','#8b5cf6','#f59e0b','#f97316','#06b6d4','#ec4899','#14b8a6'];

function renderCategoryChart(categories) {
  const counts = {};
  assets.forEach(a => { if (a.category) counts[a.category] = (counts[a.category] || 0) + 1; });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = sorted[0]?.[1] || 1;

  categoryChart.innerHTML = sorted.map(([cat, count], i) => `
    <div class="chart-bar-row">
      <div class="chart-label" title="${cat}">${cat}</div>
      <div class="chart-track">
        <div class="chart-fill" style="width:${Math.round(count/max*100)}%; background:${BAR_COLORS[i % BAR_COLORS.length]}">
        </div>
      </div>
      <div class="chart-count">${count}</div>
    </div>
  `).join('');
}

function renderStatusDonut(active, inactive, maintenance) {
  const total = active + inactive + maintenance || 1;
  const R = 60, cx = 75, cy = 75, circ = 2 * Math.PI * R;

  const segments = [
    { val: active,      color: '#22c55e', label: 'Active'      },
    { val: maintenance, color: '#f59e0b', label: 'Maintenance' },
    { val: inactive,    color: '#ef4444', label: 'Inactive'    },
  ];

  let offset = 0;
  const paths = segments.map(s => {
    const dash = (s.val / total) * circ;
    const gap  = circ - dash;
    const seg  = `<circle cx="${cx}" cy="${cy}" r="${R}"
      fill="none" stroke="${s.color}" stroke-width="22"
      stroke-dasharray="${dash} ${gap}"
      stroke-dashoffset="${-offset}"
      stroke-linecap="butt"/>`;
    offset += dash;
    return seg;
  }).join('');

  statusDonut.innerHTML = `
    <svg class="donut-svg" viewBox="0 0 150 150">
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#f0f4fb" stroke-width="22"/>
      ${paths}
      <text x="${cx}" y="${cy + 6}" text-anchor="middle" class="donut-center-text"
        style="font-size:13px; font-weight:800; fill:#1a202c; font-family:inherit">
        ${active + inactive + maintenance}
      </text>
    </svg>`;

  statusLegend.innerHTML = segments.map(s => `
    <div class="legend-item">
      <span class="legend-label">
        <span class="legend-dot" style="background:${s.color}"></span>${s.label}
      </span>
      <span class="legend-val">${s.val}</span>
    </div>`).join('');
}

function renderRecentTable() {
  const recent = [...assets]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  recentTableBody.innerHTML = recent.map(a => `
    <tr>
      <td><div class="asset-name">${esc(a.name)}</div></td>
      <td>${esc(a.category) || '—'}</td>
      <td class="muted">${esc(a.location) || '—'}</td>
      <td class="muted">${fmtDate(a.purchaseDate)}</td>
      <td>${fmt(a.currentValue)}</td>
      <td>${badgeHTML(a.status)}</td>
    </tr>`).join('');
}

/* ──────────────────────────────────────────────────────────
   INVENTORY
────────────────────────────────────────────────────────── */
function populateCategoryFilter() {
  const cats = [...new Set(assets.map(a => a.category).filter(Boolean))].sort();
  const current = categoryFilter.value;
  categoryFilter.innerHTML = '<option value="">All Categories</option>' +
    cats.map(c => `<option value="${esc(c)}" ${c === current ? 'selected' : ''}>${esc(c)}</option>`).join('');
}

function getFilteredAssets() {
  return assets.filter(a => {
    const q = searchQuery.toLowerCase();
    if (q && ![a.name, a.category, a.serialNumber, a.location, a.notes]
      .some(v => (v || '').toLowerCase().includes(q))) return false;
    if (filterCategory && a.category !== filterCategory) return false;
    if (filterStatus   && a.status   !== filterStatus)   return false;
    return true;
  });
}

function getSortedAssets(list) {
  return [...list].sort((a, b) => {
    let av = a[sortCol] ?? '', bv = b[sortCol] ?? '';
    if (sortCol === 'purchasePrice' || sortCol === 'currentValue') {
      av = parseFloat(av) || 0; bv = parseFloat(bv) || 0;
      return sortDir === 'asc' ? av - bv : bv - av;
    }
    av = String(av).toLowerCase(); bv = String(bv).toLowerCase();
    return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
  });
}

function renderInventory() {
  const filtered = getFilteredAssets();
  const sorted   = getSortedAssets(filtered);

  resultCount.textContent = filtered.length === assets.length
    ? `${assets.length} asset${assets.length !== 1 ? 's' : ''}`
    : `${filtered.length} of ${assets.length} assets`;

  const empty = sorted.length === 0;
  tableEmpty.classList.toggle('hidden', !empty);

  inventoryTableBody.innerHTML = sorted.map(a => `
    <tr data-id="${a.id}">
      <td>
        <div class="asset-name">${esc(a.name)}</div>
        ${a.serialNumber ? `<div class="asset-serial">${esc(a.serialNumber)}</div>` : ''}
      </td>
      <td>${esc(a.category) || '—'}</td>
      <td class="muted">${esc(a.serialNumber) || '—'}</td>
      <td class="muted">${fmtDate(a.purchaseDate)}</td>
      <td>${fmt(a.purchasePrice)}</td>
      <td>${fmt(a.currentValue)}</td>
      <td>${badgeHTML(a.status)}</td>
      <td class="muted">${esc(a.location) || '—'}</td>
      <td>
        <div class="actions-cell">
          <button class="btn-icon edit-btn" data-id="${a.id}" title="Edit asset" aria-label="Edit ${esc(a.name)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="btn-icon btn-icon--danger delete-btn" data-id="${a.id}" title="Delete asset" aria-label="Delete ${esc(a.name)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>
      </td>
    </tr>`).join('');

  // Update sort headers
  thSortable.forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
    if (th.dataset.col === sortCol) th.classList.add(`sort-${sortDir}`);
  });
}

// Sort click
thSortable.forEach(th => {
  th.addEventListener('click', () => {
    if (sortCol === th.dataset.col) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    else { sortCol = th.dataset.col; sortDir = 'asc'; }
    renderInventory();
  });
});

// Search
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.trim();
  searchClear.classList.toggle('hidden', !searchQuery);
  renderInventory();
});

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  searchClear.classList.add('hidden');
  renderInventory();
});

// Filters
categoryFilter.addEventListener('change', () => { filterCategory = categoryFilter.value; renderInventory(); });
statusFilter.addEventListener('change',   () => { filterStatus   = statusFilter.value;   renderInventory(); });

clearFiltersBtn.addEventListener('click', () => {
  searchInput.value = ''; searchQuery = '';
  categoryFilter.value = ''; filterCategory = '';
  statusFilter.value = ''; filterStatus = '';
  searchClear.classList.add('hidden');
  renderInventory();
});

// Table action delegation
document.getElementById('inventoryTableBody').addEventListener('click', e => {
  const editBtn   = e.target.closest('.edit-btn');
  const deleteBtn = e.target.closest('.delete-btn');
  if (editBtn)   openEditModal(editBtn.dataset.id);
  if (deleteBtn) openConfirmDelete(deleteBtn.dataset.id);
});

/* ──────────────────────────────────────────────────────────
   MODAL — ADD / EDIT
────────────────────────────────────────────────────────── */
function openAddModal() {
  editingId = null;
  modalTitle.textContent = 'Add Asset';
  assetForm.reset();
  clearFormErrors();
  assetId.value = '';
  modalOverlay.classList.remove('hidden');
  fieldName.focus();
  document.body.style.overflow = 'hidden';
}

function openEditModal(id) {
  const asset = assets.find(a => a.id === id);
  if (!asset) return;
  editingId = id;
  modalTitle.textContent = 'Edit Asset';
  clearFormErrors();

  assetId.value          = asset.id;
  fieldName.value        = asset.name || '';
  fieldCategory.value    = asset.category || '';
  fieldSerial.value      = asset.serialNumber || '';
  fieldStatus.value      = asset.status || '';
  fieldPurchaseDate.value= asset.purchaseDate || '';
  fieldLocation.value    = asset.location || '';
  fieldPurchasePrice.value = asset.purchasePrice !== undefined ? asset.purchasePrice : '';
  fieldCurrentValue.value  = asset.currentValue  !== undefined ? asset.currentValue  : '';
  fieldNotes.value       = asset.notes || '';

  modalOverlay.classList.remove('hidden');
  fieldName.focus();
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

addAssetBtn.addEventListener('click', openAddModal);
modalClose.addEventListener('click', closeModal);
modalCancel.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeConfirmDelete();
  }
});

// Form validation
function clearFormErrors() {
  [fieldName, fieldCategory, fieldStatus].forEach(f => f.classList.remove('invalid'));
  [errorName, errorCategory, errorStatus].forEach(e => { e.textContent = ''; });
}

function validateForm() {
  clearFormErrors();
  let valid = true;
  if (!fieldName.value.trim()) {
    fieldName.classList.add('invalid');
    errorName.textContent = 'Asset name is required.';
    valid = false;
  }
  if (!fieldCategory.value) {
    fieldCategory.classList.add('invalid');
    errorCategory.textContent = 'Please select a category.';
    valid = false;
  }
  if (!fieldStatus.value) {
    fieldStatus.classList.add('invalid');
    errorStatus.textContent = 'Please select a status.';
    valid = false;
  }
  return valid;
}

// Form submit
assetForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm()) return;

  const data = {
    name:          fieldName.value.trim(),
    category:      fieldCategory.value,
    serialNumber:  fieldSerial.value.trim(),
    status:        fieldStatus.value,
    purchaseDate:  fieldPurchaseDate.value,
    location:      fieldLocation.value.trim(),
    purchasePrice: fieldPurchasePrice.value !== '' ? parseFloat(fieldPurchasePrice.value) : null,
    currentValue:  fieldCurrentValue.value  !== '' ? parseFloat(fieldCurrentValue.value)  : null,
    notes:         fieldNotes.value.trim(),
  };

  if (editingId) {
    assets = assets.map(a => a.id === editingId ? { ...a, ...data } : a);
    saveAssets(assets);
    toast('Asset updated successfully.', 'success');
  } else {
    const newAsset = { id: uid(), ...data, createdAt: new Date().toISOString() };
    assets.unshift(newAsset);
    saveAssets(assets);
    toast('Asset added successfully.', 'success');
  }

  closeModal();
  populateCategoryFilter();

  if (currentView === 'dashboard') renderDashboard();
  else renderInventory();
});

/* ──────────────────────────────────────────────────────────
   CONFIRM DELETE
────────────────────────────────────────────────────────── */
function openConfirmDelete(id) {
  const asset = assets.find(a => a.id === id);
  if (!asset) return;
  pendingDeleteId = id;
  confirmAssetName.textContent = `"${asset.name}"`;
  confirmOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeConfirmDelete() {
  confirmOverlay.classList.add('hidden');
  pendingDeleteId = null;
  document.body.style.overflow = '';
}

confirmClose.addEventListener('click',  closeConfirmDelete);
confirmCancel.addEventListener('click', closeConfirmDelete);
confirmOverlay.addEventListener('click', e => { if (e.target === confirmOverlay) closeConfirmDelete(); });

confirmDelete.addEventListener('click', () => {
  if (!pendingDeleteId) return;
  const name = assets.find(a => a.id === pendingDeleteId)?.name || 'Asset';
  assets = assets.filter(a => a.id !== pendingDeleteId);
  saveAssets(assets);
  closeConfirmDelete();
  toast(`"${name}" has been deleted.`, 'error');
  populateCategoryFilter();
  if (currentView === 'dashboard') renderDashboard();
  else renderInventory();
});

/* ──────────────────────────────────────────────────────────
   TOAST
────────────────────────────────────────────────────────── */
function toast(message, type = 'info') {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" aria-label="Dismiss">×</button>`;

  toastContainer.appendChild(el);

  const dismiss = () => {
    el.classList.add('removing');
    el.addEventListener('animationend', () => el.remove());
  };

  el.querySelector('.toast-close').addEventListener('click', dismiss);
  setTimeout(dismiss, 4000);
}

/* ──────────────────────────────────────────────────────────
   XSS ESCAPING
────────────────────────────────────────────────────────── */
function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ──────────────────────────────────────────────────────────
   INIT
────────────────────────────────────────────────────────── */
function init() {
  setDate();
  populateCategoryFilter();
  switchView('dashboard');
}

init();
