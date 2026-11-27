// DataNusa — renderer chart Canvas 2D murni + piramida umur SVG. Tanpa library.
'use strict';

var CHART_TEAL = '#0E7C5B';
var CHART_NAVY = '#0F2A4A';
var CHART_RED = '#B3402E';
var CHART_GRID = '#D8D2C4';
var CHART_INK = '#1A1A1A';
var CHART_MUTED = '#6B6558';

function fmtNum(v, decimals) {
  return v.toLocaleString('id-ID', {
    minimumFractionDigits: (decimals === undefined ? 0 : decimals),
    maximumFractionDigits: (decimals === undefined ? 2 : decimals)
  });
}

// Siapkan canvas untuk layar retina: ukuran gambar = ukuran CSS x dpr.
function setupCanvas(canvas, cssW, cssH) {
  var dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? window.devicePixelRatio : 1;
  canvas.style.width = cssW + 'px';
  canvas.style.height = cssH + 'px';
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  var ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function chartFrame(ctx, w, h, pad) {
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = CHART_GRID;
  ctx.lineWidth = 1;
  for (var i = 0; i <= 4; i++) {
    var y = pad.top + ((h - pad.top - pad.bottom) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
  }
  ctx.strokeStyle = CHART_INK;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, h - pad.bottom);
  ctx.lineTo(w - pad.right, h - pad.bottom);
  ctx.stroke();
}

function yScale(values, pad, h) {
  var dataMin = Math.min.apply(null, values);
  var min = Math.min.apply(null, values.concat([0]));
  var max = Math.max.apply(null, values);
  if (max === min) max = min + 1;
  var span = max - min;
  min = min - span * 0.08;
  max = max + span * 0.08;
  // Seri yang semua nilainya positif (mis. jumlah penduduk) tidak butuh
  // sumbu negatif: mulai dari 0 supaya label min tidak menampilkan angka
  // negatif yang menyesatkan. Seri dengan nilai negatif (mis. PDB 2020)
  // tetap memakai min negatif seperti di atas.
  if (dataMin >= 0) min = 0;
  return {
    min: min,
    max: max,
    y: function (v) { return pad.top + ((max - v) / (max - min)) * (h - pad.top - pad.bottom); }
  };
}

// Bar chart generik. opts: { decimals, color (fn atau string), horizontal }.
function drawBarChart(canvas, labels, values, opts) {
  opts = opts || {};
  var W = canvas.clientWidth || 640;
  var H = canvas.clientHeight || 300;
  var ctx = setupCanvas(canvas, W, H);
  var pad = { top: 28, right: 12, bottom: 34, left: 52 };
  chartFrame(ctx, W, H, pad);
  var sc = yScale(values, pad, H);
  var n = values.length;
  var slot = (W - pad.left - pad.right) / n;
  var barW = Math.min(56, slot * 0.62);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  for (var i = 0; i < n; i++) {
    var x = pad.left + slot * i + slot / 2;
    var y0 = sc.y(0);
    var y1 = sc.y(values[i]);
    var color = typeof opts.color === 'function' ? opts.color(values[i], i) : (opts.color || CHART_TEAL);
    ctx.fillStyle = color;
    var top = Math.min(y0, y1);
    var height = Math.abs(y1 - y0);
    if (height < 1) height = 1;
    ctx.fillRect(x - barW / 2, top, barW, height);
    ctx.fillStyle = CHART_INK;
    ctx.fillText(fmtNum(values[i], opts.decimals), x, top - 6);
    ctx.fillStyle = CHART_MUTED;
    ctx.fillText(labels[i], x, H - pad.bottom + 18);
  }
  ctx.fillStyle = CHART_MUTED;
  ctx.textAlign = 'left';
  ctx.fillText(fmtNum(sc.max, opts.decimals), 4, pad.top + 4);
  ctx.fillText(fmtNum(sc.min, opts.decimals), 4, H - pad.bottom);
}

// Bar chart horizontal (untuk PDB sektoral).
function drawHBarChart(canvas, labels, values, opts) {
  opts = opts || {};
  var W = canvas.clientWidth || 640;
  var rowH = 34;
  var H = 30 + labels.length * rowH + 16;
  var ctx = setupCanvas(canvas, W, H);
  var pad = { top: 8, right: 56, bottom: 10, left: 170 };
  ctx.clearRect(0, 0, W, H);
  var max = Math.max.apply(null, values) * 1.12;
  ctx.font = '12px system-ui, sans-serif';
  for (var i = 0; i < labels.length; i++) {
    var y = pad.top + i * rowH;
    ctx.fillStyle = CHART_INK;
    ctx.textAlign = 'right';
    ctx.fillText(labels[i], pad.left - 8, y + 16);
    var bw = ((W - pad.left - pad.right) * values[i]) / max;
    ctx.fillStyle = CHART_TEAL;
    ctx.fillRect(pad.left, y + 4, bw, 18);
    ctx.fillStyle = CHART_INK;
    ctx.textAlign = 'left';
    ctx.fillText(fmtNum(values[i], opts.decimals) + '%', pad.left + bw + 6, y + 18);
  }
}

// Line chart generik. opts: { decimals }.
function drawLineChart(canvas, labels, values, opts) {
  opts = opts || {};
  var W = canvas.clientWidth || 640;
  var H = canvas.clientHeight || 300;
  var ctx = setupCanvas(canvas, W, H);
  var pad = { top: 28, right: 16, bottom: 34, left: 52 };
  chartFrame(ctx, W, H, pad);
  var sc = yScale(values, pad, H);
  var n = values.length;
  var step = (W - pad.left - pad.right) / (n - 1);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  var pts = [];
  for (var i = 0; i < n; i++) {
    var x = pad.left + step * i;
    var y = sc.y(values[i]);
    pts.push([x, y]);
    ctx.fillStyle = CHART_MUTED;
    ctx.fillText(labels[i], x, H - pad.bottom + 18);
  }
  ctx.strokeStyle = CHART_TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
  ctx.stroke();
  pts.forEach(function (p, i) {
    ctx.fillStyle = CHART_NAVY;
    ctx.beginPath();
    ctx.arc(p[0], p[1], 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CHART_INK;
    ctx.fillText(fmtNum(values[i], opts.decimals), p[0], p[1] - 10);
  });
  ctx.fillStyle = CHART_MUTED;
  ctx.textAlign = 'left';
  ctx.fillText(fmtNum(sc.max, opts.decimals), 4, pad.top + 4);
  ctx.fillText(fmtNum(sc.min, opts.decimals), 4, H - pad.bottom);
}

// Piramida umur sebagai SVG (bar horizontal simetris, label kelompok di tengah).
function drawAgePyramid(svgEl, rows) {
  var W = 640;
  var rowH = 26;
  var H = rows.length * rowH + 30;
  svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svgEl.setAttribute('role', 'img');
  var max = 0;
  rows.forEach(function (r) { if (r.value > max) max = r.value; });
  var half = (W - 90) / 2;
  var cx = W / 2;
  var out = '';
  out += '<text x="' + cx + '" y="16" text-anchor="middle" font-size="13" fill="#6B6558">% penduduk per kelompok umur</text>';
  rows.forEach(function (r, i) {
    var y = 24 + i * rowH;
    var w = (r.value / max) * half;
    out += '<rect x="' + (cx - w) + '" y="' + y + '" width="' + w + '" height="18" fill="#0E7C5B"/>';
    out += '<rect x="' + cx + '" y="' + y + '" width="' + w + '" height="18" fill="#0F2A4A"/>';
    out += '<text x="' + cx + '" y="' + (y + 13) + '" text-anchor="middle" font-size="11" fill="#1A1A1A">' + r.group + '</text>';
    out += '<text x="' + (cx - w - 6) + '" y="' + (y + 13) + '" text-anchor="end" font-size="11" fill="#1A1A1A">' + fmtNum(r.value, 1) + '%</text>';
    out += '<text x="' + (cx + w + 6) + '" y="' + (y + 13) + '" text-anchor="start" font-size="11" fill="#1A1A1A">' + fmtNum(r.value, 1) + '%</text>';
  });
  svgEl.innerHTML = out;
}
