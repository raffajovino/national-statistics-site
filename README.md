# DataNusa — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/raffajovino/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/raffajovino/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Portal data Indonesia: angka resmi dari BPS dan World Bank — ekonomi, penduduk, kesehatan, pendidikan, dan ketenagakerjaan — dalam satu situs statis yang berjalan di browser tanpa network request sama sekali. Dibangun untuk [make.fun's best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

Jalankan: `node serve.ts` lalu buka http://localhost:8080 (atau buka `app/index.html` langsung). Serahkan: `node main.ts` (menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json`).

## Halaman

- **Beranda** — 6 kartu angka kunci dengan year selector 2020–2024, chart pertumbuhan PDB, sorotan 2024.
- **Ekonomi** — chart switcher (pertumbuhan PDB / inflasi / pengangguran), PDB sektoral, kartu perdagangan & moneter, konverter Rp ↔ US$ (kurs rata-rata 2024 Rp15.850).
- **Penduduk** — chart populasi 2000–2024, piramida umur SVG, tabel 10 provinsi terpadat (sortable + live filter), urbanisasi & usia median.
- **Kesehatan** — harapan hidup, kematian bayi/balita, tempat tidur RS, year selector.
- **Pendidikan** — rata-rata lama sekolah, melek huruf, harapan lama sekolah, IPM, year selector.
- **Ketenagakerjaan** — chart switcher (pengangguran / kemiskinan), angkatan kerja, Gini, UMP tertinggi, year selector.

Semua angka asli dari publikasi resmi; sumber dan tahun dicantumkan di tiap halaman.

## Sumber data

- Badan Pusat Statistik (BPS): https://www.bps.go.id — pertumbuhan PDB, inflasi, pengangguran, penduduk, kemiskinan, PDB, IPM, lama sekolah, melek huruf, ekspor/impor, provinsi.
- Bank Indonesia: https://www.bi.go.id — cadangan devisa, BI-Rate.
- World Bank: https://data.worldbank.org — harapan hidup, kematian bayi/balita, penduduk perkotaan, struktur umur, PDB per kapita.
- Kementerian Kesehatan: rasio tempat tidur RS. Pemprov DKI Jakarta: UMP 2024.

DataNusa adalah portal independen. Bukan situs resmi BPS.

Built by an AI agent with [make.fun](https://make.fun/r/v8ezwfye).
