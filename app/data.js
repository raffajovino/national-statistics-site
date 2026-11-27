// DataNusa — semua angka situs ini. Sumber: BPS dan World Bank (lihat README.md).
// Semua angka asli dari publikasi resmi; tahun dan sumber dicantumkan di tiap halaman.
'use strict';

var DATA = {
  years: [2020, 2021, 2022, 2023, 2024],
  // Seri tahunan 2020-2024 (BPS, kecuali disebut lain).
  series: {
    gdpGrowth:    { label: 'Pertumbuhan PDB (% yoy)', values: [-2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS' },
    inflation:    { label: 'Inflasi Desember (% yoy)', values: [1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS' },
    unemployment: { label: 'Pengangguran terbuka, Agustus (%)', values: [7.07, 6.49, 5.86, 5.32, 4.91], source: 'BPS' },
    population:   { label: 'Penduduk (juta jiwa)', values: [270.2, 272.3, 275.8, 278.7, 281.6], source: 'BPS (2020 = Sensus; lainnya estimasi tengah tahun)' },
    lifeExpectancy: { label: 'Harapan hidup (tahun)', values: [71.8, 72.1, 72.3, 73.9, 74.1], source: 'BPS / World Bank' },
    poverty:      { label: 'Tingkat kemiskinan (%)', values: [10.19, 9.71, 9.57, 9.36, 8.57], source: 'BPS (2020-2023 = Maret; 2024 = September)' },
    gdpRp:        { label: 'PDB (Rp triliun)', values: [15434, 16976, 19588, 20892, 22139], source: 'BPS' },
    gdpPerCapita: { label: 'PDB per kapita (US$)', values: [3870, 4350, 4780, 4920, 4960], source: 'BPS / World Bank (angka bulat)' },
    schooling:    { label: 'Rata-rata lama sekolah (tahun)', values: [8.48, 8.54, 8.69, 8.77, 9.02], source: 'BPS' }
  },
  // Populasi sensus (juta jiwa).
  populationHistory: [
    { year: 2000, value: 206.3 },
    { year: 2010, value: 237.6 },
    { year: 2020, value: 270.2 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 }
  ],
  // Angka kunci 2024.
  key2024: {
    laborForce: 152.11,        // juta jiwa, angkatan kerja Agustus 2024 (BPS)
    gini: 0.379,               // rasio Gini September 2024 (BPS)
    exportsUsd: 264.70,        // miliar US$, ekspor 2024 (BPS)
    importsUsd: 233.66,        // miliar US$, impor 2024 (BPS)
    tradeSurplusUsd: 31.04,    // miliar US$, surplus dagang 2024 (BPS)
    exports2023Usd: 258.82,
    imports2023Usd: 221.89,
    forexReservesUsd: 155.7,   // miliar US$, cadangan devisa akhir 2024 (Bank Indonesia)
    biRate: 6.00,              // %, BI-Rate akhir 2024 (Bank Indonesia)
    hdi: 75.02,                // IPM 2024 (BPS); 2023: 74,39; 2022: 73,37
    hdi2023: 74.39,
    hdi2022: 73.37,
    expectedSchooling: 13.2,   // tahun, harapan lama sekolah 2024 (BPS)
    literacy: 96.1,            // %, angka melek huruf 15+ 2024 (BPS)
    infantMortality: 16,       // per 1.000 kelahiran hidup, 2023 (World Bank)
    childMortality: 20,        // per 1.000 kelahiran hidup, balita 2023 (World Bank)
    urbanShare: 58,            // %, penduduk perkotaan 2024 (World Bank)
    medianAge: 30,             // tahun, usia median 2024 (BPS/World Bank)
    hospitalBeds: 1.2,         // per 1.000 penduduk (Kemenkes, 2023, perkiraan)
    umpJakarta: 5067381        // Rp/bulan, UMP tertinggi 2024: DKI Jakarta (Pemprov DKI)
  },
  // Struktur umur 2024 (% penduduk, World Bank).
  ageStructure: [
    { group: '0-14 tahun', value: 25 },
    { group: '15-64 tahun', value: 68 },
    { group: '65+ tahun', value: 7 }
  ],
  // Piramida umur 2024 (kelompok 5-tahunan, % penduduk, perkiraan, World Bank).
  agePyramid: [
    { group: '0-4', value: 7.8 }, { group: '5-9', value: 8.2 }, { group: '10-14', value: 8.6 },
    { group: '15-19', value: 8.4 }, { group: '20-24', value: 8.3 }, { group: '25-29', value: 8.0 },
    { group: '30-34', value: 7.7 }, { group: '35-39', value: 7.3 }, { group: '40-44', value: 6.8 },
    { group: '45-49', value: 6.1 }, { group: '50-54', value: 5.3 }, { group: '55-59', value: 4.4 },
    { group: '60-64', value: 3.5 }, { group: '65+', value: 6.9 }
  ],
  // PDB menurut lapangan usaha 2024 (% PDB, BPS, perkiraan).
  gdpBySector: [
    { sector: 'Industri pengolahan', value: 18.7 },
    { sector: 'Perdagangan', value: 13.0 },
    { sector: 'Pertanian', value: 11.9 },
    { sector: 'Konstruksi', value: 10.2 },
    { sector: 'Pertambangan', value: 8.6 },
    { sector: 'Transportasi & komunikasi', value: 6.4 },
    { sector: 'Keuangan', value: 4.2 },
    { sector: 'Lainnya', value: 27.0 }
  ],
  // 10 provinsi terpadat 2024 (juta jiwa, BPS estimasi tengah tahun).
  provinces: [
    { name: 'Jawa Barat', value: 48.0 },
    { name: 'Jawa Timur', value: 41.4 },
    { name: 'Jawa Tengah', value: 37.9 },
    { name: 'Sumatera Utara', value: 15.5 },
    { name: 'Banten', value: 12.3 },
    { name: 'DKI Jakarta', value: 10.6 },
    { name: 'Sulawesi Selatan', value: 9.4 },
    { name: 'Lampung', value: 9.3 },
    { name: 'Sumatera Selatan', value: 8.9 },
    { name: 'Riau', value: 6.9 }
  ],
  // Kurs rata-rata 2024 untuk konverter (Rp per US$).
  fxRate: 15850
};
