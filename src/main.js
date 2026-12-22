import './style.css';
import {
  TRAINS,
  ROUTES,
  SCENARIOS,
  ACHIEVEMENTS,
  loadCareer,
  getRankName,
  getTrackGrade
} from './data.js';
import {
  createSimState,
  resetTripState,
  stepSimulation,
  ackSifa as physicsAckSifa,
  toggleDoors as physicsToggleDoors,
  computeTripSummary,
  formatClock
} from './physics.js';
import { SoundEngine } from './sound.js';
import { World3DPro } from './world3d.js';

const sound = new SoundEngine();
const gameCanvas = document.getElementById('game-canvas');
const radarCanvas = document.getElementById('radar-canvas');
const rCtx = radarCanvas.getContext('2d');
const speedoCanvas = document.getElementById('speedo-canvas');
const sCtx = speedoCanvas.getContext('2d');

let world3d = null;
try {
  world3d = new World3DPro(gameCanvas);
} catch (err) {
  console.error('WebGL2 init error:', err);
}

const CAMERAS = [
  { id: 'cab', label: '🎥 Kabin 3D' },
  { id: 'chase', label: '🎥 Chase 3D' },
  { id: 'side', label: '🎥 Sinematik' },
  { id: 'drone', label: '🎥 Drone 3D' }
];
const QUALITIES = [
  { id: 'ultra', label: '✨ Ultra' },
  { id: 'high', label: '⚡ High' },
  { id: 'medium', label: '🪶 Medium' }
];

const sim = createSimState();
let timetableOpen = false;
let photoMode = false;
let isLaunching = false;

function showToast(msg, delta = 0, tone = 'info') {
  const container = document.getElementById('toast-container');
  const div = document.createElement('div');
  const bg = tone === 'success' ? 'rgba(6,78,59,0.92);border:1px solid rgba(52,211,153,0.6);color:#d1fae5'
           : tone === 'danger'  ? 'rgba(127,29,29,0.94);border:1px solid rgba(248,113,113,0.7);color:#fee2e2'
           : tone === 'warn'    ? 'rgba(120,53,15,0.92);border:1px solid rgba(251,191,36,0.7);color:#fef3c7'
           : 'rgba(15,23,42,0.92);border:1px solid rgba(255,255,255,0.2);color:#f8fafc';
  const badge = delta > 0 ? `<span style="padding:2px 6px;border-radius:5px;background:#10b981;color:#052e16;font-weight:900">+${delta}</span>`
              : delta < 0 ? `<span style="padding:2px 6px;border-radius:5px;background:#ef4444;color:#fff;font-weight:900">${delta}</span>` : '';
  div.className = 'toast-item';
  div.style.cssText = `background:${bg}`;
  div.innerHTML = `<span>${msg}</span>${badge}`;
  container.appendChild(div);
  while (container.children.length > 3) container.removeChild(container.firstChild);
  setTimeout(() => {
    div.style.opacity = '0';
    div.style.transform = 'translateY(-6px)';
    setTimeout(() => div.remove(), 320);
  }, 4200);
}

const simCallbacks = {
  onEvent(msg, delta, tone) {
    showToast(msg, delta, tone);
  },
  onToast(msg, delta, tone) {
    showToast(msg, delta, tone);
  },
  onChime(type) {
    sound.playChime(type);
  },
  onBrakeHiss(intensity) {
    sound.playBrakeHiss(intensity);
  },
  onPA(text) {
    sound.announcePA(text, { chime: false });
  },
  onTunnelTransition(_entering, speedKmh) {
    sound.playTunnelBoom(speedKmh);
  },
  onEnvChange(timeOfDay, weather) {
    if (world3d) world3d.applyEnvironment(timeOfDay, weather);
    syncControlsUI();
  },
  onFinish() {
    finishTrip();
  }
};

function ackSifa() {
  physicsAckSifa(sim, simCallbacks);
}

function toggleDoors() {
  const changed = physicsToggleDoors(sim, simCallbacks);
  if (changed) {
    sound.playSwitchClick('toggle');
    syncControlsUI();
    if (timetableOpen) renderTimetable();
  }
}

function resizeCanvases() {
  const wrap = document.getElementById('viewport-wrap');
  const w = wrap.clientWidth || 800;
  const h = wrap.clientHeight || 480;
  if (world3d) world3d.resize(w, h);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rw = radarCanvas.clientWidth || 500;
  const rh = radarCanvas.clientHeight || 34;
  radarCanvas.width = Math.floor(rw * dpr);
  radarCanvas.height = Math.floor(rh * dpr);
  rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function setPhotoMode(enabled) {
  photoMode = Boolean(enabled);
  const hudEls = [
    'hud-top',
    'cab-console',
    'radar-strip',
    'toast-container',
    'alert-overlay'
  ];
  hudEls.forEach(id => {
    document.getElementById(id).classList.toggle('hidden', photoMode);
  });
  if (photoMode) {
    document.getElementById('station-banner').classList.add('hidden');
    document.getElementById('timetable-drawer').classList.add('hidden');
  } else if (timetableOpen) {
    document.getElementById('timetable-drawer').classList.remove('hidden');
  }
  document.getElementById('btn-exit-photo').classList.toggle('hidden', !photoMode);
  resizeCanvases();
  requestAnimationFrame(resizeCanvases);
}

function togglePhotoMode() {
  if (!sim.running) return;
  sound.playSwitchClick('button');
  setPhotoMode(!photoMode);
  if (!photoMode) {
    showToast('HUD ditampilkan kembali', 0, 'info');
  }
}

function toggleTimetable(forceState) {
  if (!sim.running) return;
  const next = typeof forceState === 'boolean' ? forceState : !timetableOpen;
  if (next && photoMode) setPhotoMode(false);
  timetableOpen = next;
  document.getElementById('timetable-drawer').classList.toggle('hidden', !timetableOpen);
  document.getElementById('btn-timetable').classList.toggle('btn-active', timetableOpen);
  if (timetableOpen) renderTimetable();
}

function renderTimetable() {
  const titleEl = document.getElementById('tt-route-title');
  const clockEl = document.getElementById('tt-clock');
  const sumEl = document.getElementById('tt-stops-summary');
  const listEl = document.getElementById('timetable-list');

  const expectedStops = Math.max(1, sim.route.stations.length - 1);
  const doneStops = sim.stationLog.filter(s => s.status === 'done').length;

  titleEl.textContent = `${sim.route.name} (${sim.train.code})`;
  clockEl.textContent = formatClock(sim.elapsedSec);
  sumEl.textContent = `${doneStops} / ${expectedStops} Stasiun`;

  listEl.innerHTML = sim.stationLog.map(row => {
    const isNext = row.idx === sim.nextStationIdx && row.status === 'upcoming';
    let rowCls = '';
    let badgeText = 'Berikutnya';
    let badgeStyle = 'background:rgba(148,163,184,0.2);color:#cbd5e1';

    if (row.status === 'origin') {
      badgeText = 'Asal';
      badgeStyle = 'background:rgba(56,189,248,0.2);color:#38bdf8';
    } else if (row.status === 'boarding') {
      rowCls = 'tt-boarding';
      badgeText = '⏳ Boarding';
      badgeStyle = 'background:rgba(245,158,11,0.28);color:#fde68a';
    } else if (row.status === 'done') {
      rowCls = 'tt-done';
      badgeText = '✓ Selesai';
      badgeStyle = 'background:rgba(16,185,129,0.26);color:#6ee7b7';
    } else if (row.status === 'missed') {
      rowCls = 'tt-missed';
      badgeText = '✕ Terlewat';
      badgeStyle = 'background:rgba(239,68,68,0.28);color:#fca5a5';
    } else if (isNext) {
      rowCls = 'tt-active';
      badgeText = '➜ Tujuan Berikutnya';
      badgeStyle = 'background:rgba(56,189,248,0.28);color:#7dd3fc';
    } else {
      badgeText = 'Terjadwal';
    }

    const schedStr = formatClock(row.schedSec);
    const actualStr = row.actualSec !== null ? formatClock(row.actualSec) : '—';
    let detailStr = `KM ${(row.distM / 1000).toFixed(1)}`;
    if (row.status === 'done' || row.status === 'boarding') {
      const delayTxt = row.delaySec <= 20 ? 'Tepat' : `+${row.delaySec}s`;
      const errTxt = row.stopErrorM !== null ? ` • ±${row.stopErrorM}m` : '';
      const paxTxt = (!sim.train.isFreight && (row.boarded || row.alighted)) ? ` • -${row.alighted}/+${row.boarded}` : '';
      detailStr += ` • ${delayTxt}${errTxt}${paxTxt}`;
    } else if (row.status === 'origin' && !sim.train.isFreight) {
      detailStr += ` • Awal ${row.boarded} pnp`;
    }

    return `
      <div class="tt-row ${rowCls} tabular">
        <div class="panel-row">
          <div style="display:flex;align-items:center;gap:6px;min-width:0">
            <span class="mono" style="padding:1px 5px;border-radius:4px;background:rgba(255,255,255,0.1);font-size:10px;font-weight:800">${row.code}</span>
            <strong style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${row.name}</strong>
          </div>
          <span class="tt-status-badge" style="${badgeStyle}">${badgeText}</span>
        </div>
        <div class="panel-row" style="font-size:11px;color:var(--muted)">
          <span>${detailStr}</span>
          <span class="mono">Jadwal <strong style="color:var(--fg)">${schedStr}</strong> • Tiba <strong style="color:${row.actualSec !== null ? '#34d399' : 'var(--muted)'}">${actualStr}</strong></span>
        </div>
      </div>`;
  }).join('');
}

async function startNewTrip(opts = {}) {
  if (isLaunching) return;
  isLaunching = true;

  const startBtn = document.getElementById('btn-start-game');
  startBtn.textContent = '⏳ Memuat HDRI & Tekstur PBR...';
  startBtn.disabled = true;

  try {
    const launchOpts = { ...opts };
    if (!launchOpts.scenarioId) {
      launchOpts.scenarioId = null;
      launchOpts.sifaEnabled = document.getElementById('opt-sifa').checked;
      launchOpts.dynamicEnv = document.getElementById('opt-dynamic-env').checked;
    }

    resetTripState(sim, launchOpts);
    // Hold simulation loop until 3D route & PBR/HDRI assets finish loading
    sim.running = false;
    sim.paused = true;
    sound.stopHorn();
    sound.stopPA();

    // Sync menu checkboxes in case a scenario overrode them
    document.getElementById('opt-sifa').checked = sim.sifaEnabled;
    document.getElementById('opt-dynamic-env').checked = sim.dynamicEnv;

    photoMode = false;
    timetableOpen = false;

    if (world3d) {
      world3d.setQuality(sim.quality);
      await world3d.buildRouteWorld(
        sim.route, sim.spline, sim.signals, sim.train,
        sim.aiTrains, sim.timeOfDay, sim.weather
      );
      if (typeof world3d.resetCameraLook === 'function') {
        world3d.resetCameraLook();
      }
    }

    document.getElementById('menu-overlay').classList.add('hidden');
    document.getElementById('summary-overlay').classList.add('hidden');
    document.getElementById('achievements-overlay').classList.add('hidden');
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('btn-exit-photo').classList.add('hidden');
    document.getElementById('timetable-drawer').classList.add('hidden');
    document.getElementById('station-banner').classList.add('hidden');
    document.getElementById('btn-timetable').classList.remove('btn-active');

    document.getElementById('hud-top').classList.remove('hidden');
    document.getElementById('cab-console').classList.remove('hidden');
    document.getElementById('radar-strip').classList.remove('hidden');
    document.getElementById('toast-container').classList.remove('hidden');
    document.getElementById('alert-overlay').classList.remove('hidden');
    document.getElementById('btn-resume-trip').classList.remove('hidden');
    document.getElementById('btn-pause').textContent = '⏸';

    const sc = sim.scenarioId ? SCENARIOS.find(s => s.id === sim.scenarioId) : null;
    const scBadge = document.getElementById('hud-scenario-badge');
    if (sc) {
      scBadge.textContent = `${sc.icon} ${sc.title}`;
      scBadge.classList.remove('hidden');
    } else {
      scBadge.classList.add('hidden');
    }

    sim.running = true;
    sim.paused = false;

    sound.init();
    sound.setEnabled(document.getElementById('opt-sound').checked);
    sound.setVoiceEnabled(document.getElementById('opt-pa').checked);
    sound.stopPA();
    sound.lastClackDist = 0;

    resizeCanvases();
    syncControlsUI();
    renderTimetable();
    renderRadar();
    renderSpeedometer();
    lastHudMs = 0;
    updateHUD(performance.now());

    const realCount = world3d ? Object.values(world3d.assets.loadedRealAssets).filter(Boolean).length : 0;
    const startMsg = sc
      ? `Misi "${sc.title}" dimulai! Berangkat dari ${sim.route.stations[0].name} — lepas rem [A] & gas [W].`
      : realCount > 0
        ? `HDRI & PBR 1K aktif! Berangkat dari ${sim.route.stations[0].name} — lepas rem [A] & gas [W].`
        : `Berangkat dari ${sim.route.stations[0].name} — lepas rem [A] & naikkan gas [W]!`;
    showToast(startMsg, 0, 'info');
    sound.playChime('depart');

    const firstTarget = sim.route.stations[1];
    if (!sim.train.isFreight && firstTarget) {
      sound.announcePA(
        `Selamat datang di ${sim.train.name}. Kereta segera diberangkatkan dari ${sim.route.stations[0].name} menuju ${firstTarget.name}.`,
        { chime: false }
      );
    }
  } finally {
    startBtn.textContent = '🚆 BERANGKATKAN KERETA 3D';
    startBtn.disabled = false;
    isLaunching = false;
  }
}

function finishTrip() {
  sound.stopHorn();
  sound.stopPA();
  if (photoMode) setPhotoMode(false);
  if (timetableOpen) toggleTimetable(false);

  const summary = computeTripSummary(sim);
  document.getElementById('btn-resume-trip').classList.add('hidden');
  sound.update(sim);
  refreshCareerUI();

  const sc = sim.scenarioId ? SCENARIOS.find(s => s.id === sim.scenarioId) : null;
  document.getElementById('sum-route').textContent = sc
    ? `${sc.icon} ${sc.title} • ${sim.route.name}`
    : `${sim.route.name} • ${sim.train.name}`;

  const gEl = document.getElementById('sum-grade');
  gEl.textContent = summary.grade;
  gEl.style.background = summary.gradeColor;

  const achBox = document.getElementById('sum-achievements');
  if (summary.newlyUnlockedAchievements && summary.newlyUnlockedAchievements.length > 0) {
    achBox.className = 'sum-ach-banner';
    achBox.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:#fde68a;text-transform:uppercase">🏅 Medali Baru Terbuka (+${summary.achBonusXp} XP)</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${summary.newlyUnlockedAchievements.map(a => `
          <span style="padding:3px 8px;border-radius:6px;background:rgba(15,23,42,0.75);border:1px solid rgba(251,191,36,0.45);font-size:12px;font-weight:700">
            ${a.icon} ${a.title} (+${a.xpReward} XP)
          </span>`).join('')}
      </div>`;
  } else {
    achBox.className = 'hidden';
    achBox.innerHTML = '';
  }

  const st = summary.stats;
  const energyLabel = sim.train.isElectric ? 'Energi & Regen' : 'Sisa BBM Diesel';
  const energyVal = sim.train.isElectric
    ? `${st.fuelPct}% (+${st.regenKwh.toFixed(1)} kWh)`
    : `${st.fuelPct}%`;
  const xpSub = summary.scenarioBonusXp > 0
    ? ` <span style="font-size:11px;color:#fcd34d">(+${summary.scenarioBonusXp} Misi)</span>`
    : '';

  document.getElementById('sum-stats').innerHTML = `
    <div class="card"><div style="font-size:11px;color:var(--muted)">Skor Total</div><strong style="font-size:18px;color:var(--sky)">${summary.score.toLocaleString('id-ID')}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">XP Diperoleh</div><strong style="font-size:18px;color:var(--emerald)">+${summary.xpGain} XP</strong>${xpSub}</div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Jarak / Waktu</div><strong class="mono" style="font-size:14px">${st.distKm.toFixed(1)} km • ${formatClock(st.elapsedSec)}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Kenyamanan</div><strong style="font-size:15px">${st.comfort}%</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Kecepatan Maks</div><strong class="mono" style="font-size:15px">${st.maxSpeedKmh} km/j</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">${energyLabel}</div><strong class="mono" style="font-size:14px;color:#34d399">${energyVal}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Stasiun Tepat Waktu</div><strong style="font-size:15px">${st.onTimeStops} / ${st.expectedStops}</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Berhenti Sempurna</div><strong style="font-size:15px;color:#fcd34d">${st.perfectStops}× (≤6m)</strong></div>
    <div class="card"><div style="font-size:11px;color:var(--muted)">Pelanggaran Sinyal</div><strong style="font-size:15px;color:${st.spadCount > 0 ? '#ef4444' : '#10b981'}">${st.spadCount}</strong></div>
  `;

  document.getElementById('sum-events').innerHTML = sim.eventsLog.slice(0, 14).map(ev => {
    const dStr = ev.delta > 0 ? `<strong style="color:#10b981">+${ev.delta}</strong>`
               : ev.delta < 0 ? `<strong style="color:#ef4444">${ev.delta}</strong>` : '';
    return `<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0"><span class="mono" style="color:var(--muted)">${ev.time}</span><span style="flex:1">${ev.msg}</span>${dStr}</div>`;
  }).join('') || 'Perjalanan selesai.';

  document.getElementById('summary-overlay').classList.remove('hidden');
  document.getElementById('station-banner').classList.add('hidden');
}

function renderRadar() {
  if (photoMode) return;
  const W = radarCanvas.clientWidth, H = radarCanvas.clientHeight;
  if (!W || !H) return;
  rCtx.clearRect(0, 0, W, H);
  const lookAhead = 2500, baseY = H * 0.68;

  rCtx.beginPath(); rCtx.moveTo(0, baseY);
  let elev = 0;
  for (let px = 0; px <= W; px += 8) {
    elev += getTrackGrade(sim.route, sim.distM + (px / W) * lookAhead) * 0.08;
    rCtx.lineTo(px, Math.max(8, Math.min(H - 6, baseY - elev * 2.5)));
  }
  rCtx.strokeStyle = 'rgba(148,163,184,0.72)'; rCtx.lineWidth = 2; rCtx.stroke();

  for (const t of sim.route.tunnels) {
    const x1 = ((t.startM - sim.distM) / lookAhead) * W, x2 = ((t.endM - sim.distM) / lookAhead) * W;
    if (x2 > 0 && x1 < W) { rCtx.fillStyle = 'rgba(100,116,139,0.45)'; rCtx.fillRect(Math.max(0, x1), 2, Math.min(W, x2) - Math.max(0, x1), H - 4); }
  }
  for (const cr of sim.route.crossings) {
    const x = ((cr.distM - sim.distM) / lookAhead) * W;
    if (x >= 0 && x <= W) { rCtx.fillStyle = '#facc15'; rCtx.fillRect(x - 1.5, 4, 3, H - 8); }
  }
  for (const sig of sim.signals) {
    const x = ((sig.distM - sim.distM) / lookAhead) * W;
    if (x >= 0 && x <= W) {
      rCtx.fillStyle = sig.aspect === 'RED' ? '#ef4444' : sig.aspect === 'YELLOW' ? '#f59e0b' : '#10b981';
      rCtx.beginPath(); rCtx.arc(x, H * 0.3, 4.5, 0, Math.PI * 2); rCtx.fill();
    }
  }
  for (const st of sim.route.stations) {
    const x = ((st.distM - sim.distM) / lookAhead) * W;
    if (x >= 0 && x <= W) {
      rCtx.fillStyle = '#38bdf8'; rCtx.fillRect(x - 2, 2, 4, H - 4);
      rCtx.fillStyle = '#fff'; rCtx.font = 'bold 10px system-ui, sans-serif';
      rCtx.textAlign = x > W - 65 ? 'right' : 'left';
      rCtx.fillText(st.code, x + (x > W - 65 ? -5 : 5), 11);
    }
  }
  rCtx.fillStyle = '#f97316';
  rCtx.beginPath(); rCtx.moveTo(12, baseY); rCtx.lineTo(2, baseY - 6); rCtx.lineTo(2, baseY + 6); rCtx.closePath(); rCtx.fill();
}

function renderSpeedometer() {
  if (photoMode) return;
  const W = speedoCanvas.width, H = speedoCanvas.height;
  const cx = W * 0.5, cy = H * 0.82, r = 46;
  const maxDial = sim.train.id === 'whoosh' ? 360 : 140;
  sCtx.clearRect(0, 0, W, H);
  sCtx.lineWidth = 8; sCtx.lineCap = 'round';
  sCtx.strokeStyle = 'rgba(255,255,255,0.14)';
  sCtx.beginPath(); sCtx.arc(cx, cy, r, Math.PI, Math.PI * 2); sCtx.stroke();

  const limAng = Math.PI + Math.min(1, sim.currentLimit / maxDial) * Math.PI;
  sCtx.strokeStyle = 'rgba(239,68,68,0.75)';
  sCtx.beginPath(); sCtx.arc(cx, cy, r, limAng, Math.PI * 2); sCtx.stroke();

  const spdAng = Math.PI + Math.min(1, Math.abs(sim.speedKmh) / maxDial) * Math.PI;
  sCtx.strokeStyle = sim.speedKmh > sim.currentLimit + 3 ? '#ef4444' : '#38bdf8';
  sCtx.beginPath(); sCtx.arc(cx, cy, r, Math.PI, spdAng); sCtx.stroke();

  sCtx.strokeStyle = '#f97316'; sCtx.lineWidth = 3;
  sCtx.beginPath(); sCtx.moveTo(cx, cy); sCtx.lineTo(cx + Math.cos(spdAng) * (r - 8), cy + Math.sin(spdAng) * (r - 8)); sCtx.stroke();
  sCtx.fillStyle = '#f8fafc'; sCtx.beginPath(); sCtx.arc(cx, cy, 5, 0, Math.PI * 2); sCtx.fill();
}

let lastHudMs = 0, fpsFrames = 0, fpsTimer = performance.now();
function updateHUD(nowMs) {
  fpsFrames++;
  if (nowMs - fpsTimer >= 600) {
    const fps = Math.round((fpsFrames * 1000) / (nowMs - fpsTimer));
    document.getElementById('hud-fps').textContent = `${fps} FPS`;
    fpsFrames = 0; fpsTimer = nowMs;
  }
  if (nowMs - lastHudMs < 90 || photoMode) return;
  lastHudMs = nowMs;

  const st = sim.route.stations[sim.nextStationIdx];
  document.getElementById('hud-train-badge').textContent = sim.train.code;
  document.getElementById('hud-next-station').textContent = st ? st.name : 'Tujuan Akhir';
  const distToSt = st ? Math.round(st.distM - sim.distM) : 0;
  document.getElementById('hud-station-dist').textContent = distToSt >= 1000 ? `${(distToSt / 1000).toFixed(2)} km` : `${distToSt} m`;
  document.getElementById('hud-clock').textContent = formatClock(sim.elapsedSec);

  if (st) {
    const diff = Math.round(sim.elapsedSec - st.schedSec);
    const el = document.getElementById('hud-schedule');
    if (diff <= -15) { el.textContent = `Cepat ${Math.abs(diff)} dtk`; el.style.color = '#38bdf8'; }
    else if (diff <= 20) { el.textContent = 'Tepat Waktu'; el.style.color = '#10b981'; }
    else { el.textContent = `Telat +${diff} dtk`; el.style.color = '#f59e0b'; }
  }

  const limEl = document.getElementById('hud-speed-limit');
  limEl.textContent = sim.currentLimit;
  limEl.style.color = sim.speedKmh > sim.currentLimit + 3 ? '#ef4444' : 'var(--fg)';

  const gEl = document.getElementById('hud-grade');
  gEl.textContent = `${sim.currentGrade >= 0 ? '+' : ''}${sim.currentGrade.toFixed(1)}%`;
  gEl.style.color = sim.currentGrade > 0.8 ? '#f59e0b' : sim.currentGrade < -0.8 ? '#38bdf8' : 'var(--fg)';

  const nextSig = sim.signals.find(s => s.distM > sim.distM - 5);
  const sigDot = document.getElementById('hud-signal-dot'), sigTxt = document.getElementById('hud-signal-text');
  const asp = nextSig ? nextSig.aspect : 'GREEN';
  if (asp === 'RED') { sigDot.style.background = '#ef4444'; sigTxt.textContent = `MERAH (${Math.max(0, Math.round(nextSig.distM - sim.distM))}m)`; }
  else if (asp === 'YELLOW') { sigDot.style.background = '#f59e0b'; sigTxt.textContent = `KUNING (${Math.max(0, Math.round(nextSig.distM - sim.distM))}m)`; }
  else { sigDot.style.background = '#10b981'; sigTxt.textContent = 'AMAN'; }

  // Fuel / Energy & Regen kWh
  const energyIcon = document.getElementById('hud-energy-icon');
  const energyVal = document.getElementById('hud-energy');
  const regenEl = document.getElementById('hud-regen');
  const fuelInt = Math.round(sim.fuelPct);
  energyIcon.textContent = sim.train.isElectric ? '⚡' : '⛽';
  energyVal.textContent = `${fuelInt}%`;
  energyVal.style.color = fuelInt <= 12 ? '#ef4444' : fuelInt <= 28 ? '#f59e0b' : 'var(--fg)';
  if (sim.train.isElectric) {
    regenEl.classList.remove('hidden');
    regenEl.textContent = `+${sim.regenKwh.toFixed(1)}kWh`;
  } else {
    regenEl.classList.add('hidden');
  }

  // Passengers / Freight Cargo
  const paxIcon = document.getElementById('hud-pax-icon');
  const paxEl = document.getElementById('hud-pax');
  if (sim.train.isFreight) {
    paxIcon.textContent = '🪨';
    paxEl.textContent = `${sim.train.massTons.toLocaleString('id-ID')}t`;
  } else {
    paxIcon.textContent = '👥';
    paxEl.textContent = `${sim.passengers}/${sim.passengerCapacity}`;
  }

  document.getElementById('hud-comfort').textContent = `${Math.round(sim.comfort)}%`;
  document.getElementById('hud-score').textContent = sim.score.toLocaleString('id-ID');
  document.getElementById('radar-route-name').textContent = `${sim.route.name} • ${world3d && world3d.customLocoName ? 'Custom GLB: ' + world3d.customLocoName : 'PBR HDRI + Bloom'}${sim.dynamicEnv ? ' • Dinamis' : ''}`;
  document.getElementById('radar-progress').textContent = `${(sim.distM / 1000).toFixed(2)} / ${(sim.route.lengthM / 1000).toFixed(1)} km`;

  document.getElementById('val-speed-digital').textContent = Math.round(Math.abs(sim.speedKmh));
  document.getElementById('val-traction').textContent = `${Math.round(sim.tractionKN)} kN`;

  // Brake Pipe BAR & Main Reservoir BAR
  document.getElementById('val-brake-bar').textContent = `${sim.brakeBar.toFixed(1)} BAR`;
  document.getElementById('bar-brake-psi').style.width = `${Math.min(100, (sim.brakeBar / 5) * 100)}%`;

  const mrVal = document.getElementById('val-mainres-bar');
  const mrBar = document.getElementById('bar-mainres-psi');
  mrVal.textContent = `${sim.mainResBar.toFixed(1)} BAR`;
  const mrPct = Math.max(0, Math.min(100, ((sim.mainResBar - 6.8) / 2.2) * 100));
  mrBar.style.width = `${mrPct}%`;
  const mrColor = sim.mainResBar < 7.5 ? '#ef4444' : sim.mainResBar < 7.85 ? '#f59e0b' : '#38bdf8';
  mrVal.style.color = mrColor;
  mrBar.style.background = mrColor;

  // Compressor & Dynamic / Regen Brake Indicators
  const compEl = document.getElementById('ind-comp');
  compEl.classList.toggle('hidden', !sim.compressorOn);
  compEl.classList.toggle('pulse', sim.compressorOn);

  const dynEl = document.getElementById('ind-dyn');
  if (sim.regenActive) {
    dynEl.classList.remove('hidden');
    dynEl.textContent = `⚡ REGEN ${sim.dynamicBrake}%`;
    dynEl.style.background = 'rgba(16,185,129,0.22)';
    dynEl.style.color = '#34d399';
  } else if (sim.dynBrakeActive) {
    dynEl.classList.remove('hidden');
    dynEl.textContent = `🔥 DINAMIS ${sim.dynamicBrake}%`;
    dynEl.style.background = 'rgba(245,158,11,0.22)';
    dynEl.style.color = '#fbbf24';
  } else {
    dynEl.classList.add('hidden');
  }

  const sifaEl = document.getElementById('lamp-sifa-alert');
  if (sim.sifaAlertActive) { sifaEl.classList.remove('hidden'); document.getElementById('sifa-countdown').textContent = Math.ceil(sim.sifaCountdown); }
  else sifaEl.classList.add('hidden');
  document.getElementById('lamp-slip-alert').classList.toggle('hidden', !sim.wheelSlip);
  document.getElementById('lamp-overspeed-alert').classList.toggle('hidden', !(sim.speedKmh > sim.currentLimit + 4));
  document.getElementById('lamp-redsignal-alert').classList.toggle('hidden', !(nextSig && nextSig.aspect === 'RED' && (nextSig.distM - sim.distM) < 650));

  const sb = document.getElementById('station-banner');
  if (st && Math.abs(st.distM - sim.distM) < 220) {
    sb.classList.remove('hidden');
    const diffM = Math.round(st.distM - sim.distM);
    document.getElementById('sb-title').textContent = st.name;
    document.getElementById('sb-dist-badge').textContent = diffM > 0 ? `Sisa ${diffM} m` : `Lewat ${Math.abs(diffM)} m`;
    const pWrap = document.getElementById('sb-progress-wrap'), doorBtn = document.getElementById('sb-door-btn');
    if (sim.boardingActive) {
      pWrap.classList.remove('hidden');
      const pct = Math.min(100, Math.round((sim.boardingTimer / sim.boardingDuration) * 100));
      document.getElementById('sb-progress-pct').textContent = `${pct}%`;
      document.getElementById('sb-progress-bar').style.width = `${pct}%`;
      document.getElementById('sb-subtitle').textContent = sim.train.isFreight ? 'Pemeriksaan muatan & dokumen...' : 'Penumpang naik & turun...';
      document.getElementById('sb-hint').textContent = 'Tunggu hingga 100%';
      doorBtn.classList.add('hidden');
    } else if (sim.doorsOpen) {
      pWrap.classList.add('hidden');
      document.getElementById('sb-subtitle').textContent = 'Proses naik-turun selesai!';
      document.getElementById('sb-hint').textContent = 'Tutup pintu [O] lalu berangkat';
      doorBtn.textContent = '🚪 Tutup Pintu (O)'; doorBtn.classList.remove('hidden');
    } else if (Math.abs(diffM) <= 45 && Math.abs(sim.speedKmh) < 1.5) {
      pWrap.classList.add('hidden');
      document.getElementById('sb-subtitle').textContent = 'Posisi berhenti pas di peron!';
      document.getElementById('sb-hint').textContent = 'Buka pintu sekarang';
      doorBtn.textContent = '🚪 Buka Pintu (O)'; doorBtn.classList.remove('hidden');
    } else {
      pWrap.classList.add('hidden');
      document.getElementById('sb-subtitle').textContent = 'Berhenti di papan STOP (±45m) hingga 0 km/j';
      document.getElementById('sb-hint').textContent = Math.abs(diffM) <= 45 ? 'Kurangi kecepatan ke 0 km/j' : 'Dekati papan STOP';
      doorBtn.classList.add('hidden');
    }
  } else sb.classList.add('hidden');

  if (timetableOpen) renderTimetable();
  if (sim.autopilot) syncControlsUI();
}

function syncControlsUI() {
  document.getElementById('slider-throttle').value = sim.throttle;
  document.getElementById('val-throttle').textContent = `N${sim.throttle}`;
  document.getElementById('slider-brake').value = sim.eBrake ? 100 : sim.brakeCmd;
  document.getElementById('val-brake').textContent = sim.eBrake ? 'DARURAT' : `${sim.brakeCmd}%`;

  document.querySelectorAll('.rev-btn').forEach(b => b.classList.toggle('btn-active', Number(b.dataset.rev) === sim.reverser));
  const eb = document.getElementById('btn-ebrake');
  eb.textContent = sim.eBrake ? '🔓 LEPAS DARURAT' : '⛔ DARURAT';
  eb.style.background = sim.eBrake ? '#f59e0b' : '#dc2626';
  eb.style.color = sim.eBrake ? '#0f172a' : '#fff';

  const setSw = (id, act, bg) => {
    const el = document.getElementById(id);
    el.style.background = act ? bg : 'var(--card-2)';
    el.style.color = act ? '#fff' : 'var(--fg)';
  };
  setSw('sw-doors', sim.doorsOpen, '#059669');
  setSw('sw-lights', sim.headlights > 0, sim.headlights === 2 ? '#d97706' : '#78350f');
  setSw('sw-wipers', sim.wipersOn, '#0284c7');
  setSw('sw-sand', sim.sanderOn, '#ea580c');
  setSw('sw-auto', sim.autopilot, '#0284c7');

  const indDoor = document.getElementById('ind-doors');
  indDoor.textContent = sim.doorsOpen ? 'PINTU TERBUKA' : 'PINTU TUTUP';
  indDoor.style.background = sim.doorsOpen ? 'rgba(245,158,11,0.22)' : 'rgba(16,185,129,0.16)';
  indDoor.style.color = sim.doorsOpen ? '#fbbf24' : '#34d399';
  document.getElementById('ind-auto').classList.toggle('hidden', !sim.autopilot);

  document.getElementById('btn-camera').textContent = (CAMERAS.find(c => c.id === sim.camera) || CAMERAS[0]).label;
  document.getElementById('btn-quality').textContent = (QUALITIES.find(q => q.id === sim.quality) || QUALITIES[0]).label;
  const envL = { morning: '🌅 Pagi', day: '☀ Siang', sunset: '🌇 Senja', night: '🌙 Malam' };
  const wL = { clear: '', fog: ' • Kabut', rain: ' • Hujan' };
  document.getElementById('btn-env-cycle').textContent = (envL[sim.timeOfDay] || '☀ Siang') + (wL[sim.weather] || '');
  document.getElementById('btn-sound').textContent = sound.enabled ? '🔊' : '🔇';

  const paBtn = document.getElementById('btn-pa');
  paBtn.textContent = sound.voiceEnabled ? '📢' : '🔕';
  paBtn.style.opacity = sound.voiceEnabled ? '1' : '0.55';
  paBtn.title = sound.voiceEnabled ? 'Pengumuman Suara PA: AKTIF' : 'Pengumuman Suara PA: MATI';
}

function refreshCareerUI() {
  const c = loadCareer();
  document.getElementById('career-xp').textContent = c.xp.toLocaleString('id-ID');
  document.getElementById('career-trips').textContent = c.trips;
  document.getElementById('career-km').textContent = (c.totalKm || 0).toFixed(1);
  document.getElementById('career-rank').textContent = getRankName(c.xp);
  const unlockedCount = (c.achievements || []).length;
  document.getElementById('career-ach-count').textContent = `${unlockedCount}/${ACHIEVEMENTS.length}`;
}

function openAchievementsModal() {
  const c = loadCareer();
  const unlockedSet = new Set(c.achievements || []);
  const pct = Math.round((unlockedSet.size / Math.max(1, ACHIEVEMENTS.length)) * 100);

  document.getElementById('ach-career-banner').innerHTML = `
    <div class="card"><div style="font-size:10px;color:var(--muted)">Pangkat Saat Ini</div><strong style="font-size:13px;color:#fde68a">${getRankName(c.xp)}</strong></div>
    <div class="card"><div style="font-size:10px;color:var(--muted)">Total Jarak Tempuh</div><strong class="mono" style="font-size:15px;color:var(--sky)">${(c.totalKm || 0).toFixed(1)} km</strong></div>
    <div class="card"><div style="font-size:10px;color:var(--muted)">Total XP / Trip</div><strong class="mono" style="font-size:14px;color:var(--emerald)">${c.xp.toLocaleString('id-ID')} XP • ${c.trips}×</strong></div>
    <div class="card"><div style="font-size:10px;color:var(--muted)">Koleksi Medali</div><strong class="mono" style="font-size:15px;color:#fbbf24">${unlockedSet.size} / ${ACHIEVEMENTS.length} (${pct}%)</strong></div>
  `;

  document.getElementById('ach-grid').innerHTML = ACHIEVEMENTS.map(a => {
    const unlocked = unlockedSet.has(a.id);
    return `
      <div class="ach-card ${unlocked ? 'unlocked' : 'locked'}">
        <div class="ach-icon">${a.icon}</div>
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
          <div class="panel-row">
            <strong style="font-size:13px">${a.title}</strong>
            <span class="mono" style="font-size:10px;font-weight:800;padding:2px 6px;border-radius:4px;${unlocked ? 'background:rgba(16,185,129,0.22);color:#34d399' : 'background:rgba(148,163,184,0.16);color:#94a3b8'}">
              ${unlocked ? '✓ TERBUKA' : '🔒 TERKUNCI'}
            </span>
          </div>
          <div style="font-size:11px;color:var(--muted);line-height:1.45">${a.desc}</div>
          <div style="font-size:11px;font-weight:700;color:${unlocked ? '#fde68a' : 'var(--muted)'}">Hadiah: +${a.xpReward} XP</div>
        </div>
      </div>`;
  }).join('');

  document.getElementById('achievements-overlay').classList.remove('hidden');
}

function renderMenuSelections() {
  document.querySelectorAll('.mode-opt').forEach(b => b.classList.toggle('btn-active', b.dataset.mode === sim.mode));
  document.querySelectorAll('.qual-opt').forEach(b => b.classList.toggle('btn-active', b.dataset.quality === sim.quality));
  document.querySelectorAll('.time-opt').forEach(b => b.classList.toggle('btn-active', b.dataset.time === sim.timeOfDay));
  document.querySelectorAll('.weather-opt').forEach(b => b.classList.toggle('btn-active', b.dataset.weather === sim.weather));
  document.getElementById('opt-dynamic-env').checked = Boolean(sim.dynamicEnv);
  document.getElementById('opt-sifa').checked = Boolean(sim.sifaEnabled);
  document.getElementById('opt-pa').checked = Boolean(sound.voiceEnabled);
  document.getElementById('btn-resume-trip').classList.toggle('hidden', !(sim.running && !sim.finished));

  const glbStatus = document.getElementById('glb-status');
  const clearBtn = document.getElementById('btn-clear-glb');
  if (world3d && world3d.customLocoName) {
    glbStatus.textContent = `Model aktif: Custom .GLB (${world3d.customLocoName})`;
    clearBtn.classList.remove('hidden');
  } else {
    glbStatus.textContent = `Model aktif: Bawaan PBR 3D (${sim.train.code})`;
    clearBtn.classList.add('hidden');
  }

  // Scenario Challenge Cards (one-click launch)
  const scGrid = document.getElementById('scenario-grid');
  scGrid.innerHTML = SCENARIOS.map(sc => `
    <button data-scenario="${sc.id}" class="scenario-card" style="--sc-accent:${sc.accentColor || '#38bdf8'}">
      <div style="display:flex;flex-direction:column;gap:6px;width:100%">
        <div class="panel-row">
          <span style="font-size:20px;line-height:1">${sc.icon}</span>
          <div style="display:flex;gap:4px;align-items:center">
            <span style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,0.08);font-size:10px;font-weight:700;color:${sc.accentColor}">${sc.badge}</span>
            <span style="padding:2px 6px;border-radius:4px;background:var(--bg);border:1px solid var(--border);font-size:10px;font-weight:700">${sc.difficulty}</span>
          </div>
        </div>
        <div>
          <div style="font-weight:900;font-size:14px">${sc.title}</div>
          <div style="font-size:11px;color:var(--sky);font-weight:600;margin-top:2px">${sc.subtitle}</div>
        </div>
        <div style="font-size:11px;color:var(--muted);line-height:1.45">${sc.desc}</div>
      </div>
      <div class="scenario-cta">
        <span style="color:#fde68a">Bonus +${sc.bonusXp} XP</span>
        <span style="color:${sc.accentColor || '#38bdf8'}">▶ Mulai Misi →</span>
      </div>
    </button>
  `).join('');
  scGrid.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    startNewTrip({ scenarioId: btn.dataset.scenario });
  }));

  // 5 Trains Grid
  const tGrid = document.getElementById('train-grid');
  tGrid.innerHTML = TRAINS.map(tr => {
    const sel = tr.id === sim.train.id;
    const spdPct = Math.min(100, Math.round((tr.maxSpeed / 350) * 100));
    const pwrPct = Math.min(100, Math.round((tr.maxTractionKN / 530) * 100));
    return `
      <button data-train="${tr.id}" class="opt-card ${sel ? 'selected' : ''}">
        <div style="display:flex;flex-direction:column;gap:7px;width:100%">
          <div style="height:52px;border-radius:8px;background:#070c17;position:relative;overflow:hidden">
            <svg viewBox="0 0 180 54" style="width:100%;height:100%">
              <rect x="0" y="45" width="180" height="4" fill="#475569"/>
              <rect x="14" y="14" width="132" height="28" rx="${tr.id === 'whoosh' ? 12 : 4}" fill="${tr.cssBody}"/>
              <rect x="14" y="29" width="132" height="6" fill="${tr.cssStripe}"/>
              <rect x="14" y="35" width="132" height="4" fill="${tr.cssStripe2}"/>
              <rect x="116" y="18" width="22" height="10" rx="2" fill="#0f172a"/>
              <circle cx="34" cy="43" r="4.5" fill="#94a3b8"/><circle cx="50" cy="43" r="4.5" fill="#94a3b8"/>
              <circle cx="114" cy="43" r="4.5" fill="#94a3b8"/><circle cx="130" cy="43" r="4.5" fill="#94a3b8"/>
            </svg>
            <span class="mono" style="position:absolute;top:5px;right:6px;padding:2px 6px;border-radius:4px;background:rgba(0,0,0,0.68);font-size:10px;font-weight:800">${tr.code}</span>
          </div>
          <div>
            <div style="font-weight:800;font-size:13px">${tr.name}</div>
            <div style="font-size:11px;color:var(--muted)">${tr.type} • ${tr.cars} Gerbong • ${tr.massTons}t</div>
          </div>
          <div style="font-size:11px;color:var(--muted);line-height:1.4">${tr.desc}</div>
        </div>
        <div class="tabular" style="width:100%;padding-top:7px;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:4px;font-size:11px">
          <div class="panel-row"><span>Maks ${tr.maxSpeed} km/j</span><strong>${tr.difficulty}</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${spdPct}%;background:#2563eb"></div></div>
          <div class="panel-row" style="color:var(--muted)"><span>Traksi ${tr.maxTractionKN} kN</span><span>${tr.isElectric ? '⚡ Regen' : tr.isFreight ? '🪨 Kargo' : '⛽ Diesel'}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${pwrPct}%;background:#10b981"></div></div>
        </div>
      </button>`;
  }).join('');
  tGrid.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    sim.train = TRAINS.find(t => t.id === btn.dataset.train) || TRAINS[0];
    renderMenuSelections();
  }));

  // 4 Routes Grid
  const career = loadCareer();
  const rGrid = document.getElementById('route-grid');
  rGrid.innerHTML = ROUTES.map(rt => {
    const sel = rt.id === sim.route.id;
    const best = career.bestScores[rt.id];
    return `
      <button data-route="${rt.id}" class="opt-card ${sel ? 'selected' : ''}">
        <div style="display:flex;flex-direction:column;gap:6px;width:100%">
          <div class="panel-row"><strong style="font-size:14px">${rt.name}</strong><span style="padding:2px 7px;border-radius:5px;background:var(--bg);border:1px solid var(--border);font-size:11px;font-weight:700">${rt.difficulty}</span></div>
          <div style="font-size:12px;color:var(--sky);font-weight:600">${rt.subtitle}</div>
          <div style="font-size:11px;color:var(--muted);line-height:1.45">${rt.desc}</div>
        </div>
        <div class="panel-row tabular" style="width:100%;padding-top:8px;border-top:1px solid var(--border);font-size:11px;color:var(--muted)">
          <span>📍 ${rt.stations.length} Stasiun • ${(rt.lengthM / 1000).toFixed(1)} km</span>
          ${best ? `<strong style="color:#10b981">Rekor: ${best.toLocaleString('id-ID')}</strong>` : `<span>${rt.electrified ? '⚡ LAA 3D' : '🏔 Pegunungan'}</span>`}
        </div>
      </button>`;
  }).join('');
  rGrid.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {
    sim.route = ROUTES.find(r => r.id === btn.dataset.route) || ROUTES[0];
    renderMenuSelections();
  }));
}

async function handleGLBFile(file) {
  if (!file || !world3d) return;
  try {
    const name = await world3d.loadCustomLocomotiveFile(file);
    renderMenuSelections();
    if (sim.running) {
      sim.camera = 'chase';
      world3d.camInitialized = false;
      if (typeof world3d.resetCameraLook === 'function') world3d.resetCameraLook();
      syncControlsUI();
      showToast(`Model 3D "${name}" berhasil dipasang! Kamera dialihkan ke Chase 3D.`, 0, 'success');
    }
  } catch (err) {
    console.error(err);
    showToast('Gagal memuat file .GLB/.GLTF — pastikan format valid.', 0, 'danger');
  }
}

function cycleCamera() {
  const idx = CAMERAS.findIndex(c => c.id === sim.camera);
  sim.camera = CAMERAS[(idx + 1) % CAMERAS.length].id;
  if (world3d) {
    world3d.camInitialized = false;
    if (typeof world3d.resetCameraLook === 'function') world3d.resetCameraLook();
  }
  sound.playSwitchClick('button');
  syncControlsUI();
}

function openHelpModal() {
  sim.paused = true;
  sound.stopPA();
  document.getElementById('modal-body').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div class="card">
        <strong>Kontrol Utama Lokomotif</strong>
        <div style="margin-top:6px"><kbd>W</kbd>/<kbd>S</kbd> atau <kbd>↑</kbd>/<kbd>↓</kbd> Tambah / Kurangi Gas</div>
        <div><kbd>D</kbd>/<kbd>A</kbd> atau <kbd>→</kbd>/<kbd>←</kbd> Tambah / Lepas Rem</div>
        <div><kbd>Spasi</kbd> Rem Darurat (Emergency)</div>
        <div><kbd>R</kbd>/<kbd>F</kbd> Reverser (Mundur / Netral / Maju)</div>
      </div>
      <div class="card">
        <strong>Kabin, Jadwal &amp; Kamera 3D</strong>
        <div style="margin-top:6px"><kbd>C</kbd> Ganti 4 Kamera (Kabin / Chase / Sinematik / Drone)</div>
        <div><kbd>T</kbd> Buka / Tutup Jadwal Perjalanan (GAPEKA)</div>
        <div><kbd>F9</kbd> Mode Foto (Sembunyikan HUD Sinematik)</div>
        <div><kbd>H</kbd> Klakson / S35 • <kbd>O</kbd> Pintu • <kbd>Q</kbd> SIFA</div>
        <div><kbd>L</kbd>/<kbd>V</kbd>/<kbd>X</kbd>/<kbd>U</kbd> Lampu / Wiper / Pasir / Auto</div>
      </div>
    </div>
    <div class="card" style="margin-top:10px">
      <strong>🖱️ Kontrol Kamera Bebas (Free-Look &amp; Zoom)</strong>
      <div style="margin-top:5px;color:var(--muted)">
        <strong>Drag Mouse / Sentuh</strong> di layar 3D untuk menoleh bebas di dalam kabin atau mengorbit 360° di kamera luar •
        <strong>Scroll Mouse</strong> untuk Zoom In/Out •
        <strong>Klik Ganda (Double-Click)</strong> layar 3D untuk mereset sudut kamera.
      </div>
    </div>
    <div class="card" style="margin-top:10px;color:var(--muted)">
      <strong style="color:var(--fg)">Sistem Realisme &amp; Custom .GLB:</strong>
      <p style="margin:6px 0 0">Pantau <strong>Tangki Utama (BAR)</strong> saat pengereman berat (kompresor aktif otomatis di bawah 7,65 BAR), manfaatkan <strong>Rem Regeneratif</strong> pada KRL &amp; Whoosh, dan drag-and-drop file <code>.glb</code> / <code>.gltf</code> dari Sketchfab/Blender kapan saja untuk mengganti model lokomotif.</p>
    </div>
  `;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function bindFreeLookControls() {
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  gameCanvas.addEventListener('pointerdown', e => {
    if (!sim.running || !world3d) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    gameCanvas.classList.add('dragging');
    try { gameCanvas.setPointerCapture(e.pointerId); } catch (_) {}
  });

  gameCanvas.addEventListener('pointermove', e => {
    if (!dragging || !sim.running || !world3d) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    if (typeof world3d.setCameraLookOffset === 'function') {
      world3d.setCameraLookOffset(-dx * 0.004, -dy * 0.004);
    }
  });

  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    gameCanvas.classList.remove('dragging');
    try { if (e && e.pointerId != null) gameCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
  };
  gameCanvas.addEventListener('pointerup', endDrag);
  gameCanvas.addEventListener('pointercancel', endDrag);

  gameCanvas.addEventListener('wheel', e => {
    if (!sim.running || !world3d) return;
    e.preventDefault();
    if (typeof world3d.adjustCameraZoom === 'function') {
      world3d.adjustCameraZoom(e.deltaY);
    }
  }, { passive: false });

  gameCanvas.addEventListener('dblclick', () => {
    if (!sim.running || !world3d) return;
    if (typeof world3d.resetCameraLook === 'function') {
      world3d.resetCameraLook();
      sound.playSwitchClick('button');
      showToast('Sudut pandang kamera direset', 0, 'info');
    }
  });
}

function bindEvents() {
  document.querySelectorAll('.mode-opt').forEach(b => b.addEventListener('click', () => { sim.mode = b.dataset.mode; renderMenuSelections(); }));
  document.querySelectorAll('.qual-opt').forEach(b => b.addEventListener('click', () => { sim.quality = b.dataset.quality; if (world3d) world3d.setQuality(sim.quality); renderMenuSelections(); }));
  document.querySelectorAll('.time-opt').forEach(b => b.addEventListener('click', () => { sim.timeOfDay = b.dataset.time; renderMenuSelections(); }));
  document.querySelectorAll('.weather-opt').forEach(b => b.addEventListener('click', () => { sim.weather = b.dataset.weather; renderMenuSelections(); }));
  document.getElementById('opt-dynamic-env').addEventListener('change', e => { sim.dynamicEnv = e.target.checked; });
  document.getElementById('opt-sifa').addEventListener('change', e => { sim.sifaEnabled = e.target.checked; });
  document.getElementById('opt-sound').addEventListener('change', e => { sound.setEnabled(e.target.checked); syncControlsUI(); });
  document.getElementById('opt-pa').addEventListener('change', e => { sound.setVoiceEnabled(e.target.checked); syncControlsUI(); });

  document.getElementById('btn-start-game').addEventListener('click', () => startNewTrip({ scenarioId: null }));
  document.getElementById('btn-resume-trip').addEventListener('click', () => {
    if (!sim.running || sim.finished) return;
    document.getElementById('menu-overlay').classList.add('hidden');
    sim.paused = false;
    document.getElementById('btn-pause').textContent = '⏸';
    resizeCanvases();
  });

  // Achievements Modal
  document.getElementById('btn-open-achievements').addEventListener('click', openAchievementsModal);
  document.getElementById('ach-close').addEventListener('click', () => {
    document.getElementById('achievements-overlay').classList.add('hidden');
  });

  // Custom .GLB file button & drag-and-drop
  const fileIn = document.getElementById('glb-file-input');
  document.getElementById('btn-load-glb-menu').addEventListener('click', () => fileIn.click());
  document.getElementById('btn-load-glb-hud').addEventListener('click', () => fileIn.click());
  document.getElementById('btn-clear-glb').addEventListener('click', () => { if (world3d) world3d.clearCustomLocomotive(); renderMenuSelections(); });
  fileIn.addEventListener('change', e => { if (e.target.files && e.target.files[0]) handleGLBFile(e.target.files[0]); fileIn.value = ''; });

  const dropOv = document.getElementById('drop-overlay');
  let dragDepth = 0;
  window.addEventListener('dragenter', e => { e.preventDefault(); dragDepth++; dropOv.classList.remove('hidden'); });
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('dragleave', () => { dragDepth--; if (dragDepth <= 0) { dragDepth = 0; dropOv.classList.add('hidden'); } });
  window.addEventListener('drop', e => {
    e.preventDefault(); dragDepth = 0; dropOv.classList.add('hidden');
    const f = e.dataTransfer?.files?.[0];
    if (f && /\.(glb|gltf)$/i.test(f.name)) handleGLBFile(f);
  });

  // Top HUD actions
  document.getElementById('btn-open-menu').addEventListener('click', () => {
    sim.paused = true;
    sound.stopHorn();
    sound.stopPA();
    renderMenuSelections();
    refreshCareerUI();
    document.getElementById('menu-overlay').classList.remove('hidden');
  });
  document.getElementById('btn-timetable').addEventListener('click', () => { sound.playSwitchClick('button'); toggleTimetable(); });
  document.getElementById('btn-close-timetable').addEventListener('click', () => { sound.playSwitchClick('button'); toggleTimetable(false); });
  document.getElementById('btn-photo-mode').addEventListener('click', togglePhotoMode);
  document.getElementById('btn-exit-photo').addEventListener('click', togglePhotoMode);
  document.getElementById('btn-camera').addEventListener('click', cycleCamera);
  document.getElementById('btn-quality').addEventListener('click', () => {
    const idx = QUALITIES.findIndex(q => q.id === sim.quality);
    sim.quality = QUALITIES[(idx + 1) % QUALITIES.length].id;
    if (world3d) world3d.setQuality(sim.quality);
    sound.playSwitchClick('button');
    syncControlsUI();
  });
  document.getElementById('btn-env-cycle').addEventListener('click', () => {
    const times = ['morning', 'day', 'sunset', 'night'], weathers = ['clear', 'fog', 'rain'];
    const idx = times.indexOf(sim.timeOfDay);
    if (idx === times.length - 1) { sim.timeOfDay = times[0]; sim.weather = weathers[(weathers.indexOf(sim.weather) + 1) % weathers.length]; }
    else sim.timeOfDay = times[idx + 1];
    if (world3d) world3d.applyEnvironment(sim.timeOfDay, sim.weather);
    sound.playSwitchClick('button');
    syncControlsUI();
  });
  document.getElementById('btn-pa').addEventListener('click', () => {
    sound.init();
    sound.setVoiceEnabled(!sound.voiceEnabled);
    document.getElementById('opt-pa').checked = sound.voiceEnabled;
    sound.playSwitchClick('toggle');
    showToast(sound.voiceEnabled ? 'Pengumuman Suara PA AKTIF' : 'Pengumuman Suara PA MATI', 0, 'info');
    syncControlsUI();
  });
  document.getElementById('btn-sound').addEventListener('click', () => {
    sound.init();
    sound.setEnabled(!sound.enabled);
    document.getElementById('opt-sound').checked = sound.enabled;
    syncControlsUI();
  });
  document.getElementById('btn-help').addEventListener('click', openHelpModal);
  document.getElementById('btn-pause').addEventListener('click', () => {
    sim.paused = !sim.paused;
    if (sim.paused) { sound.stopHorn(); sound.stopPA(); }
    document.getElementById('btn-pause').textContent = sim.paused ? '▶' : '⏸';
  });
  document.getElementById('modal-close').addEventListener('click', () => { document.getElementById('modal-overlay').classList.add('hidden'); sim.paused = false; });
  document.getElementById('sum-btn-menu').addEventListener('click', () => {
    document.getElementById('summary-overlay').classList.add('hidden');
    renderMenuSelections();
    refreshCareerUI();
    document.getElementById('menu-overlay').classList.remove('hidden');
  });
  document.getElementById('sum-btn-replay').addEventListener('click', () => {
    startNewTrip(sim.scenarioId ? { scenarioId: sim.scenarioId } : { scenarioId: null });
  });

  // Bottom cab controls
  document.getElementById('slider-throttle').addEventListener('input', e => {
    sim.autopilot = false;
    sim.throttle = Number(e.target.value);
    sound.playSwitchClick('notch');
    ackSifa();
    syncControlsUI();
  });
  document.getElementById('btn-thr-up').addEventListener('click', () => {
    sim.autopilot = false;
    sim.throttle = Math.min(8, sim.throttle + 1);
    sound.playSwitchClick('notch');
    ackSifa();
    syncControlsUI();
  });
  document.getElementById('btn-thr-down').addEventListener('click', () => {
    sim.autopilot = false;
    sim.throttle = Math.max(0, sim.throttle - 1);
    sound.playSwitchClick('notch');
    ackSifa();
    syncControlsUI();
  });
  document.querySelectorAll('.rev-btn').forEach(btn => btn.addEventListener('click', () => {
    if (Math.abs(sim.speedKmh) > 2) { showToast('Hentikan kereta dulu!', 0, 'warn'); return; }
    sim.reverser = Number(btn.dataset.rev);
    sound.playSwitchClick('lever');
    syncControlsUI();
  }));
  document.getElementById('slider-brake').addEventListener('input', e => {
    sim.autopilot = false;
    sim.eBrake = false;
    sim.brakeCmd = Number(e.target.value);
    sound.playSwitchClick('lever');
    sound.playBrakeHiss(0.35);
    ackSifa();
    syncControlsUI();
  });
  document.getElementById('btn-brk-up').addEventListener('click', () => {
    sim.autopilot = false;
    sim.brakeCmd = Math.min(100, sim.brakeCmd + 10);
    sound.playSwitchClick('lever');
    sound.playBrakeHiss(0.45);
    ackSifa();
    syncControlsUI();
  });
  document.getElementById('btn-brk-down').addEventListener('click', () => {
    sim.autopilot = false;
    sim.eBrake = false;
    sim.brakeCmd = Math.max(0, sim.brakeCmd - 10);
    sound.playSwitchClick('lever');
    sound.playBrakeHiss(0.3);
    ackSifa();
    syncControlsUI();
  });
  document.getElementById('btn-ebrake').addEventListener('click', () => {
    sim.eBrake = !sim.eBrake;
    sound.playSwitchClick('lever');
    if (sim.eBrake) { sim.throttle = 0; sim.autopilot = false; sound.playBrakeHiss(1.0); }
    else { sim.brakeCmd = 25; sound.playBrakeHiss(0.5); }
    syncControlsUI();
  });

  const hornBtn = document.getElementById('sw-horn');
  const pH = e => { e.preventDefault(); sim.hornPressed = true; sound.startHorn(sim.train.hornFreqs); };
  const rH = () => { sim.hornPressed = false; sound.stopHorn(); };
  hornBtn.addEventListener('mousedown', pH); hornBtn.addEventListener('touchstart', pH, { passive: false });
  window.addEventListener('mouseup', rH); window.addEventListener('touchend', rH);

  document.getElementById('sw-doors').addEventListener('click', toggleDoors);
  document.getElementById('sb-door-btn').addEventListener('click', toggleDoors);
  document.getElementById('sw-lights').addEventListener('click', () => {
    sim.headlights = (sim.headlights + 1) % 3;
    sound.playSwitchClick('toggle');
    showToast(`Lampu Sorot: ${['Mati', 'Redup', 'Terang (Jauh)'][sim.headlights]}`, 0, 'info');
    syncControlsUI();
  });
  document.getElementById('sw-wipers').addEventListener('click', () => {
    sim.wipersOn = !sim.wipersOn;
    sound.playSwitchClick('toggle');
    syncControlsUI();
  });
  document.getElementById('sw-sand').addEventListener('click', () => {
    sim.sanderOn = !sim.sanderOn;
    sound.playSwitchClick('toggle');
    showToast(sim.sanderOn ? 'Pasir Anti-Selip AKTIF' : 'Pasir Anti-Selip MATI', 0, 'info');
    syncControlsUI();
  });
  document.getElementById('sw-auto').addEventListener('click', () => {
    sim.autopilot = !sim.autopilot;
    sound.playSwitchClick('toggle');
    showToast(sim.autopilot ? 'Auto-Pilot AKTIF' : 'Kendali Manual AKTIF', 0, 'info');
    syncControlsUI();
  });
  document.getElementById('lamp-sifa-alert').addEventListener('click', () => { sound.playSwitchClick('button'); ackSifa(); });

  bindFreeLookControls();

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const achOv = document.getElementById('achievements-overlay');
      if (!achOv.classList.contains('hidden')) { achOv.classList.add('hidden'); return; }
      const modOv = document.getElementById('modal-overlay');
      if (!modOv.classList.contains('hidden')) { modOv.classList.add('hidden'); sim.paused = false; return; }
    }
    if (!sim.running) return;

    if (e.key === 'F9') {
      e.preventDefault();
      togglePhotoMode();
      return;
    }

    const k = e.key.toLowerCase();
    if (k === 'p') {
      sim.paused = !sim.paused;
      if (sim.paused) { sound.stopHorn(); sound.stopPA(); }
      document.getElementById('btn-pause').textContent = sim.paused ? '▶' : '⏸';
      return;
    }
    if (k === 'escape') {
      if (photoMode) { setPhotoMode(false); return; }
      if (timetableOpen) { toggleTimetable(false); return; }
      sim.paused = true;
      sound.stopHorn();
      sound.stopPA();
      renderMenuSelections();
      refreshCareerUI();
      document.getElementById('menu-overlay').classList.remove('hidden');
      return;
    }
    if (sim.paused) return;

    if (k === 't') { sound.playSwitchClick('button'); toggleTimetable(); }
    else if (k === 'w' || k === 'arrowup') { e.preventDefault(); sim.autopilot = false; sim.throttle = Math.min(8, sim.throttle + 1); sound.playSwitchClick('notch'); ackSifa(); syncControlsUI(); }
    else if (k === 's' || k === 'arrowdown') { e.preventDefault(); sim.autopilot = false; sim.throttle = Math.max(0, sim.throttle - 1); sound.playSwitchClick('notch'); ackSifa(); syncControlsUI(); }
    else if (k === 'd' || k === 'arrowright') { e.preventDefault(); sim.autopilot = false; sim.brakeCmd = Math.min(100, sim.brakeCmd + 10); sound.playSwitchClick('lever'); sound.playBrakeHiss(0.4); ackSifa(); syncControlsUI(); }
    else if (k === 'a' || k === 'arrowleft') { e.preventDefault(); sim.autopilot = false; sim.eBrake = false; sim.brakeCmd = Math.max(0, sim.brakeCmd - 10); sound.playSwitchClick('lever'); sound.playBrakeHiss(0.3); ackSifa(); syncControlsUI(); }
    else if (k === ' ') { e.preventDefault(); sim.eBrake = !sim.eBrake; sound.playSwitchClick('lever'); if (sim.eBrake) { sim.throttle = 0; sim.autopilot = false; sound.playBrakeHiss(1.0); } else sim.brakeCmd = 25; syncControlsUI(); }
    else if (k === 'h') { if (!sim.hornPressed) { sim.hornPressed = true; sound.startHorn(sim.train.hornFreqs); } }
    else if (k === 'o') toggleDoors();
    else if (k === 'q') { sound.playSwitchClick('button'); ackSifa(); }
    else if (k === 'l') { sim.headlights = (sim.headlights + 1) % 3; sound.playSwitchClick('toggle'); syncControlsUI(); }
    else if (k === 'v') { sim.wipersOn = !sim.wipersOn; sound.playSwitchClick('toggle'); syncControlsUI(); }
    else if (k === 'x') { sim.sanderOn = !sim.sanderOn; sound.playSwitchClick('toggle'); syncControlsUI(); }
    else if (k === 'c') cycleCamera();
    else if (k === 'u') { sim.autopilot = !sim.autopilot; sound.playSwitchClick('toggle'); syncControlsUI(); }
    else if (k === 'm') { sound.init(); sound.setEnabled(!sound.enabled); document.getElementById('opt-sound').checked = sound.enabled; syncControlsUI(); }
    else if (k === 'r' && Math.abs(sim.speedKmh) <= 2) { sim.reverser = Math.max(-1, sim.reverser - 1); sound.playSwitchClick('lever'); syncControlsUI(); }
    else if (k === 'f' && Math.abs(sim.speedKmh) <= 2) { sim.reverser = Math.min(1, sim.reverser + 1); sound.playSwitchClick('lever'); syncControlsUI(); }
    else if (k === '?') openHelpModal();
  });
  window.addEventListener('keyup', e => { if (e.key.toLowerCase() === 'h') { sim.hornPressed = false; sound.stopHorn(); } });
  window.addEventListener('resize', resizeCanvases);
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  if (sim.running) {
    stepSimulation(sim, dt, simCallbacks);
    sound.update(sim);
    if (world3d) world3d.updateAndRender(sim, dt);
    renderRadar();
    renderSpeedometer();
    updateHUD(now);
  }
  requestAnimationFrame(loop);
}

refreshCareerUI();
renderMenuSelections();
bindEvents();
resizeCanvases();
requestAnimationFrame(loop);
