/* ================================================================
   HarvestLink v3.0 — main.js
   All API signatures preserved. Chart style upgraded for dark theme.
   ================================================================ */

const API_BASE = 'http://127.0.0.1:5000/api';

// ── Chart defaults ───────────────────────────────────────────
Chart.defaults.font.family = "'Instrument Sans', system-ui, sans-serif";
Chart.defaults.font.size = 11;
Chart.defaults.color = 'rgba(255,255,255,.35)';

// ── updateChart ──────────────────────────────────────────────
function updateChart(canvasId, label, labels, data, type = 'line') {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  if (ctx._chartInstance) ctx._chartInstance.destroy();

  const isBar = type === 'bar';

  const BRAND     = '#22c55e';
  const BRAND_DIM = 'rgba(34,197,94,.15)';
  const BRAND_END = 'rgba(34,197,94,.01)';

  let bg;
  if (!isBar) {
    bg = ctx.getContext('2d').createLinearGradient(0, 0, 0, ctx.offsetHeight || 260);
    bg.addColorStop(0, 'rgba(34,197,94,.18)');
    bg.addColorStop(1, BRAND_END);
  } else {
    bg = data.map(() => BRAND_DIM);
  }

  const chart = new Chart(ctx, {
    type,
    data: {
      labels,
      datasets: [{
        label,
        data,
        backgroundColor: bg,
        hoverBackgroundColor: isBar ? BRAND : undefined,
        borderColor: isBar ? 'transparent' : BRAND,
        borderWidth: isBar ? 0 : 1.5,
        borderRadius: isBar ? 6 : undefined,
        borderSkipped: isBar ? 'bottom' : undefined,
        tension: 0.4,
        fill: !isBar,
        pointBackgroundColor: BRAND,
        pointBorderColor: '#0a0e0b',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      animation: { duration: 500, easing: 'easeInOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#141a15',
          titleColor: 'rgba(255,255,255,.4)',
          bodyColor: '#22c55e',
          padding: 12,
          cornerRadius: 8,
          borderColor: 'rgba(34,197,94,.25)',
          borderWidth: 1,
          displayColors: false,
          titleFont: { size: 11, weight: '600' },
          bodyFont: { size: 13, weight: '700', family: "'DM Mono', monospace" },
          callbacks: {
            label: (ctx) => ' ' + ctx.parsed.y
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: 'rgba(255,255,255,.28)', font: { size: 10 }, padding: 4 }
        },
        y: {
          grid: { color: 'rgba(255,255,255,.04)', drawBorder: false },
          border: { display: false },
          ticks: {
            color: 'rgba(255,255,255,.28)', font: { size: 10 },
            maxTicksLimit: 5, padding: 8
          }
        }
      }
    }
  });

  ctx._chartInstance = chart;
  return chart;
}

// ── showToast ────────────────────────────────────────────────
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icons = {
    success: `<svg class="toast-icon" fill="none" stroke="#22c55e" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`,
    error:   `<svg class="toast-icon" fill="none" stroke="#f87171" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>`,
  };

  toast.innerHTML = `${icons[type] || icons.success}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.cssText = 'opacity:0; transform:translateX(12px); transition:all .28s ease;';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ── API helpers (unchanged signatures) ─────────────────────
async function getSmartPrediction(formData) {
  const r = await fetch(`${API_BASE}/predict/smart`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  if (!r.ok) throw new Error('API error');
  return r.json();
}

async function getCropRecommendation(data) {
  const r = await fetch(`${API_BASE}/predict/crop`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error('API error');
  return r.json();
}

async function getDemandForecast(data) {
  const r = await fetch(`${API_BASE}/predict/demand`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error('API error');
  return r.json();
}

async function getPriceCrashRisk(data) {
  const r = await fetch(`${API_BASE}/predict/price-crash`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error('API error');
  return r.json();
}

async function getSpoilageRisk(data) {
  const r = await fetch(`${API_BASE}/predict/spoilage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error('API error');
  return r.json();
}
