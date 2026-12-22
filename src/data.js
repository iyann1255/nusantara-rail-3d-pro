// ============================================================================
// DATA: TRAINS, ROUTES, 3D SPLINE SAMPLER & CAREER STORAGE
// ============================================================================

export const TRAINS = [
  {
    id: 'cc206',
    code: 'CC206',
    name: 'CC206 Argo Eksekutif',
    type: 'Diesel-Elektrik',
    difficulty: 'Menengah',
    maxSpeed: 120,
    massTons: 420,
    maxTractionKN: 265,
    maxBrakeKN: 330,
    brakeRate: 1.0,
    cars: 6,
    colorBody: 0xf4f6f9,
    colorStripe: 0xea580c,
    colorStripe2: 0x1d4ed8,
    colorNose: 0xdc2626,
    cssBody: '#f4f6f9',
    cssStripe: '#ea580c',
    cssStripe2: '#1d4ed8',
    motorType: 'diesel',
    isElectric: false,
    isFreight: false,
    passengerCapacity: 420,
    fuelCapacityL: 3400,
    hornFreqs: [277.2, 349.2, 415.3],
    cabStyle: 'classic',
    desc: 'Lokomotif andalan KA Eksekutif jarak jauh dengan body putih-oranye-biru & klakson khas Nusantara.'
  },
  {
    id: 'krl205',
    code: 'KRL-205',
    name: 'KRL Commuter JR-205',
    type: 'KRL Listrik (EMU)',
    difficulty: 'Mudah',
    maxSpeed: 105,
    massTons: 310,
    maxTractionKN: 305,
    maxBrakeKN: 395,
    brakeRate: 1.35,
    cars: 7,
    colorBody: 0xcbd5e1,
    colorStripe: 0xdc2626,
    colorStripe2: 0xfacc15,
    colorNose: 0xb91c1c,
    cssBody: '#cbd5e1',
    cssStripe: '#dc2626',
    cssStripe2: '#facc15',
    motorType: 'vvvf',
    isElectric: true,
    isFreight: false,
    passengerCapacity: 960,
    energyBudgetKwh: 320,
    hornFreqs: [392.0, 493.9],
    cabStyle: 'commuter',
    desc: 'Body stainless steel mengkilap dengan pantograf & rem regeneratif gesit untuk jalur komuter.'
  },
  {
    id: 'whoosh',
    code: 'CR400AF',
    name: 'KCIC Whoosh High-Speed',
    type: 'Kereta Cepat 350 km/j',
    difficulty: 'Tantangan',
    maxSpeed: 350,
    massTons: 450,
    maxTractionKN: 530,
    maxBrakeKN: 650,
    brakeRate: 1.4,
    cars: 7,
    colorBody: 0xf1f5f9,
    colorStripe: 0xdc2626,
    colorStripe2: 0x1e293b,
    colorNose: 0xe2e8f0,
    cssBody: '#f1f5f9',
    cssStripe: '#dc2626',
    cssStripe2: '#1e293b',
    motorType: 'highspeed',
    isElectric: true,
    isFreight: false,
    passengerCapacity: 601,
    energyBudgetKwh: 950,
    hornFreqs: [330.0, 440.0],
    cabStyle: 'aero',
    desc: 'Kereta peluru aerodinamis 350 km/j dengan refleksi cat metalik & kabin modern.'
  },
  {
    id: 'cc205',
    code: 'CC205',
    name: 'CC205 Babaranjang Cargo',
    type: 'Kargo Berat Diesel',
    difficulty: 'Ekstrem',
    maxSpeed: 80,
    massTons: 1450,
    maxTractionKN: 415,
    maxBrakeKN: 345,
    brakeRate: 0.52,
    cars: 10,
    colorBody: 0x1e3a8a,
    colorStripe: 0xf97316,
    colorStripe2: 0xfacc15,
    colorNose: 0x1e40af,
    cssBody: '#1e3a8a',
    cssStripe: '#f97316',
    cssStripe2: '#facc15',
    motorType: 'diesel',
    isElectric: false,
    isFreight: true,
    passengerCapacity: 0,
    fuelCapacityL: 4800,
    hornFreqs: [196.0, 246.9, 293.7],
    cabStyle: 'freight',
    desc: '1.450 ton rangkaian gerbong batu bara! Rem angin lambat dan sangat terasa di turunan curam.'
  },
  {
    id: 'cc201',
    code: 'CC201',
    name: 'CC201 Vintage Ekspres',
    type: 'Diesel-Elektrik Klasik',
    difficulty: 'Menengah',
    maxSpeed: 100,
    massTons: 390,
    maxTractionKN: 235,
    maxBrakeKN: 305,
    brakeRate: 0.92,
    cars: 6,
    colorBody: 0xfef3c7,
    colorStripe: 0xdc2626,
    colorStripe2: 0x1d4ed8,
    colorNose: 0xdc2626,
    cssBody: '#fef3c7',
    cssStripe: '#dc2626',
    cssStripe2: '#1d4ed8',
    motorType: 'diesel',
    isElectric: false,
    isFreight: false,
    passengerCapacity: 380,
    fuelCapacityL: 3000,
    hornFreqs: [261.6, 329.6],
    cabStyle: 'classic',
    desc: 'Lokomotif legendaris Perumka berlivery krem-merah-biru dengan karakter tarikan diesel klasik Nusantara.'
  }
];

export const ROUTES = [
  {
    id: 'priangan',
    name: 'Lintas Priangan',
    subtitle: 'Cikampek – Purwakarta – Padalarang – Bandung',
    lengthM: 16500,
    scenery: 'mountain',
    electrified: false,
    recommendedTrain: 'cc206',
    difficulty: 'Menengah',
    desc: 'Jalur pegunungan 3D dengan bukit hijau, Terowongan Sasaksaat, & Viaduk Cikubang melintasi sungai.',
    stations: [
      { name: 'Stasiun Cikampek', code: 'CKP', distM: 0, side: 'right', stopSec: 0, schedSec: 0 },
      { name: 'Stasiun Purwakarta', code: 'PWK', distM: 3800, side: 'left', stopSec: 8, schedSec: 175 },
      { name: 'Stasiun Plered', code: 'PLD', distM: 7600, side: 'right', stopSec: 8, schedSec: 360 },
      { name: 'Stasiun Padalarang', code: 'PDL', distM: 12400, side: 'left', stopSec: 9, schedSec: 590 },
      { name: 'Stasiun Bandung', code: 'BD', distM: 16200, side: 'right', stopSec: 10, schedSec: 780 }
    ],
    speedZones: [
      { startM: 0, limit: 60 },
      { startM: 500, limit: 100 },
      { startM: 3300, limit: 70 },
      { startM: 4200, limit: 90 },
      { startM: 7900, limit: 65 },
      { startM: 10500, limit: 85 },
      { startM: 12000, limit: 60 },
      { startM: 12800, limit: 105 },
      { startM: 15600, limit: 55 }
    ],
    gradients: [
      { startM: 800, endM: 3200, grade: 1.4 },
      { startM: 4500, endM: 7200, grade: 2.2 },
      { startM: 8000, endM: 10200, grade: 1.6 },
      { startM: 10400, endM: 12100, grade: -1.8 },
      { startM: 13000, endM: 15500, grade: -1.4 }
    ],
    curves: [
      { startM: 1200, endM: 2500, curv: 0.42 },
      { startM: 4700, endM: 6100, curv: -0.65 },
      { startM: 8300, endM: 9400, curv: 0.55 },
      { startM: 10600, endM: 11800, curv: -0.48 },
      { startM: 13600, endM: 14900, curv: 0.36 }
    ],
    tunnels: [
      { startM: 8900, endM: 9800, name: 'Terowongan Sasaksaat' }
    ],
    bridges: [
      { startM: 5600, endM: 6220, name: 'Viaduk Cikubang' },
      { startM: 13800, endM: 14240, name: 'Jembatan Cimahi' }
    ],
    crossings: [
      { distM: 1950, name: 'JPL 14 Sadang' },
      { distM: 6850, name: 'JPL 32 Plered' },
      { distM: 11500, name: 'JPL 51 Cilame' },
      { distM: 14950, name: 'JPL 68 Ciroyom' }
    ],
    holdSignalDistM: 10850
  },
  {
    id: 'jabodetabek',
    name: 'Commuter Jabodetabek',
    subtitle: 'Bogor – Depok – Manggarai – Jakarta Kota',
    lengthM: 13200,
    scenery: 'urban',
    electrified: true,
    recommendedTrain: 'krl205',
    difficulty: 'Mudah',
    desc: 'Koridor komuter perkotaan dengan gedung bertingkat 3D, jaringan listrik aliran atas, & jadwal padat.',
    stations: [
      { name: 'Stasiun Bogor', code: 'BOO', distM: 0, side: 'right', stopSec: 0, schedSec: 0 },
      { name: 'Stasiun Citayam', code: 'CTA', distM: 2600, side: 'left', stopSec: 7, schedSec: 125 },
      { name: 'Stasiun Depok Baru', code: 'DPB', distM: 5200, side: 'right', stopSec: 7, schedSec: 255 },
      { name: 'Stasiun Pasar Minggu', code: 'PSM', distM: 8100, side: 'left', stopSec: 7, schedSec: 395 },
      { name: 'Stasiun Manggarai', code: 'MRI', distM: 10600, side: 'right', stopSec: 8, schedSec: 525 },
      { name: 'Stasiun Jakarta Kota', code: 'JAKK', distM: 12900, side: 'left', stopSec: 10, schedSec: 650 }
    ],
    speedZones: [
      { startM: 0, limit: 65 },
      { startM: 400, limit: 90 },
      { startM: 4800, limit: 75 },
      { startM: 5600, limit: 95 },
      { startM: 10000, limit: 55 },
      { startM: 11000, limit: 80 },
      { startM: 12300, limit: 50 }
    ],
    gradients: [
      { startM: 600, endM: 2200, grade: -0.7 },
      { startM: 5800, endM: 7600, grade: -0.5 },
      { startM: 10800, endM: 12200, grade: 0.6 }
    ],
    curves: [
      { startM: 1100, endM: 1900, curv: -0.32 },
      { startM: 3600, endM: 4500, curv: 0.36 },
      { startM: 6600, endM: 7400, curv: -0.4 },
      { startM: 9400, endM: 10200, curv: 0.45 }
    ],
    tunnels: [],
    bridges: [
      { startM: 6100, endM: 6440, name: 'Jembatan Ciliwung' },
      { startM: 11300, endM: 11900, name: 'Jalur Layang Gambir' }
    ],
    crossings: [
      { distM: 1400, name: 'JPL Kebon Pedes' },
      { distM: 3900, name: 'JPL Citayam' },
      { distM: 6950, name: 'JPL Lenteng Agung' },
      { distM: 9300, name: 'JPL Kalibata' }
    ],
    holdSignalDistM: 9700
  },
  {
    id: 'nusantara',
    name: 'Koridor Cepat Nusantara',
    subtitle: 'Halim – Karawang – Padalarang – Tegalluar',
    lengthM: 28000,
    scenery: 'highspeed',
    electrified: true,
    recommendedTrain: 'whoosh',
    difficulty: 'Tantangan',
    desc: 'Jalur kereta cepat modern di atas viaduk tinggi & terowongan panjang hingga 350 km/j!',
    stations: [
      { name: 'Stasiun Halim', code: 'HLM', distM: 0, side: 'right', stopSec: 0, schedSec: 0 },
      { name: 'Stasiun Karawang', code: 'KRW', distM: 8500, side: 'left', stopSec: 8, schedSec: 175 },
      { name: 'Stasiun Padalarang KCIC', code: 'PDL-H', distM: 19500, side: 'right', stopSec: 9, schedSec: 365 },
      { name: 'Stasiun Tegalluar', code: 'TGL', distM: 27400, side: 'left', stopSec: 10, schedSec: 515 }
    ],
    speedZones: [
      { startM: 0, limit: 120 },
      { startM: 800, limit: 300 },
      { startM: 2200, limit: 350 },
      { startM: 7200, limit: 180 },
      { startM: 9100, limit: 350 },
      { startM: 17800, limit: 200 },
      { startM: 20200, limit: 320 },
      { startM: 25800, limit: 140 }
    ],
    gradients: [
      { startM: 2000, endM: 6500, grade: 0.7 },
      { startM: 10000, endM: 16500, grade: 1.4 },
      { startM: 20500, endM: 25500, grade: -1.1 }
    ],
    curves: [
      { startM: 3200, endM: 5200, curv: 0.22 },
      { startM: 11200, endM: 13800, curv: -0.28 },
      { startM: 21500, endM: 24000, curv: 0.22 }
    ],
    tunnels: [
      { startM: 4200, endM: 5600, name: 'Terowongan Halim #1' },
      { startM: 13200, endM: 15800, name: 'Terowongan Gunung Bohong' }
    ],
    bridges: [
      { startM: 1400, endM: 3400, name: 'Viaduk Bekasi Timur' },
      { startM: 16200, endM: 18200, name: 'Jembatan Citarum KCIC' },
      { startM: 22000, endM: 24800, name: 'Viaduk Gedebage' }
    ],
    crossings: [],
    holdSignalDistM: 17500
  },
  {
    id: 'selatan',
    name: 'Lintas Selatan Jawa',
    subtitle: 'Yogyakarta – Klaten – Solo Balapan – Sragen – Madiun',
    lengthM: 19500,
    scenery: 'mountain',
    electrified: false,
    recommendedTrain: 'cc201',
    difficulty: 'Menengah',
    desc: 'Koridor ekspres selatan Jawa melintasi pedesaan hijau, Jembatan Bengawan Solo, & perlintasan sebidang hingga 115 km/j.',
    stations: [
      { name: 'Stasiun Yogyakarta', code: 'YK', distM: 0, side: 'right', stopSec: 0, schedSec: 0 },
      { name: 'Stasiun Klaten', code: 'KT', distM: 4600, side: 'left', stopSec: 8, schedSec: 195 },
      { name: 'Stasiun Solo Balapan', code: 'SLO', distM: 9600, side: 'right', stopSec: 9, schedSec: 405 },
      { name: 'Stasiun Sragen', code: 'SR', distM: 14500, side: 'left', stopSec: 8, schedSec: 615 },
      { name: 'Stasiun Madiun', code: 'MN', distM: 19200, side: 'right', stopSec: 10, schedSec: 820 }
    ],
    speedZones: [
      { startM: 0, limit: 60 },
      { startM: 500, limit: 110 },
      { startM: 4050, limit: 65 },
      { startM: 5000, limit: 115 },
      { startM: 9000, limit: 60 },
      { startM: 10100, limit: 115 },
      { startM: 13900, limit: 65 },
      { startM: 14950, limit: 115 },
      { startM: 18500, limit: 55 }
    ],
    gradients: [
      { startM: 1200, endM: 3600, grade: 0.9 },
      { startM: 6000, endM: 8400, grade: -0.8 },
      { startM: 10800, endM: 13400, grade: 1.3 },
      { startM: 15600, endM: 18000, grade: -1.1 }
    ],
    curves: [
      { startM: 1800, endM: 3100, curv: 0.34 },
      { startM: 6400, endM: 7900, curv: -0.42 },
      { startM: 11400, endM: 12800, curv: 0.38 },
      { startM: 16000, endM: 17400, curv: -0.35 }
    ],
    tunnels: [],
    bridges: [
      { startM: 2800, endM: 3180, name: 'Jembatan Kali Opak' },
      { startM: 10900, endM: 11650, name: 'Jembatan Bengawan Solo' },
      { startM: 16800, endM: 17220, name: 'Jembatan Kali Madiun' }
    ],
    crossings: [
      { distM: 1550, name: 'JPL 741 Prambanan' },
      { distM: 6650, name: 'JPL 112 Delanggu' },
      { distM: 12750, name: 'JPL 88 Masaran' },
      { distM: 17650, name: 'JPL 45 Barat' }
    ],
    holdSignalDistM: 13200
  }
];

export const SCENARIOS = [
  {
    id: 'badai-priangan',
    title: 'Badai Malam Priangan',
    subtitle: 'CC206 • Lintas Priangan • Malam & Hujan',
    badge: 'Tantangan Cuaca',
    difficulty: 'Sulit',
    icon: '⛈️',
    accentColor: '#38bdf8',
    desc: 'Kendalikan Argo Parahyangan menembus hujan deras di tanjakan Priangan. Waspadai roda selip & gunakan pasir [X]!',
    trainId: 'cc206',
    routeId: 'priangan',
    timeOfDay: 'night',
    weather: 'rain',
    dynamicEnv: false,
    sifaEnabled: true,
    mode: 'career',
    bonusXp: 250
  },
  {
    id: 'jam-sibuk-krl',
    title: 'Jam Sibuk Commuter',
    subtitle: 'KRL-205 • Jabodetabek • Kabut Pagi',
    badge: 'Jadwal Padat',
    difficulty: 'Menengah',
    icon: '🚇',
    accentColor: '#f59e0b',
    desc: 'Antar ratusan komuter pagi dari Bogor menuju Jakarta Kota menembus kabut tipis dengan rem regeneratif presisi.',
    trainId: 'krl205',
    routeId: 'jabodetabek',
    timeOfDay: 'morning',
    weather: 'fog',
    dynamicEnv: true,
    sifaEnabled: true,
    mode: 'career',
    bonusXp: 200
  },
  {
    id: 'whoosh-350',
    title: 'Kilat Senja Whoosh 350',
    subtitle: 'CR400AF • Koridor Nusantara • Senja',
    badge: 'Kecepatan Tinggi',
    difficulty: 'Tantangan',
    icon: '⚡',
    accentColor: '#ef4444',
    desc: 'Pacu kereta cepat hingga 350 km/j saat senja menuju malam & jaga kenyamanan penumpang di zona pengereman panjang.',
    trainId: 'whoosh',
    routeId: 'nusantara',
    timeOfDay: 'sunset',
    weather: 'clear',
    dynamicEnv: true,
    sifaEnabled: true,
    mode: 'career',
    bonusXp: 300
  },
  {
    id: 'babaranjang-curam',
    title: 'Babaranjang Turunan Curam',
    subtitle: 'CC205 (1.450t) • Lintas Priangan • Pagi',
    badge: 'Kargo Ekstrem',
    difficulty: 'Ekstrem',
    icon: '🪨',
    accentColor: '#f97316',
    desc: 'Tarik 1.450 ton gerbong batu bara mendaki Plered lalu tahan laju di turunan -1,8% tanpa kehabisan tekanan udara rem!',
    trainId: 'cc205',
    routeId: 'priangan',
    timeOfDay: 'morning',
    weather: 'clear',
    dynamicEnv: true,
    sifaEnabled: true,
    mode: 'career',
    bonusXp: 350
  }
];

export const ACHIEVEMENTS = [
  {
    id: 'perfect_stop',
    title: 'Presisi Peron',
    desc: 'Berhenti sempurna (≤ 6m dari papan STOP) di stasiun tujuan.',
    icon: '🎯',
    xpReward: 150
  },
  {
    id: 'zero_spad',
    title: 'Disiplin Sinyal',
    desc: 'Selesaikan perjalanan penuh tanpa satu pun pelanggaran sinyal merah (0 SPAD).',
    icon: '🚦',
    xpReward: 200
  },
  {
    id: 'speed_350',
    title: 'Kilat Nusantara 350',
    desc: 'Capai kecepatan 340+ km/j menggunakan KCIC Whoosh CR400AF.',
    icon: '⚡',
    xpReward: 250
  },
  {
    id: 'rain_master',
    title: 'Pawang Hujan',
    desc: 'Tuntaskan perjalanan dalam cuaca hujan tanpa SPAD & kenyamanan ≥ 80%.',
    icon: '🌧️',
    xpReward: 250
  },
  {
    id: 'freight_king',
    title: 'Raja Babaranjang',
    desc: 'Selesaikan rute penuh dengan rangkaian kargo berat CC205 (1.450 ton).',
    icon: '🚂',
    xpReward: 300
  },
  {
    id: 'eco_driver',
    title: 'Masinis Ramah Energi',
    desc: 'Tuntaskan perjalanan dengan kenyamanan ≥ 88% & regenerasi ≥ 10 kWh (listrik) atau sisa BBM ≥ 82% (diesel).',
    icon: '🌿',
    xpReward: 200
  }
];

export const RANKS = [
  { minXp: 0, title: 'Masinis Magang' },
  { minXp: 800, title: 'Masinis Muda' },
  { minXp: 2200, title: 'Masinis Madya' },
  { minXp: 4500, title: 'Masinis Senior' },
  { minXp: 8000, title: 'Kepala Masinis Nusantara' }
];

function normalizeCareer(parsed) {
  const safe = parsed && typeof parsed === 'object' ? parsed : {};
  return {
    xp: Number.isFinite(Number(safe.xp)) ? Math.max(0, Math.round(Number(safe.xp))) : 0,
    trips: Number.isFinite(Number(safe.trips)) ? Math.max(0, Math.round(Number(safe.trips))) : 0,
    bestScores: safe.bestScores && typeof safe.bestScores === 'object' ? { ...safe.bestScores } : {},
    achievements: Array.isArray(safe.achievements) ? Array.from(new Set(safe.achievements.filter(x => typeof x === 'string'))) : [],
    totalKm: Number.isFinite(Number(safe.totalKm)) ? Math.max(0, Math.round(Number(safe.totalKm) * 10) / 10) : 0
  };
}

export function loadCareer() {
  try {
    const raw = localStorage.getItem('nusantara_rail_sim_3d_v1');
    if (raw) return normalizeCareer(JSON.parse(raw));
  } catch (_) {}
  return normalizeCareer(null);
}

export function saveCareer(data) {
  try {
    localStorage.setItem('nusantara_rail_sim_3d_v1', JSON.stringify(normalizeCareer(data)));
  } catch (_) {}
}

export function getRankName(xp) {
  let r = RANKS[0].title;
  for (const rk of RANKS) if (xp >= rk.minXp) r = rk.title;
  return r;
}

export function getTrackGrade(route, distM) {
  for (const g of route.gradients) {
    if (distM >= g.startM && distM <= g.endM) {
      const edge = Math.min(distM - g.startM, g.endM - distM);
      return g.grade * Math.min(1, edge / 140);
    }
  }
  return 0;
}

export function getTrackCurv(route, distM) {
  for (const c of route.curves) {
    if (distM >= c.startM && distM <= c.endM) {
      const edge = Math.min(distM - c.startM, c.endM - distM);
      return c.curv * Math.min(1, edge / 180);
    }
  }
  return 0;
}

export function getSpeedLimit(route, distM, trainMaxSpeed) {
  let lim = route.speedZones[0].limit;
  for (const z of route.speedZones) {
    if (distM >= z.startM) lim = z.limit;
  }
  return Math.min(lim, trainMaxSpeed);
}

export function isInTunnel(route, distM) {
  return route.tunnels.some(t => distM >= t.startM && distM <= t.endM);
}

export function isOnBridge(route, distM) {
  return route.bridges.some(b => distM >= b.startM && distM <= b.endM);
}

// ============================================================================
// TRUE 3D TRACK SPLINE TABLE (O(1) sampling every 10m with linear interpolation)
// ============================================================================
export function buildTrackSpline(route) {
  const step = 10; // meters per sample
  const totalLen = route.lengthM + 400;
  const count = Math.ceil(totalLen / step) + 20;
  const startOffset = -200; // support train tail behind 0m

  const pts = new Array(count);
  let x = 0, y = 0, z = startOffset;
  let heading = 0; // radians (0 = heading along -Z)

  for (let i = 0; i < count; i++) {
    const d = startOffset + i * step;
    const curv = d > 0 ? getTrackCurv(route, d) : 0;
    const grade = d > 0 ? getTrackGrade(route, d) : 0;

    // Curvature turns heading smoothly (max ~0.00075 rad/m => gentle realistic railway curves)
    const yawRate = curv * 0.00085;
    const slope = grade / 100;

    const tx = Math.sin(heading);
    const tz = -Math.cos(heading);
    const ty = slope;
    const len = Math.hypot(tx, ty, tz);

    pts[i] = {
      d, x, y, z,
      tx: tx / len,
      ty: ty / len,
      tz: tz / len,
      rx: Math.cos(heading),
      rz: Math.sin(heading),
      heading,
      grade,
      curv
    };

    heading += yawRate * step;
    x += Math.sin(heading) * step;
    z -= Math.cos(heading) * step;
    y += slope * step;
  }

  return { step, startOffset, pts };
}

export function sampleSpline(spline, distM) {
  const rawIdx = (distM - spline.startOffset) / spline.step;
  const i0 = Math.max(0, Math.min(spline.pts.length - 2, Math.floor(rawIdx)));
  const f = Math.max(0, Math.min(1, rawIdx - i0));
  const a = spline.pts[i0];
  const b = spline.pts[i0 + 1];

  const tx = a.tx + (b.tx - a.tx) * f;
  const ty = a.ty + (b.ty - a.ty) * f;
  const tz = a.tz + (b.tz - a.tz) * f;
  const tLen = Math.hypot(tx, ty, tz) || 1;

  const rx = a.rx + (b.rx - a.rx) * f;
  const rz = a.rz + (b.rz - a.rz) * f;
  const rLen = Math.hypot(rx, rz) || 1;

  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    z: a.z + (b.z - a.z) * f,
    tx: tx / tLen,
    ty: ty / tLen,
    tz: tz / tLen,
    rx: rx / rLen,
    rz: rz / rLen,
    heading: a.heading + (b.heading - a.heading) * f,
    grade: a.grade + (b.grade - a.grade) * f,
    curv: a.curv + (b.curv - a.curv) * f
  };
}

export function buildSignalsForRoute(route) {
  const sigs = [];
  const spacing = route.id === 'nusantara' ? 2400 : 1450;
  for (let d = 900; d < route.lengthM - 500; d += spacing) {
    const nearSt = route.stations.some(s => Math.abs(s.distM - d) < 260);
    if (nearSt) continue;
    sigs.push({
      distM: d,
      aspect: 'GREEN',
      isHold: false,
      holdCleared: false,
      passed: false
    });
  }
  if (route.holdSignalDistM) {
    sigs.push({
      distM: route.holdSignalDistM,
      aspect: 'RED',
      isHold: true,
      holdCleared: false,
      holdWait: 0,
      passed: false
    });
    sigs.push({
      distM: route.holdSignalDistM - 1100,
      aspect: 'YELLOW',
      isHold: false,
      linkedHold: true,
      passed: false
    });
  }
  sigs.sort((a, b) => a.distM - b.distM);
  return sigs;
}
