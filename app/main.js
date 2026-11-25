// DompetKita — router dan pengikat halaman.
// Rute hash (semua bisa dicapai lewat link di navigasi):
//   #/             Dashboard
//   #/anggaran     Kalkulator anggaran
//   #/pengeluaran  Pelacak pengeluaran
//   #/tabungan     Kalkulator tabungan & dana darurat
//   #/tips         Tips hemat keluarga
//
// window.__shotReady bernilai false selama halaman dirender dan true setelah
// tampil, supaya skrip screenshot tahu kapan menangkap layar.

import { dashboardView } from './dashboard.js';
import { budgetView, bindBudget } from './budget.js';
import { trackerView, bindTracker } from './tracker.js';
import { savingsView, bindSavings } from './savings.js';
import { tipsView, bindTips } from './tips.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.site-nav a')];

const ROUTES = {
  '/': { title: 'DompetKita — Anggaran Rumah Tangga Keluarga Santoso', render: dashboardView },
  '/anggaran': { title: 'Kalkulator Anggaran | DompetKita', render: budgetView, bind: bindBudget },
  '/pengeluaran': { title: 'Pelacak Pengeluaran | DompetKita', render: trackerView, bind: bindTracker },
  '/tabungan': { title: 'Kalkulator Tabungan & Dana Darurat | DompetKita', render: savingsView, bind: bindSavings },
  '/tips': { title: 'Tips Hemat Keluarga | DompetKita', render: tipsView, bind: bindTips },
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const page = ROUTES[route];
  document.title = page.title;
  app.innerHTML = page.render();
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    if (href === `#${route}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (page.bind) page.bind();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
