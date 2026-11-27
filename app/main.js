// DataNusa — semua kontrol interaktif: nav aktif, year selector, chart
// switcher, tabel sortable + filter, dan konverter mata uang. JS murni.
'use strict';

function $(sel, root) { return (root || document).querySelector(sel); }
function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

function fmtID(v, decimals) {
  return Number(v).toLocaleString('id-ID', {
    minimumFractionDigits: (decimals === undefined ? 0 : decimals),
    maximumFractionDigits: (decimals === undefined ? 2 : decimals)
  });
}

function yearIndex(year) { return DATA.years.indexOf(Number(year)); }

document.addEventListener('DOMContentLoaded', function () {
  // 7. Nav aktif: tandai link halaman yang sedang dibuka.
  var here = window.location.pathname.split('/').pop() || 'index.html';
  $all('.nav a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.classList.add('active');
  });

  // 1. Year selector: ganti tahun -> angka kartu utama berubah (data.js).
  $all('#year-select').forEach(function (select) {
    select.addEventListener('change', function () {
      var idx = yearIndex(select.value);
      if (idx < 0) return;
      document.body.setAttribute('data-year', select.value);
      var label = $('#year-focus');
      if (label) label.textContent = 'Tahun fokus: ' + select.value;
      $all('[data-series]').forEach(function (el) {
        var key = el.getAttribute('data-series');
        var s = DATA.series[key];
        if (!s) return;
        var dec = Number(el.getAttribute('data-decimals') || 0);
        var suffix = el.getAttribute('data-suffix') || '';
        el.textContent = fmtID(s.values[idx], dec) + suffix;
      });
    });
  });

  // 2. Chart switcher Ekonomi: 3 tombol menggambar ulang chart utama.
  var econChart = $('#econ-main-chart');
  if (econChart) {
    var econSeries = {
      gdpGrowth: { key: 'gdpGrowth', decimals: 2, color: function (v) { return v < 0 ? '#B3402E' : '#0E7C5B'; } },
      inflation: { key: 'inflation', decimals: 2 },
      unemployment: { key: 'unemployment', decimals: 2 }
    };
    var econTitle = $('#econ-chart-title');
    function drawEcon(which) {
      var cfg = econSeries[which];
      var s = DATA.series[cfg.key];
      drawBarChart(econChart, DATA.years.map(String), s.values, { decimals: cfg.decimals, color: cfg.color });
      if (econTitle) econTitle.textContent = s.label + ' 2020-2024';
      $all('[data-econ-switch]').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-econ-switch') === which);
      });
    }
    $all('[data-econ-switch]').forEach(function (b) {
      b.addEventListener('click', function () { drawEcon(b.getAttribute('data-econ-switch')); });
    });
    drawEcon('gdpGrowth');
  }

  // 6. Chart switcher Ketenagakerjaan: pengangguran / kemiskinan.
  var workChart = $('#work-main-chart');
  if (workChart) {
    var workSeries = {
      unemployment: { key: 'unemployment', decimals: 2 },
      poverty: { key: 'poverty', decimals: 2 }
    };
    var workTitle = $('#work-chart-title');
    function drawWork(which) {
      var cfg = workSeries[which];
      var s = DATA.series[cfg.key];
      drawLineChart(workChart, DATA.years.map(String), s.values, { decimals: cfg.decimals });
      if (workTitle) workTitle.textContent = s.label + ' 2020-2024';
      $all('[data-work-switch]').forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-work-switch') === which);
      });
    }
    $all('[data-work-switch]').forEach(function (b) {
      b.addEventListener('click', function () { drawWork(b.getAttribute('data-work-switch')); });
    });
    drawWork('unemployment');
  }

  // Chart statis per halaman (digambar sekali saat load).
  var homeChart = $('#home-gdp-chart');
  if (homeChart) {
    drawBarChart(homeChart, DATA.years.map(String), DATA.series.gdpGrowth.values, {
      decimals: 2,
      color: function (v) { return v < 0 ? '#B3402E' : '#0E7C5B'; }
    });
  }
  var sectorChart = $('#sector-chart');
  if (sectorChart) {
    drawHBarChart(sectorChart,
      DATA.gdpBySector.map(function (r) { return r.sector; }),
      DATA.gdpBySector.map(function (r) { return r.value; }),
      { decimals: 1 });
  }
  var popChart = $('#pop-chart');
  if (popChart) {
    drawBarChart(popChart,
      DATA.populationHistory.map(function (r) { return String(r.year); }),
      DATA.populationHistory.map(function (r) { return r.value; }),
      { decimals: 1 });
  }
  var pyramid = $('#age-pyramid');
  if (pyramid) drawAgePyramid(pyramid, DATA.agePyramid);
  var lifeChart = $('#life-chart');
  if (lifeChart) {
    drawLineChart(lifeChart, DATA.years.map(String), DATA.series.lifeExpectancy.values, { decimals: 1 });
  }
  var schoolChart = $('#school-chart');
  if (schoolChart) {
    drawBarChart(schoolChart, DATA.years.map(String), DATA.series.schooling.values, { decimals: 2 });
  }

  // 3. Tabel provinsi sortable + 4. live filter (Penduduk).
  var provTable = $('#province-table');
  if (provTable) {
    var tbody = provTable.querySelector('tbody');
    var rows = $all('tr', tbody);
    var sortKey = null;
    var sortAsc = true;
    var filterText = '';
    function applyTable() {
      var shown = rows.filter(function (tr) {
        return tr.dataset.name.toLowerCase().indexOf(filterText) !== -1;
      });
      if (sortKey === 'name') {
        shown.sort(function (a, b) {
          return sortAsc ? a.dataset.name.localeCompare(b.dataset.name, 'id') : b.dataset.name.localeCompare(a.dataset.name, 'id');
        });
      } else if (sortKey === 'value') {
        shown.sort(function (a, b) {
          var d = Number(a.dataset.value) - Number(b.dataset.value);
          return sortAsc ? d : -d;
        });
      }
      rows.forEach(function (tr) { tr.style.display = 'none'; });
      shown.forEach(function (tr) { tr.style.display = ''; tbody.appendChild(tr); });
      var empty = $('#province-empty');
      if (empty) empty.style.display = shown.length === 0 ? '' : 'none';
      $all('th[data-sort]', provTable).forEach(function (th) {
        var key = th.getAttribute('data-sort');
        var arrow = th.querySelector('.arrow');
        if (arrow) arrow.textContent = sortKey === key ? (sortAsc ? ' ▲' : ' ▼') : '';
      });
    }
    $all('th[data-sort]', provTable).forEach(function (th) {
      th.style.cursor = 'pointer';
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-sort');
        if (sortKey === key) sortAsc = !sortAsc;
        else { sortKey = key; sortAsc = true; }
        applyTable();
      });
    });
    var filterInput = $('#province-filter');
    if (filterInput) {
      filterInput.addEventListener('input', function () {
        filterText = filterInput.value.trim().toLowerCase();
        applyTable();
      });
    }
    applyTable();
  }

  // 5. Konverter mata uang Rp <-> US$ (kurs rata-rata 2024: Rp15.850/US$).
  var fxForm = $('#fx-form');
  if (fxForm) {
    var fxInput = $('#fx-amount');
    var fxResult = $('#fx-result');
    var fxDir = 'toUsd';
    $all('[data-fx-dir]').forEach(function (b) {
      b.addEventListener('click', function () {
        fxDir = b.getAttribute('data-fx-dir');
        $all('[data-fx-dir]').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        fxResult.textContent = '';
      });
    });
    fxForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = fxInput.value.trim().replace(/\./g, '').replace(',', '.');
      var amount = Number(raw);
      if (!raw || isNaN(amount) || amount <= 0) {
        fxResult.textContent = 'Masukkan angka yang valid.';
        return;
      }
      if (fxDir === 'toUsd') {
        var usd = amount / DATA.fxRate;
        fxResult.textContent = 'Rp' + fmtID(amount) + ' = US$' + fmtID(usd, 2) + ' (kurs Rp' + fmtID(DATA.fxRate) + '/US$)';
      } else {
        var idr = amount * DATA.fxRate;
        fxResult.textContent = 'US$' + fmtID(amount, 2) + ' = Rp' + fmtID(idr) + ' (kurs Rp' + fmtID(DATA.fxRate) + '/US$)';
      }
    });
  }
});
