// ============================================================================
// SIMULATION PHYSICS, SYSTEMS, TIMETABLE, DYNAMIC ENV & ACHIEVEMENTS ENGINE
// ============================================================================
import {
  TRAINS,
  ROUTES,
  SCENARIOS,
  ACHIEVEMENTS,
  loadCareer,
  saveCareer,
  getTrackGrade,
  getTrackCurv,
  getSpeedLimit,
  isInTunnel,
  isOnBridge,
  buildTrackSpline,
  buildSignalsForRoute
} from './data.js';

const TIME_CYCLE = ['morning', 'day', 'sunset', 'night'];

export function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function buildInitialStationLog(route, initialPassengers) {
  return route.stations.map((st, idx) => ({
    idx,
    code: st.code,
    name: st.name,
    distM: st.distM,
    schedSec: st.schedSec,
    actualSec: idx === 0 ? 0 : null,
    delaySec: idx === 0 ? 0 : null,
    stopErrorM: idx === 0 ? 0 : null,
    status: idx === 0 ? 'origin' : 'upcoming',
    boarded: idx === 0 ? initialPassengers : 0,
    alighted: 0
  }));
}

function buildAiTrainsForRoute(route) {
  const len = route.lengthM || 15000;
  return [
    { distM: Math.round(len * 0.14), speedMs: 25, colorHex: 0xdc2626, accentHex: 0xf8fafc },
    { distM: Math.round(len * 0.48), speedMs: 31, colorHex: 0x1d4ed8, accentHex: 0xfacc15 },
    { distM: Math.round(len * 0.82), speedMs: 27, colorHex: 0x059669, accentHex: 0xf8fafc }
  ];
}

function recordEvent(sim, callbacks, msg, deltaScore = 0, tone = 'info') {
  if (deltaScore !== 0 && sim.mode === 'career') {
    sim.score = Math.max(0, Math.round(sim.score + deltaScore));
  }
  sim.eventsLog.unshift({
    time: formatClock(sim.elapsedSec),
    msg,
    delta: deltaScore,
    tone
  });
  if (sim.eventsLog.length > 40) sim.eventsLog.pop();
  if (callbacks && typeof callbacks.onEvent === 'function') {
    callbacks.onEvent(msg, deltaScore, tone);
  }
}

function unlockLiveAchievement(sim, callbacks, achId) {
  if (sim.unlockedThisTrip.includes(achId)) return;
  sim.unlockedThisTrip.push(achId);
  const ach = ACHIEVEMENTS.find(a => a.id === achId);
  if (ach && callbacks && typeof callbacks.onToast === 'function') {
    callbacks.onToast(`${ach.icon} Medali Terbuka: ${ach.title}!`, 0, 'success');
  }
}

export function createSimState() {
  const train = TRAINS[0];
  const route = ROUTES[0];
  const cap = train.passengerCapacity ?? 420;

  return {
    running: false,
    paused: false,
    finished: false,
    mode: 'career',
    quality: 'ultra',
    timeOfDay: 'day',
    weather: 'clear',
    dynamicEnv: false,
    sifaEnabled: true,
    camera: 'cab',
    scenarioId: null,

    train,
    route,
    spline: null,

    distM: 0,
    speedMs: 0,
    speedKmh: 0,
    prevSpeedMs: 0,
    accelMs2: 0,
    reverser: 1,
    throttle: 0,
    brakeCmd: 15,
    brakeBar: 0.65,
    eBrake: false,
    tractionKN: 0,
    dynamicBrake: 0,
    regenBrakeKN: 0,
    dynBrakeActive: false,
    regenActive: false,
    mainResBar: 8.6,
    compressorOn: false,

    fuelPct: 100,
    energyKwh: 0,
    regenKwh: 0,
    passengers: 0,
    passengerCapacity: cap,

    doorsOpen: false,
    headlights: 1,
    wipersOn: false,
    wiperPhase: 0,
    sanderOn: false,
    autopilot: false,
    wheelSlip: false,
    hornPressed: false,

    currentGrade: 0,
    currentCurv: 0,
    currentLimit: 60,
    inTunnel: false,
    prevInTunnel: false,
    onBridge: false,
    nearestCrossingDist: null,

    signals: [],
    aiTrains: [],
    crossedWhistles: new Set(),

    elapsedSec: 0,
    nextStationIdx: 1,
    boardingActive: false,
    boardingTimer: 0,
    boardingDuration: 8,
    stationCompleted: new Set([0]),
    stationLog: buildInitialStationLog(route, 0),

    sifaTimer: 28,
    sifaAlertActive: false,
    sifaCountdown: 6,
    overspeedSec: 0,

    score: 1000,
    comfort: 100,
    spadCount: 0,
    onTimeStops: 0,
    totalStops: 0,
    perfectStops: 0,
    maxSpeedReachedKmh: 0,
    experiencedRain: false,
    envStepIdx: 0,
    eventsLog: [],
    unlockedThisTrip: [],
    cabShake: 0,

    _boardingStartPax: 0,
    _boardingTargetPax: 0,
    _fuelWarned: false,
    _summarySaved: false
  };
}

export function resetTripState(sim, opts = {}) {
  const o = opts && typeof opts === 'object' ? opts : {};

  if (o.scenarioId) {
    const sc = SCENARIOS.find(s => s.id === o.scenarioId);
    if (sc) {
      sim.scenarioId = sc.id;
      sim.train = TRAINS.find(t => t.id === sc.trainId) || TRAINS[0];
      sim.route = ROUTES.find(r => r.id === sc.routeId) || ROUTES[0];
      sim.timeOfDay = sc.timeOfDay;
      sim.weather = sc.weather;
      sim.dynamicEnv = Boolean(sc.dynamicEnv);
      sim.sifaEnabled = sc.sifaEnabled !== false;
      sim.mode = sc.mode || 'career';
    } else {
      sim.scenarioId = null;
    }
  } else {
    if ('scenarioId' in o) sim.scenarioId = null;
    if (o.trainId) sim.train = TRAINS.find(t => t.id === o.trainId) || sim.train;
    if (o.routeId) sim.route = ROUTES.find(r => r.id === o.routeId) || sim.route;
    if (o.timeOfDay) sim.timeOfDay = o.timeOfDay;
    if (o.weather) sim.weather = o.weather;
    if (typeof o.dynamicEnv === 'boolean') sim.dynamicEnv = o.dynamicEnv;
    if (typeof o.sifaEnabled === 'boolean') sim.sifaEnabled = o.sifaEnabled;
    if (o.mode) sim.mode = o.mode;
  }

  sim.running = true;
  sim.paused = false;
  sim.finished = false;

  sim.distM = 0;
  sim.speedMs = 0;
  sim.speedKmh = 0;
  sim.prevSpeedMs = 0;
  sim.accelMs2 = 0;
  sim.reverser = 1;
  sim.throttle = 0;
  sim.brakeCmd = 15;
  sim.brakeBar = 0.65;
  sim.eBrake = false;
  sim.tractionKN = 0;
  sim.dynamicBrake = 0;
  sim.regenBrakeKN = 0;
  sim.dynBrakeActive = false;
  sim.regenActive = false;
  sim.mainResBar = 8.6;
  sim.compressorOn = false;

  sim.fuelPct = 100;
  sim.energyKwh = 0;
  sim.regenKwh = 0;
  const cap = sim.train.passengerCapacity ?? (sim.train.isFreight ? 0 : 400);
  sim.passengerCapacity = cap;
  sim.passengers = sim.train.isFreight || cap <= 0
    ? 0
    : Math.round(cap * (0.38 + Math.random() * 0.24));

  sim.doorsOpen = false;
  sim.headlights = (sim.timeOfDay === 'night' || sim.weather === 'fog') ? 2 : 1;
  sim.wipersOn = sim.weather === 'rain';
  sim.wiperPhase = 0;
  sim.sanderOn = false;
  sim.autopilot = false;
  sim.wheelSlip = false;
  sim.hornPressed = false;

  sim.currentGrade = getTrackGrade(sim.route, 0);
  sim.currentCurv = getTrackCurv(sim.route, 0);
  sim.currentLimit = getSpeedLimit(sim.route, 0, sim.train.maxSpeed);
  sim.inTunnel = isInTunnel(sim.route, 0);
  sim.prevInTunnel = sim.inTunnel;
  sim.onBridge = isOnBridge(sim.route, 0);
  sim.nearestCrossingDist = null;

  sim.elapsedSec = 0;
  sim.nextStationIdx = 1;
  sim.boardingActive = false;
  sim.boardingTimer = 0;
  sim.boardingDuration = 8;
  sim.stationCompleted = new Set([0]);
  sim.stationLog = buildInitialStationLog(sim.route, sim.passengers);
  sim.route.stations.forEach(s => { s._announced = false; });

  sim.crossedWhistles = new Set();
  sim.sifaTimer = 28;
  sim.sifaAlertActive = false;
  sim.sifaCountdown = 6;
  sim.overspeedSec = 0;

  sim.score = 1000;
  sim.comfort = 100;
  sim.spadCount = 0;
  sim.onTimeStops = 0;
  sim.totalStops = 0;
  sim.perfectStops = 0;
  sim.maxSpeedReachedKmh = 0;
  sim.experiencedRain = sim.weather === 'rain';
  sim.envStepIdx = 0;
  sim.eventsLog = [];
  sim.unlockedThisTrip = [];
  sim.cabShake = 0;

  sim._boardingStartPax = sim.passengers;
  sim._boardingTargetPax = sim.passengers;
  sim._fuelWarned = false;
  sim._summarySaved = false;

  sim.spline = buildTrackSpline(sim.route);
  sim.signals = buildSignalsForRoute(sim.route);
  sim.aiTrains = buildAiTrainsForRoute(sim.route);

  return sim;
}

export function stepSimulation(sim, dt, callbacks = {}) {
  if (!sim.running || sim.paused || sim.finished) return;

  const stepDt = clamp(dt || 0.016, 0.0005, 0.05);
  sim.elapsedSec += stepDt;

  // 1. Track geometry & tunnel entry/exit boom trigger
  sim.currentGrade = getTrackGrade(sim.route, sim.distM);
  sim.currentCurv = getTrackCurv(sim.route, sim.distM);
  sim.currentLimit = getSpeedLimit(sim.route, sim.distM, sim.train.maxSpeed);
  sim.inTunnel = isInTunnel(sim.route, sim.distM);
  sim.onBridge = isOnBridge(sim.route, sim.distM);

  if (sim.inTunnel !== sim.prevInTunnel) {
    const entering = sim.inTunnel;
    sim.prevInTunnel = sim.inTunnel;
    if (Math.abs(sim.speedKmh) >= 20) {
      callbacks.onTunnelTransition?.(entering, Math.abs(sim.speedKmh));
    }
  }

  // 2. Dynamic Environment Progression (time & weather shifts over trip)
  if (sim.dynamicEnv && sim.route.lengthM > 0) {
    const progress = sim.distM / sim.route.lengthM;
    if (sim.envStepIdx === 0 && progress >= 0.34) {
      sim.envStepIdx = 1;
      const tIdx = TIME_CYCLE.indexOf(sim.timeOfDay);
      sim.timeOfDay = TIME_CYCLE[(tIdx + 1) % TIME_CYCLE.length];
      if (sim.weather === 'fog' && sim.timeOfDay === 'day') {
        sim.weather = 'clear';
      }
      if (sim.timeOfDay === 'night' && sim.headlights < 2) sim.headlights = 2;
      callbacks.onEnvChange?.(sim.timeOfDay, sim.weather);
      const envName = { morning: 'Pagi', day: 'Siang', sunset: 'Senja', night: 'Malam' }[sim.timeOfDay];
      callbacks.onToast?.(`🌤️ Cuaca Dinamis: Memasuki waktu ${envName}${sim.weather === 'clear' ? ' Cerah' : ''}`, 0, 'info');
    } else if (sim.envStepIdx === 1 && progress >= 0.68) {
      sim.envStepIdx = 2;
      if (sim.route.scenery === 'mountain' && sim.weather === 'clear') {
        sim.weather = 'rain';
        sim.experiencedRain = true;
        callbacks.onEnvChange?.(sim.timeOfDay, sim.weather);
        callbacks.onToast?.('🌧️ Cuaca Dinamis: Hujan mulai turun! Aktifkan wiper [V] & waspadai selip.', 0, 'warn');
      } else {
        const tIdx = TIME_CYCLE.indexOf(sim.timeOfDay);
        sim.timeOfDay = TIME_CYCLE[(tIdx + 1) % TIME_CYCLE.length];
        if (sim.timeOfDay === 'night' && sim.headlights < 2) sim.headlights = 2;
        callbacks.onEnvChange?.(sim.timeOfDay, sim.weather);
        const envName = { morning: 'Pagi', day: 'Siang', sunset: 'Senja', night: 'Malam' }[sim.timeOfDay];
        callbacks.onToast?.(`🌗 Cuaca Dinamis: Langit beralih ke ${envName}`, 0, 'info');
      }
    }
  }
  if (sim.weather === 'rain') sim.experiencedRain = true;

  // 3. Autopilot controller
  if (sim.autopilot && !sim.eBrake && !sim.doorsOpen) {
    const nextSt = sim.route.stations[sim.nextStationIdx];
    const distToSt = nextSt ? nextSt.distM - sim.distM : 9999;
    let targetKmh = sim.currentLimit - 4;

    const nextSig = sim.signals.find(s => s.distM > sim.distM - 10);
    if (nextSig) {
      const dSig = nextSig.distM - sim.distM;
      if (nextSig.aspect === 'RED' && dSig < 800) {
        targetKmh = dSig < 55 ? 0 : Math.min(targetKmh, Math.sqrt(Math.max(0, dSig) * 2.4) * 1.38);
      } else if (nextSig.aspect === 'YELLOW' && dSig < 720) {
        targetKmh = Math.min(targetKmh, 45);
      }
    }
    if (nextSt && distToSt < 1300) {
      targetKmh = distToSt < 4 ? 0 : Math.min(targetKmh, Math.sqrt(Math.max(0, distToSt) * 1.75) * 1.85);
    }

    const err = targetKmh - sim.speedKmh;
    if (err > 3) {
      sim.brakeCmd = 0;
      sim.throttle = Math.min(8, Math.max(1, Math.round(err / 6)));
    } else if (err < -2) {
      sim.throttle = 0;
      sim.brakeCmd = Math.min(85, Math.max(15, Math.round(-err * 4.5)));
    } else if (targetKmh === 0 && sim.speedKmh < 2) {
      sim.throttle = 0;
      sim.brakeCmd = 45;
    } else {
      sim.throttle = err > 0.5 ? 1 : 0;
      sim.brakeCmd = 0;
    }
    sim.reverser = 1;
  }

  // 4. Pneumatic Brake Pipe BAR lag + Main Reservoir (7.0 - 9.0 BAR) & Compressor
  const targetBar = sim.eBrake ? 5.0 : (sim.brakeCmd / 100) * 4.2;
  const resHealth = sim.mainResBar < 7.3 ? 0.72 : 1.0;
  const barSpeed = sim.eBrake ? 5.5 : (1.58 * sim.train.brakeRate * resHealth);
  const prevBar = sim.brakeBar;

  if (sim.brakeBar < targetBar) {
    sim.brakeBar = Math.min(targetBar, sim.brakeBar + barSpeed * stepDt);
  } else if (sim.brakeBar > targetBar) {
    sim.brakeBar = Math.max(targetBar, sim.brakeBar - barSpeed * 1.15 * stepDt);
  }

  const barDelta = Math.abs(sim.brakeBar - prevBar);
  if (barDelta > 0.0001) {
    // Recharging brake pipe on release consumes more air from Main Reservoir than application
    const airFactor = sim.brakeBar < prevBar ? 0.24 : 0.14;
    sim.mainResBar -= barDelta * airFactor;
  }
  if (sim.hornPressed) sim.mainResBar -= 0.09 * stepDt;
  if (sim.sanderOn) sim.mainResBar -= 0.05 * stepDt;

  // Air Compressor hysteresis (7.65 BAR cut-in -> 8.95 BAR cut-out)
  if (!sim.compressorOn && sim.mainResBar <= 7.65) {
    sim.compressorOn = true;
  }
  if (sim.compressorOn) {
    const chargeRate = sim.train.isFreight ? 0.22 : 0.30;
    sim.mainResBar += chargeRate * stepDt;
    if (sim.mainResBar >= 8.95) {
      sim.mainResBar = 8.95;
      sim.compressorOn = false;
    }
  }
  sim.mainResBar = clamp(sim.mainResBar, 7.0, 9.0);

  // 5. Electric Dynamic / Regenerative Braking (blended for KRL & Whoosh, rheostatic assist for modern diesels)
  const absSpeedKmh = Math.abs(sim.speedKmh);
  const isElectric = Boolean(sim.train.isElectric);
  const brakeDemand = sim.eBrake ? 100 : sim.brakeCmd;

  if (isElectric && brakeDemand > 0 && absSpeedKmh > 6) {
    const regenFade = clamp((absSpeedKmh - 6) / 14, 0, 1);
    sim.dynamicBrake = Math.round(clamp(brakeDemand, 0, 100) * regenFade);
    sim.regenBrakeKN = (sim.dynamicBrake / 100) * sim.train.maxBrakeKN * 0.56;
  } else if (!isElectric && sim.train.id !== 'cc201' && brakeDemand > 0 && absSpeedKmh > 18) {
    const dynFade = clamp((absSpeedKmh - 18) / 15, 0, 1);
    sim.dynamicBrake = Math.round(clamp(brakeDemand * 0.72, 0, 75) * dynFade);
    sim.regenBrakeKN = 0;
  } else {
    sim.dynamicBrake = 0;
    sim.regenBrakeKN = 0;
  }
  sim.dynBrakeActive = sim.dynamicBrake > 0;
  sim.regenActive = isElectric && sim.regenBrakeKN > 0;

  // 6. Adhesion, Wheel Slip & Sanding
  const wetFactor = sim.weather === 'rain' ? 0.68 : (sim.weather === 'fog' ? 0.90 : 1.0);
  const adhesion = Math.min(1.06, wetFactor + (sim.sanderOn ? 0.34 : 0));
  const rawSlip = (sim.throttle / 8) * (1.05 - adhesion) * (1 + Math.max(0, sim.currentGrade) * 0.25);
  sim.wheelSlip = (
    sim.throttle >= 6 &&
    sim.weather === 'rain' &&
    !sim.sanderOn &&
    absSpeedKmh < 65 &&
    rawSlip > 0.22
  );

  // 7. Traction Curve, Braking Force, Gradient Gravity & Davis Drag
  const hasFuel = isElectric || sim.fuelPct > 0.05;
  if (!hasFuel && !sim._fuelWarned) {
    sim._fuelWarned = true;
    callbacks.onToast?.('⛽ Bahan bakar habis! Lokomotif kehilangan daya traksi.', 0, 'danger');
  }

  const canPower = !sim.doorsOpen && !sim.eBrake && sim.reverser !== 0 && sim.brakeBar < 1.8 && hasFuel;
  const speedRatio = Math.min(1, absSpeedKmh / sim.train.maxSpeed);
  let tractiveKN = 0;
  if (canPower && sim.throttle > 0) {
    // Hyperbolic power-limited traction taper with adhesion reduction on slip
    const powerTaper = Math.max(0.18, 1 - 0.72 * speedRatio);
    tractiveKN = sim.train.maxTractionKN * (sim.throttle / 8) * powerTaper * (sim.wheelSlip ? 0.35 : 1.0) * sim.reverser;
  }
  sim.tractionKN = tractiveKN;

  const rainBrakeFactor = sim.weather === 'rain' ? (isElectric ? 0.90 : 0.85) : 1.0;
  const pneumaticKN = (sim.brakeBar / 4.2) * sim.train.maxBrakeKN * rainBrakeFactor;
  // Blend regen/dynamic assist smoothly so total deceleration is realistic & responsive
  const dynAssistKN = isElectric
    ? sim.regenBrakeKN * 0.18
    : (sim.dynamicBrake / 100) * sim.train.maxBrakeKN * 0.14;
  const brakeKN = pneumaticKN + dynAssistKN;

  const gradeKN = -sim.train.massTons * 9.81 * (sim.currentGrade / 100);

  // Davis drag: rolling + mechanical/curve flange + aerodynamic (+ tunnel piston effect)
  const v = Math.abs(sim.speedMs);
  const aeroCoeff = sim.train.id === 'whoosh' ? 0.0062 : (sim.train.id === 'cc205' ? 0.023 : 0.0165);
  const mechCoeff = sim.train.id === 'whoosh' ? 0.00007 : 0.00016;
  const rollCoeff = sim.train.id === 'whoosh' ? 0.011 : 0.013;
  const tunnelAeroMult = sim.inTunnel ? 1.2 : 1.0;
  const curveDragKN = sim.train.massTons * Math.abs(sim.currentCurv) * 0.011;
  const dragKN = sim.train.massTons * (rollCoeff + mechCoeff * v) + curveDragKN + aeroCoeff * tunnelAeroMult * v * v;

  let netKN = tractiveKN + gradeKN;
  if (sim.speedMs > 0.05) {
    netKN -= (brakeKN + dragKN);
  } else if (sim.speedMs < -0.05) {
    netKN += (brakeKN + dragKN);
  } else if (Math.abs(netKN) <= brakeKN + sim.train.massTons * 0.025) {
    netKN = 0;
    sim.speedMs = 0;
  }

  sim.prevSpeedMs = sim.speedMs;
  sim.speedMs += (netKN / sim.train.massTons) * stepDt;
  if (
    (sim.prevSpeedMs > 0 && sim.speedMs < 0 && tractiveKN >= 0) ||
    (sim.prevSpeedMs < 0 && sim.speedMs > 0 && tractiveKN <= 0)
  ) {
    sim.speedMs = 0;
  }

  sim.speedMs = clamp(sim.speedMs, -15, (sim.train.maxSpeed + 18) / 3.6);
  sim.speedKmh = sim.speedMs * 3.6;
  sim.accelMs2 = (sim.speedMs - sim.prevSpeedMs) / stepDt;
  sim.distM = Math.max(0, sim.distM + sim.speedMs * stepDt);
  sim.cabShake = Math.min(1, Math.abs(sim.speedKmh) / 180) * (sim.onBridge ? 1.4 : 1.0);

  if (Math.abs(sim.speedKmh) > sim.maxSpeedReachedKmh) {
    sim.maxSpeedReachedKmh = Math.abs(sim.speedKmh);
    if (sim.train.id === 'whoosh' && sim.maxSpeedReachedKmh >= 340) {
      unlockLiveAchievement(sim, callbacks, 'speed_350');
    }
  }

  // 8. Fuel / Energy Consumption & Regenerative Energy Recovery
  const wheelPowerKw = Math.abs(tractiveKN) * Math.abs(sim.speedMs);
  const auxKw = (sim.train.isFreight ? 18 : 44) + (sim.compressorOn ? 14 : 0) + (sim.headlights > 0 ? 4 : 0);

  if (isElectric) {
    const drawKw = (wheelPowerKw / 0.88) + auxKw;
    sim.energyKwh += (drawKw * stepDt) / 3600;
    if (sim.regenBrakeKN > 0 && Math.abs(sim.speedMs) > 1.5) {
      const regenKw = sim.regenBrakeKN * Math.abs(sim.speedMs) * 0.72;
      sim.regenKwh += (regenKw * stepDt) / 3600;
    }
    const netKwh = Math.max(0, sim.energyKwh - sim.regenKwh);
    const budget = sim.train.energyBudgetKwh || 400;
    sim.fuelPct = clamp(100 - (netKwh / budget) * 100, 0, 100);
  } else {
    sim.energyKwh += ((wheelPowerKw + auxKw) * stepDt) / 3600;
    const burnLPerSec = 0.042 + (sim.throttle / 8) * (sim.train.maxTractionKN / 320) * 0.72 + (sim.compressorOn ? 0.015 : 0);
    const tankL = sim.train.fuelCapacityL || 3200;
    sim.fuelPct = clamp(sim.fuelPct - ((burnLPerSec * stepDt) / tankL) * 100, 0, 100);
  }

  // 9. Passenger Comfort & Overspeed
  if (Math.abs(sim.speedKmh) > 5 && Math.abs(sim.accelMs2) > 1.45) {
    sim.comfort = Math.max(0, sim.comfort - Math.abs(sim.accelMs2 - 1.45) * 4.5 * stepDt);
  } else if (Math.abs(sim.speedKmh) > 5) {
    sim.comfort = Math.min(100, sim.comfort + 0.4 * stepDt);
  }

  if (sim.speedKmh > sim.currentLimit + 5) {
    sim.overspeedSec += stepDt;
    if (sim.overspeedSec > 2.2) {
      sim.overspeedSec = 0;
      recordEvent(
        sim,
        callbacks,
        `Melebihi batas kecepatan (${Math.round(sim.speedKmh)}/${sim.currentLimit} km/j)!`,
        -60,
        'danger'
      );
    }
  } else {
    sim.overspeedSec = 0;
  }

  // 10. Signals, Dynamic Hold Signal & SPAD
  let holdClearedNow = false;
  for (const sig of sim.signals) {
    if (sig.isHold && !sig.holdCleared) {
      const dToSig = sig.distM - sim.distM;
      if (dToSig < 450 && dToSig > 5 && Math.abs(sim.speedKmh) < 12) {
        sig.holdWait = (sig.holdWait || 0) + stepDt;
        if (sig.holdWait >= 5.5) {
          sig.aspect = 'GREEN';
          sig.holdCleared = true;
          holdClearedNow = true;
          recordEvent(sim, callbacks, 'Sinyal berubah HIJAU — jalur aman!', +150, 'success');
          callbacks.onChime?.('depart');
        }
      }
    }
    if (!sig.passed && sim.distM > sig.distM + 6) {
      sig.passed = true;
      if (sig.aspect === 'RED') {
        sim.spadCount++;
        if (sim.mode === 'career') {
          sim.eBrake = true;
          sim.throttle = 0;
          callbacks.onBrakeHiss?.(1.0);
          recordEvent(sim, callbacks, 'PELANGGARAN SINYAL MERAH (SPAD)! Rem Darurat aktif!', -350, 'danger');
        } else {
          recordEvent(sim, callbacks, 'Melewati Sinyal Merah (Mode Bebas)', 0, 'warn');
        }
      } else if (sig.aspect === 'YELLOW' && sim.speedKmh > 65) {
        recordEvent(sim, callbacks, 'Sinyal Kuning! Kurangi kecepatan.', -30, 'warn');
      }
    }
  }
  if (holdClearedNow) {
    sim.signals.forEach(s => { if (s.linkedHold) s.aspect = 'GREEN'; });
  }

  // 11. Semboyan 35 Level Crossing Whistles
  let nearC = null;
  for (const cr of sim.route.crossings) {
    const d = cr.distM - sim.distM;
    if (nearC === null || Math.abs(d) < Math.abs(nearC)) nearC = d;
    if (d > -30 && d < 360 && sim.hornPressed && !sim.crossedWhistles.has(cr.distM)) {
      sim.crossedWhistles.add(cr.distM);
      recordEvent(sim, callbacks, `Semboyan 35 (${cr.name}) — Klakson tepat waktu!`, +100, 'success');
    }
  }
  sim.nearestCrossingDist = nearC;

  // 12. AI Oncoming Trains
  for (const ai of sim.aiTrains) {
    ai.distM -= ai.speedMs * stepDt;
    if (ai.distM < sim.distM - 900) {
      ai.distM = sim.distM + 2600 + Math.random() * 2400;
    }
  }

  // 13. SIFA Vigilance System
  if (sim.sifaEnabled && sim.mode === 'career' && Math.abs(sim.speedKmh) > 22 && !sim.autopilot) {
    if (!sim.sifaAlertActive) {
      sim.sifaTimer -= stepDt;
      if (sim.sifaTimer <= 0) {
        sim.sifaAlertActive = true;
        sim.sifaCountdown = 6.5;
        callbacks.onChime?.('sifa');
      }
    } else {
      const prevBeat = Math.floor(sim.sifaCountdown * 2);
      sim.sifaCountdown -= stepDt;
      if (Math.floor(sim.sifaCountdown * 2) !== prevBeat) {
        callbacks.onChime?.('sifa');
      }
      if (sim.sifaCountdown <= 0) {
        sim.sifaAlertActive = false;
        sim.sifaTimer = 32;
        sim.eBrake = true;
        sim.throttle = 0;
        callbacks.onBrakeHiss?.(1.0);
        recordEvent(sim, callbacks, 'SIFA tidak dikonfirmasi! Rem Darurat aktif.', -150, 'danger');
      }
    }
  } else {
    sim.sifaAlertActive = false;
  }

  // 14. Stations, PA Announcements, Boarding, Passenger Flow & Timetable Log
  const nextSt = sim.route.stations[sim.nextStationIdx];
  if (nextSt) {
    const dToSt = nextSt.distM - sim.distM;

    if (dToSt < 680 && dToSt > 520 && !nextSt._announced) {
      nextSt._announced = true;
      callbacks.onToast?.(`📢 Perhatian: Kereta segera tiba di ${nextSt.name}. Siapkan pengereman!`, 0, 'info');
      callbacks.onChime?.('station');
      callbacks.onPA?.(
        sim.train.isFreight
          ? `Perhatian masinis, kereta barang segera memasuki emplasemen ${nextSt.name}.`
          : `Perhatian para penumpang, sebentar lagi kereta akan tiba di ${nextSt.name}. Pastikan barang bawaan Anda tidak tertinggal.`
      );
    }

    if (sim.boardingActive) {
      sim.boardingTimer += stepDt;
      const frac = clamp(sim.boardingTimer / Math.max(0.5, sim.boardingDuration), 0, 1);
      if (!sim.train.isFreight) {
        sim.passengers = Math.round(
          sim._boardingStartPax + (sim._boardingTargetPax - sim._boardingStartPax) * frac
        );
      }

      if (sim.boardingTimer >= sim.boardingDuration) {
        sim.boardingActive = false;
        sim.passengers = sim._boardingTargetPax;
        sim.stationCompleted.add(sim.nextStationIdx);

        const logEntry = sim.stationLog[sim.nextStationIdx];
        if (logEntry) logEntry.status = 'done';

        callbacks.onChime?.('depart');
        if (sim.nextStationIdx === sim.route.stations.length - 1) {
          callbacks.onFinish?.();
          return;
        }

        const nextTarget = sim.route.stations[sim.nextStationIdx + 1];
        recordEvent(sim, callbacks, `Penumpang selesai di ${nextSt.name}. Tutup pintu [O] & berangkat!`, +120, 'success');
        if (!sim.train.isFreight && nextTarget) {
          callbacks.onPA?.(`Pintu akan segera ditutup. Stasiun berikutnya, ${nextTarget.name}.`);
        }
        sim.nextStationIdx++;
      }
    }

    if (dToSt < -140 && !sim.stationCompleted.has(sim.nextStationIdx)) {
      sim.stationCompleted.add(sim.nextStationIdx);
      sim.totalStops++;
      const logEntry = sim.stationLog[sim.nextStationIdx];
      if (logEntry) {
        logEntry.status = 'missed';
        logEntry.actualSec = Math.round(sim.elapsedSec);
        logEntry.delaySec = Math.round(sim.elapsedSec - nextSt.schedSec);
      }
      recordEvent(sim, callbacks, `Melewati ${nextSt.name} tanpa berhenti!`, -250, 'danger');
      if (sim.nextStationIdx === sim.route.stations.length - 1) {
        callbacks.onFinish?.();
        return;
      }
      sim.nextStationIdx++;
    }
  }

  // 15. End of Track Check
  if (sim.distM >= sim.route.lengthM - 50) {
    callbacks.onFinish?.();
    return;
  }

  // 16. Wipers animation phase
  if (sim.wipersOn) {
    sim.wiperPhase = (sim.wiperPhase + stepDt * 3.1) % (Math.PI * 2);
  }
}

export function ackSifa(sim, callbacks = {}) {
  if (sim.sifaAlertActive) {
    sim.sifaAlertActive = false;
    sim.sifaTimer = 32 + Math.random() * 14;
    recordEvent(sim, callbacks, 'SIFA dikonfirmasi tepat waktu', +25, 'success');
  } else {
    sim.sifaTimer = Math.max(sim.sifaTimer, 22);
  }
}

export function toggleDoors(sim, callbacks = {}) {
  if (!sim.running || sim.paused) return false;
  if (Math.abs(sim.speedKmh) > 1.5) {
    callbacks.onToast?.('Berhentikan kereta (0 km/j) untuk membuka pintu!', 0, 'warn');
    return false;
  }

  const st = sim.route.stations[sim.nextStationIdx];
  if (!sim.doorsOpen) {
    if (!st || Math.abs(st.distM - sim.distM) > 45) {
      callbacks.onToast?.('Posisi kereta terlalu jauh dari peron (maks ±45m)!', 0, 'warn');
      return false;
    }

    sim.doorsOpen = true;
    sim.throttle = 0;
    callbacks.onChime?.('door');

    if (!sim.stationCompleted.has(sim.nextStationIdx) && !sim.boardingActive) {
      const errM = Math.abs(st.distM - sim.distM);
      let pts = errM <= 6 ? 300 : errM <= 18 ? 200 : 100;
      const label = errM <= 6 ? 'SEMPURNA!' : errM <= 18 ? 'Sangat Tepat' : 'Baik';
      if (errM <= 6) {
        sim.perfectStops++;
        unlockLiveAchievement(sim, callbacks, 'perfect_stop');
      }

      const delaySec = sim.elapsedSec - st.schedSec;
      let timeNote = 'Tepat Waktu';
      if (delaySec <= 25) {
        sim.onTimeStops++;
        pts += 100;
      } else {
        timeNote = `Telat ${Math.round(delaySec)} dtk`;
      }

      // Compute realistic passenger alighting & boarding
      const isLast = sim.nextStationIdx === sim.route.stations.length - 1;
      let alighted = 0;
      let boarded = 0;
      if (!sim.train.isFreight && sim.passengerCapacity > 0) {
        if (isLast) {
          alighted = sim.passengers;
          boarded = 0;
        } else {
          alighted = Math.min(sim.passengers, Math.round(sim.passengers * (0.28 + Math.random() * 0.24)));
          const remaining = sim.passengers - alighted;
          const freeSeats = Math.max(0, sim.passengerCapacity - remaining);
          boarded = Math.min(freeSeats, Math.round(sim.passengerCapacity * (0.20 + Math.random() * 0.26)));
        }
      }

      sim._boardingStartPax = sim.passengers;
      sim._boardingTargetPax = Math.max(0, sim.passengers - alighted + boarded);

      const logEntry = sim.stationLog[sim.nextStationIdx];
      if (logEntry) {
        logEntry.actualSec = Math.round(sim.elapsedSec);
        logEntry.delaySec = Math.round(delaySec);
        logEntry.stopErrorM = Math.round(errM * 10) / 10;
        logEntry.status = 'boarding';
        logEntry.alighted = alighted;
        logEntry.boarded = boarded;
      }

      sim.totalStops++;
      sim.boardingActive = true;
      sim.boardingTimer = 0;
      sim.boardingDuration = st.stopSec || 8;

      const paxNote = sim.train.isFreight ? '' : ` • -${alighted}/+${boarded} pnp`;
      recordEvent(
        sim,
        callbacks,
        `Berhenti di ${st.name}: ${label} (±${Math.round(errM)}m, ${timeNote}${paxNote})`,
        pts,
        'success'
      );

      if (!sim.train.isFreight) {
        callbacks.onPA?.(
          isLast
            ? `Selamat datang di ${st.name}, stasiun tujuan akhir. Terima kasih telah menggunakan Kereta Api Nusantara.`
            : `Tiba di ${st.name}. Pintu dibuka, silakan turun dengan hati-hati.`
        );
      }
    }
    return true;
  } else {
    if (sim.boardingActive) {
      callbacks.onToast?.('Tunggu penumpang selesai naik & turun!', 0, 'warn');
      return false;
    }
    sim.doorsOpen = false;
    callbacks.onChime?.('door');
    callbacks.onToast?.('Pintu ditutup — Siap berangkat!', 0, 'info');
    return true;
  }
}

export function computeTripSummary(sim) {
  sim.finished = true;
  sim.running = false;

  const comfortBonus = Math.round(sim.comfort * 3);
  const totalScore = sim.score + comfortBonus;
  const expectedStops = Math.max(1, sim.route.stations.length - 1);
  const ratio = totalScore / (1000 + expectedStops * 480);

  let grade = 'C';
  let gradeColor = '#f59e0b';
  if (ratio >= 0.92 && sim.spadCount === 0) {
    grade = 'S';
    gradeColor = '#10b981';
  } else if (ratio >= 0.78 && sim.spadCount === 0) {
    grade = 'A';
    gradeColor = '#0ea5e9';
  } else if (ratio >= 0.62) {
    grade = 'B';
    gradeColor = '#6366f1';
  } else if (ratio < 0.42) {
    grade = 'D';
    gradeColor = '#dc2626';
  }

  // Evaluate all 6 achievements
  const completedRoute = sim.distM >= sim.route.lengthM * 0.75;
  const earnedIds = new Set(sim.unlockedThisTrip);

  if (sim.perfectStops >= 1) earnedIds.add('perfect_stop');
  if (completedRoute && sim.spadCount === 0) earnedIds.add('zero_spad');
  if (sim.train.id === 'whoosh' && sim.maxSpeedReachedKmh >= 340) earnedIds.add('speed_350');
  if (completedRoute && sim.experiencedRain && sim.spadCount === 0 && sim.comfort >= 80) earnedIds.add('rain_master');
  if (completedRoute && sim.train.id === 'cc205') earnedIds.add('freight_king');
  if (
    completedRoute &&
    sim.comfort >= 88 &&
    (sim.train.isElectric ? sim.regenKwh >= 10 : sim.fuelPct >= 82)
  ) {
    earnedIds.add('eco_driver');
  }

  sim.unlockedThisTrip = Array.from(earnedIds);

  const career = loadCareer();
  const prevAch = new Set(career.achievements || []);
  const newlyUnlockedAchievements = ACHIEVEMENTS.filter(a => earnedIds.has(a.id) && !prevAch.has(a.id));

  const scenario = sim.scenarioId ? SCENARIOS.find(s => s.id === sim.scenarioId) : null;
  const scenarioBonusXp = (scenario && completedRoute && sim.spadCount === 0) ? (scenario.bonusXp || 0) : 0;
  const achBonusXp = newlyUnlockedAchievements.reduce((acc, a) => acc + (a.xpReward || 0), 0);

  const baseXp = sim.mode === 'career' ? Math.max(120, Math.round(totalScore * 0.25)) : 80;
  const xpGain = baseXp + scenarioBonusXp + achBonusXp;

  if (!sim._summarySaved) {
    sim._summarySaved = true;
    career.xp += xpGain;
    career.trips += 1;
    career.totalKm = Math.round((career.totalKm + sim.distM / 1000) * 10) / 10;
    career.bestScores[sim.route.id] = Math.max(career.bestScores[sim.route.id] || 0, totalScore);
    career.achievements = Array.from(new Set([...(career.achievements || []), ...earnedIds]));
    saveCareer(career);
  }

  return {
    grade,
    gradeColor,
    score: totalScore,
    baseScore: sim.score,
    comfortBonus,
    xpGain,
    scenarioBonusXp,
    achBonusXp,
    stats: {
      elapsedSec: sim.elapsedSec,
      distKm: Math.round((sim.distM / 1000) * 100) / 100,
      comfort: Math.round(sim.comfort),
      onTimeStops: sim.onTimeStops,
      expectedStops,
      totalStops: sim.totalStops,
      perfectStops: sim.perfectStops,
      spadCount: sim.spadCount,
      maxSpeedKmh: Math.round(sim.maxSpeedReachedKmh),
      fuelPct: Math.round(sim.fuelPct),
      energyKwh: Math.round(sim.energyKwh * 10) / 10,
      regenKwh: Math.round(sim.regenKwh * 10) / 10,
      passengers: sim.passengers
    },
    newlyUnlockedAchievements,
    career
  };
}
