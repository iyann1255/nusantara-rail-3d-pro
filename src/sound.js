// ============================================================================
// PROCEDURAL WEB AUDIO ENGINE (Multi-Layer Traction, Mechanical, Env & ID PA)
// Zero external audio files — 100% Web Audio API + optional Web Speech API
// ============================================================================

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.voiceEnabled = true;
    this.initialized = false;

    this.hornNodes = null;
    this.hornActive = false;

    this.lastClackDist = 0;
    this.lastBellTime = 0;
    this._lastUpdateMs = 0;
    this._lastTunnelBoomMs = 0;
    this._prevInTunnel = null;
    this._wasActive = false;

    // Smoothed physical audio states
    this.turboSpool = 0;
    this._idVoice = null;
    this._voicesBound = false;

    this._initSpeechVoices();
  }

  _initSpeechVoices() {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) return;
      const pickVoice = () => {
        try {
          const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
          if (!Array.isArray(voices) || voices.length === 0) return;
          this._idVoice =
            voices.find((v) => v.lang && v.lang.toLowerCase() === 'id-id') ||
            voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id')) ||
            voices.find((v) => v.name && /indonesia/i.test(v.name)) ||
            null;
        } catch (_) {}
      };
      pickVoice();
      if (!this._voicesBound && typeof window.speechSynthesis.addEventListener === 'function') {
        this._voicesBound = true;
        window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
      } else if (!this._voicesBound && 'onvoiceschanged' in window.speechSynthesis) {
        this._voicesBound = true;
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }
    } catch (_) {}
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return;
      this.ctx = new AC();
      const sr = this.ctx.sampleRate;

      // Master gain -> gentle dynamics limiter -> destination
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.58 : 0;

      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -8;
      this.limiter.knee.value = 14;
      this.limiter.ratio.value = 4;
      this.limiter.attack.value = 0.004;
      this.limiter.release.value = 0.14;

      this.master.connect(this.limiter);
      this.limiter.connect(this.ctx.destination);

      // Acoustic cab-insulation bus (subtle lowpass & attenuation in cab view)
      this.cabFilter = this.ctx.createBiquadFilter();
      this.cabFilter.type = 'lowpass';
      this.cabFilter.frequency.value = 6500;
      this.cabBus = this.ctx.createGain();
      this.cabBus.gain.value = 1.0;
      this.cabBus.connect(this.cabFilter);
      this.cabFilter.connect(this.master);

      // Shared procedural noise buffers (white + Paul Kellet pink noise)
      const whiteLen = sr * 2;
      this.noiseBuf = this.ctx.createBuffer(1, whiteLen, sr);
      const whiteData = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < whiteLen; i++) {
        whiteData[i] = Math.random() * 2 - 1;
      }

      const pinkLen = sr * 3;
      this.pinkNoiseBuf = this.ctx.createBuffer(1, pinkLen, sr);
      const pinkData = this.pinkNoiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < pinkLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        pinkData[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11));
        b6 = w * 0.115926;
      }

      // ======================================================================
      // LAYER 1A: DIESEL ENGINE (Layered Firing-Pulse Chug + Turbo Whine)
      // ======================================================================
      this.dieselOsc1 = this.ctx.createOscillator(); // Main cylinder rumble
      this.dieselOsc2 = this.ctx.createOscillator(); // Sub-bass weight
      this.dieselOsc3 = this.ctx.createOscillator(); // Exhaust rasp harmonic
      this.dieselOsc1.type = 'sawtooth';
      this.dieselOsc2.type = 'triangle';
      this.dieselOsc3.type = 'square';
      this.dieselOsc1.frequency.value = 36;
      this.dieselOsc2.frequency.value = 18;
      this.dieselOsc3.frequency.value = 54;

      this.dieselSubGain = this.ctx.createGain();
      this.dieselSubGain.gain.value = 0.75;
      this.dieselRaspGain = this.ctx.createGain();
      this.dieselRaspGain.gain.value = 0.28;

      this.dieselFilter = this.ctx.createBiquadFilter();
      this.dieselFilter.type = 'lowpass';
      this.dieselFilter.frequency.value = 190;
      this.dieselFilter.Q.value = 1.6;

      // Amplitude modulation LFO for authentic diesel firing-order chug
      this.dieselChugGain = this.ctx.createGain();
      this.dieselChugGain.gain.value = 0.72;
      this.dieselLfo = this.ctx.createOscillator();
      this.dieselLfo.type = 'sine';
      this.dieselLfo.frequency.value = 7.5;
      this.dieselLfoDepth = this.ctx.createGain();
      this.dieselLfoDepth.gain.value = 0.28;
      this.dieselLfo.connect(this.dieselLfoDepth);
      this.dieselLfoDepth.connect(this.dieselChugGain.gain);

      this.dieselOutGain = this.ctx.createGain();
      this.dieselOutGain.gain.value = 0;

      this.dieselOsc1.connect(this.dieselFilter);
      this.dieselOsc2.connect(this.dieselSubGain);
      this.dieselSubGain.connect(this.dieselFilter);
      this.dieselOsc3.connect(this.dieselRaspGain);
      this.dieselRaspGain.connect(this.dieselFilter);
      this.dieselFilter.connect(this.dieselChugGain);
      this.dieselChugGain.connect(this.dieselOutGain);
      this.dieselOutGain.connect(this.cabBus);

      this.dieselOsc1.start();
      this.dieselOsc2.start();
      this.dieselOsc3.start();
      this.dieselLfo.start();

      // Turbocharger whine (spools up/down with realistic lag)
      this.turboOsc1 = this.ctx.createOscillator();
      this.turboOsc2 = this.ctx.createOscillator();
      this.turboOsc1.type = 'sine';
      this.turboOsc2.type = 'triangle';
      this.turboOsc1.frequency.value = 820;
      this.turboOsc2.frequency.value = 1230;
      this.turboHarmGain = this.ctx.createGain();
      this.turboHarmGain.gain.value = 0.22;
      this.turboFilter = this.ctx.createBiquadFilter();
      this.turboFilter.type = 'bandpass';
      this.turboFilter.frequency.value = 1200;
      this.turboFilter.Q.value = 2.4;
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;

      this.turboOsc1.connect(this.turboFilter);
      this.turboOsc2.connect(this.turboHarmGain);
      this.turboHarmGain.connect(this.turboFilter);
      this.turboFilter.connect(this.turboGain);
      this.turboGain.connect(this.cabBus);
      this.turboOsc1.start();
      this.turboOsc2.start();

      // ======================================================================
      // LAYER 1B: COMMUTER EMU VVVF INVERTER (Multi-Step Harmonic Sweep)
      // ======================================================================
      this.vvvfOsc1 = this.ctx.createOscillator();
      this.vvvfOsc2 = this.ctx.createOscillator();
      this.vvvfOsc3 = this.ctx.createOscillator();
      this.vvvfOsc1.type = 'sine';
      this.vvvfOsc2.type = 'triangle';
      this.vvvfOsc3.type = 'sawtooth';
      this.vvvfOsc1.frequency.value = 240;
      this.vvvfOsc2.frequency.value = 360;
      this.vvvfOsc3.frequency.value = 480;

      this.vvvfHarm2Gain = this.ctx.createGain();
      this.vvvfHarm2Gain.gain.value = 0.42;
      this.vvvfHarm3Gain = this.ctx.createGain();
      this.vvvfHarm3Gain.gain.value = 0.14;

      this.vvvfFilter = this.ctx.createBiquadFilter();
      this.vvvfFilter.type = 'bandpass';
      this.vvvfFilter.frequency.value = 900;
      this.vvvfFilter.Q.value = 1.1;

      this.vvvfGain = this.ctx.createGain();
      this.vvvfGain.gain.value = 0;

      this.vvvfOsc1.connect(this.vvvfFilter);
      this.vvvfOsc2.connect(this.vvvfHarm2Gain);
      this.vvvfHarm2Gain.connect(this.vvvfFilter);
      this.vvvfOsc3.connect(this.vvvfHarm3Gain);
      this.vvvfHarm3Gain.connect(this.vvvfFilter);
      this.vvvfFilter.connect(this.vvvfGain);
      this.vvvfGain.connect(this.cabBus);
      this.vvvfOsc1.start();
      this.vvvfOsc2.start();
      this.vvvfOsc3.start();

      // ======================================================================
      // LAYER 1C: HIGH-SPEED ELECTRIC TRACTION HUM (Refined PMSM/IGBT)
      // ======================================================================
      this.hsOsc1 = this.ctx.createOscillator();
      this.hsOsc2 = this.ctx.createOscillator();
      this.hsOsc3 = this.ctx.createOscillator();
      this.hsOsc1.type = 'sine';
      this.hsOsc2.type = 'sine';
      this.hsOsc3.type = 'triangle';
      this.hsOsc1.frequency.value = 130;
      this.hsOsc2.frequency.value = 195;
      this.hsOsc3.frequency.value = 260;

      this.hsHarm2Gain = this.ctx.createGain();
      this.hsHarm2Gain.gain.value = 0.45;
      this.hsHarm3Gain = this.ctx.createGain();
      this.hsHarm3Gain.gain.value = 0.16;

      this.hsFilter = this.ctx.createBiquadFilter();
      this.hsFilter.type = 'lowpass';
      this.hsFilter.frequency.value = 1400;

      this.hsGain = this.ctx.createGain();
      this.hsGain.gain.value = 0;

      this.hsOsc1.connect(this.hsFilter);
      this.hsOsc2.connect(this.hsHarm2Gain);
      this.hsHarm2Gain.connect(this.hsFilter);
      this.hsOsc3.connect(this.hsHarm3Gain);
      this.hsHarm3Gain.connect(this.hsFilter);
      this.hsFilter.connect(this.hsGain);
      this.hsGain.connect(this.cabBus);
      this.hsOsc1.start();
      this.hsOsc2.start();
      this.hsOsc3.start();

      // Backwards-compatible reference
      this.engGain = this.dieselOutGain;

      // ======================================================================
      // LAYER 2: AMBIENT RAIN / WIND + HIGH-SPEED AERO SWOOSH + TRACK ROLLING
      // ======================================================================
      this.ambSrc = this.ctx.createBufferSource();
      this.ambSrc.buffer = this.noiseBuf;
      this.ambSrc.loop = true;
      this.ambFilter = this.ctx.createBiquadFilter();
      this.ambFilter.type = 'bandpass';
      this.ambFilter.frequency.value = 900;
      this.ambFilter.Q.value = 0.7;
      this.ambGain = this.ctx.createGain();
      this.ambGain.gain.value = 0;
      this.ambSrc.connect(this.ambFilter);
      this.ambFilter.connect(this.ambGain);
      this.ambGain.connect(this.cabBus);
      this.ambSrc.start();

      // Progressive aerodynamic wind swoosh (especially >140 km/h)
      this.aeroSrc = this.ctx.createBufferSource();
      this.aeroSrc.buffer = this.pinkNoiseBuf;
      this.aeroSrc.loop = true;
      this.aeroFilter = this.ctx.createBiquadFilter();
      this.aeroFilter.type = 'bandpass';
      this.aeroFilter.frequency.value = 380;
      this.aeroFilter.Q.value = 0.85;
      this.aeroGain = this.ctx.createGain();
      this.aeroGain.gain.value = 0;
      this.aeroSrc.connect(this.aeroFilter);
      this.aeroFilter.connect(this.aeroGain);
      this.aeroGain.connect(this.cabBus);
      this.aeroSrc.start();

      // Rolling bogie rumble & hollow metallic bridge resonance bed
      this.rollSrc = this.ctx.createBufferSource();
      this.rollSrc.buffer = this.pinkNoiseBuf;
      this.rollSrc.loop = true;
      this.rollFilter = this.ctx.createBiquadFilter();
      this.rollFilter.type = 'bandpass';
      this.rollFilter.frequency.value = 170;
      this.rollFilter.Q.value = 1.1;
      this.rollGain = this.ctx.createGain();
      this.rollGain.gain.value = 0;
      this.rollSrc.connect(this.rollFilter);
      this.rollFilter.connect(this.rollGain);
      this.rollGain.connect(this.cabBus);
      this.rollSrc.start();

      // ======================================================================
      // LAYER 3: MECHANICAL REALISM (Flange Squeal, Wheel-Slip, Compressor, Sander)
      // ======================================================================

      // Curve flange squeal (dual high-Q resonant bandpass + stick-slip LFO)
      this.flangeSrc = this.ctx.createBufferSource();
      this.flangeSrc.buffer = this.noiseBuf;
      this.flangeSrc.loop = true;
      this.flangeBp1 = this.ctx.createBiquadFilter();
      this.flangeBp1.type = 'bandpass';
      this.flangeBp1.frequency.value = 2680;
      this.flangeBp1.Q.value = 20;
      this.flangeBp2 = this.ctx.createBiquadFilter();
      this.flangeBp2.type = 'bandpass';
      this.flangeBp2.frequency.value = 4120;
      this.flangeBp2.Q.value = 24;
      this.flangeLfo = this.ctx.createOscillator();
      this.flangeLfo.type = 'sine';
      this.flangeLfo.frequency.value = 4.2;
      this.flangeLfoDepth = this.ctx.createGain();
      this.flangeLfoDepth.gain.value = 95;
      this.flangeLfo.connect(this.flangeLfoDepth);
      this.flangeLfoDepth.connect(this.flangeBp1.frequency);

      this.flangeGain = this.ctx.createGain();
      this.flangeGain.gain.value = 0;
      this.flangeSrc.connect(this.flangeBp1);
      this.flangeSrc.connect(this.flangeBp2);
      this.flangeBp1.connect(this.flangeGain);
      this.flangeBp2.connect(this.flangeGain);
      this.flangeGain.connect(this.cabBus);
      this.flangeSrc.start();
      this.flangeLfo.start();

      // Wheel-slip rapid chatter / screech
      this.slipSrc = this.ctx.createBufferSource();
      this.slipSrc.buffer = this.noiseBuf;
      this.slipSrc.loop = true;
      this.slipOsc = this.ctx.createOscillator();
      this.slipOsc.type = 'sawtooth';
      this.slipOsc.frequency.value = 1380;
      this.slipOscGain = this.ctx.createGain();
      this.slipOscGain.gain.value = 0.2;
      this.slipFilter = this.ctx.createBiquadFilter();
      this.slipFilter.type = 'bandpass';
      this.slipFilter.frequency.value = 1900;
      this.slipFilter.Q.value = 4.8;
      this.slipModGain = this.ctx.createGain();
      this.slipModGain.gain.value = 0.55;
      this.slipLfo = this.ctx.createOscillator();
      this.slipLfo.type = 'square';
      this.slipLfo.frequency.value = 21;
      this.slipLfoDepth = this.ctx.createGain();
      this.slipLfoDepth.gain.value = 0.45;
      this.slipLfo.connect(this.slipLfoDepth);
      this.slipLfoDepth.connect(this.slipModGain.gain);

      this.slipGain = this.ctx.createGain();
      this.slipGain.gain.value = 0;
      this.slipSrc.connect(this.slipFilter);
      this.slipOsc.connect(this.slipOscGain);
      this.slipOscGain.connect(this.slipFilter);
      this.slipFilter.connect(this.slipModGain);
      this.slipModGain.connect(this.slipGain);
      this.slipGain.connect(this.cabBus);
      this.slipSrc.start();
      this.slipOsc.start();
      this.slipLfo.start();

      // Air compressor low rhythmic thump
      this.compOsc = this.ctx.createOscillator();
      this.compOsc.type = 'triangle';
      this.compOsc.frequency.value = 56;
      this.compNoiseSrc = this.ctx.createBufferSource();
      this.compNoiseSrc.buffer = this.pinkNoiseBuf;
      this.compNoiseSrc.loop = true;
      this.compNoiseGain = this.ctx.createGain();
      this.compNoiseGain.gain.value = 0.35;
      this.compFilter = this.ctx.createBiquadFilter();
      this.compFilter.type = 'lowpass';
      this.compFilter.frequency.value = 165;
      this.compPulseGain = this.ctx.createGain();
      this.compPulseGain.gain.value = 0.55;
      this.compLfo = this.ctx.createOscillator();
      this.compLfo.type = 'sine';
      this.compLfo.frequency.value = 4.6;
      this.compLfoDepth = this.ctx.createGain();
      this.compLfoDepth.gain.value = 0.45;
      this.compLfo.connect(this.compLfoDepth);
      this.compLfoDepth.connect(this.compPulseGain.gain);
      this.compGain = this.ctx.createGain();
      this.compGain.gain.value = 0;

      this.compOsc.connect(this.compFilter);
      this.compNoiseSrc.connect(this.compNoiseGain);
      this.compNoiseGain.connect(this.compFilter);
      this.compFilter.connect(this.compPulseGain);
      this.compPulseGain.connect(this.compGain);
      this.compGain.connect(this.cabBus);
      this.compOsc.start();
      this.compNoiseSrc.start();
      this.compLfo.start();

      // Sander subtle grit hiss
      this.sandSrc = this.ctx.createBufferSource();
      this.sandSrc.buffer = this.noiseBuf;
      this.sandSrc.loop = true;
      this.sandFilter = this.ctx.createBiquadFilter();
      this.sandFilter.type = 'bandpass';
      this.sandFilter.frequency.value = 4400;
      this.sandFilter.Q.value = 1.3;
      this.sandGain = this.ctx.createGain();
      this.sandGain.gain.value = 0;
      this.sandSrc.connect(this.sandFilter);
      this.sandFilter.connect(this.sandGain);
      this.sandGain.connect(this.cabBus);
      this.sandSrc.start();

      this.initialized = true;
    } catch (_) {}
  }

  _silenceContinuous(now, tau = 0.08) {
    const gains = [
      this.dieselOutGain,
      this.turboGain,
      this.vvvfGain,
      this.hsGain,
      this.ambGain,
      this.aeroGain,
      this.rollGain,
      this.flangeGain,
      this.slipGain,
      this.compGain,
      this.sandGain
    ];
    for (let i = 0; i < gains.length; i++) {
      if (gains[i]) gains[i].gain.setTargetAtTime(0, now, tau);
    }
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (!this.enabled) {
      this.stopHorn();
      this.stopPA();
    }
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.enabled ? 0.58 : 0, this.ctx.currentTime, 0.05);
    }
  }

  setVoiceEnabled(flag) {
    this.voiceEnabled = Boolean(flag);
    if (!this.voiceEnabled) {
      this.stopPA();
    }
  }

  stopPA() {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
        if (typeof window.speechSynthesis.cancel === 'function') {
          window.speechSynthesis.cancel();
        }
      }
    } catch (_) {}
  }

  announcePA(text, options = {}) {
    if (!this.enabled || !this.voiceEnabled) return false;
    if (!text || typeof text !== 'string' || !text.trim()) return false;
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.speechSynthesis) {
        return false;
      }
      if (typeof SpeechSynthesisUtterance === 'undefined') return false;

      if (options && options.chime) {
        this.playChime(typeof options.chime === 'string' ? options.chime : 'station');
      }

      if (!this._idVoice) this._initSpeechVoices();

      // Cancel overlapping announcement cleanly
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}

      const utter = new SpeechSynthesisUtterance(text.trim());
      utter.lang = (options && options.lang) || 'id-ID';
      utter.rate = Number.isFinite(options && options.rate) ? options.rate : 0.97;
      utter.pitch = Number.isFinite(options && options.pitch) ? options.pitch : 1.0;
      utter.volume = Number.isFinite(options && options.volume) ? options.volume : 0.88;
      if (this._idVoice) {
        utter.voice = this._idVoice;
      }

      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  update(sim) {
    const isActive = Boolean(sim && !sim.paused && sim.running);

    // Cancel PA cleanly when pausing or returning to menu
    if (this._wasActive && !isActive) {
      this.stopPA();
    }
    this._wasActive = isActive;

    if (!sim || !sim.running) {
      this._prevInTunnel = null;
      this.turboSpool = 0;
    }

    if (!this.initialized || !this.ctx || !this.enabled || !isActive) {
      if (this.initialized && this.ctx) {
        this._silenceContinuous(this.ctx.currentTime, 0.08);
      }
      return;
    }

    const now = this.ctx.currentTime;
    const perfNow = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const dt = this._lastUpdateMs > 0
      ? Math.max(0.005, Math.min(0.1, (perfNow - this._lastUpdateMs) / 1000))
      : 0.016;
    this._lastUpdateMs = perfNow;

    const spd = Math.abs(Number(sim.speedKmh) || 0);
    const thr = Math.max(0, Number(sim.throttle) || 0);
    const thrNorm = Math.min(1, thr / 8);
    const brk = Math.max(0, Number(sim.brakeCmd) || 0);
    const mType = (sim.train && sim.train.motorType) || 'diesel';
    const inCab = sim.camera === 'cab';
    const inTunnel = Boolean(sim.inTunnel);
    const onBridge = Boolean(sim.onBridge);
    const curv = Math.abs(Number(sim.currentCurv) || 0);
    const wheelSlip = Boolean(sim.wheelSlip);
    const compressorOn = Boolean(sim.compressorOn);
    const sanderOn = Boolean(sim.sanderOn);
    const distM = Number(sim.distM) || 0;

    // Cab vs exterior acoustics
    this.cabFilter.frequency.setTargetAtTime(inCab ? 3600 : 11000, now, 0.12);
    this.cabBus.gain.setTargetAtTime(inCab ? 0.82 : 1.08, now, 0.12);

    // ========================================================================
    // 1. ENGINE & TRACTION LAYERS
    // ========================================================================
    if (mType === 'diesel') {
      // Diesel firing chug + deep sub-rumble
      const baseF = 31 + thrNorm * 48 + spd * 0.14;
      const fireHz = 7.0 + thrNorm * 16.5 + Math.min(3.5, spd * 0.028);
      const chugDepth = 0.36 - thrNorm * 0.14; // Deeper chug at idle/low notch, tighter roar at full power

      this.dieselOsc1.frequency.setTargetAtTime(baseF, now, 0.08);
      this.dieselOsc2.frequency.setTargetAtTime(baseF * 0.5, now, 0.08);
      this.dieselOsc3.frequency.setTargetAtTime(baseF * 1.5, now, 0.08);
      this.dieselLfo.frequency.setTargetAtTime(fireHz, now, 0.09);
      this.dieselLfoDepth.gain.setTargetAtTime(chugDepth, now, 0.1);
      this.dieselFilter.frequency.setTargetAtTime(145 + thrNorm * 460 + spd * 1.8, now, 0.1);
      this.dieselOutGain.gain.setTargetAtTime(0.065 + thrNorm * 0.095, now, 0.1);

      // Turbocharger spool with realistic asymmetric lag
      const targetSpool = Math.min(1, thrNorm * 0.92 + (thr > 0 ? Math.min(0.12, spd / 180) : 0));
      const spoolRate = targetSpool > this.turboSpool ? 0.72 : 0.46;
      this.turboSpool += (targetSpool - this.turboSpool) * Math.min(1, dt * spoolRate);

      const turboFreq = 760 + this.turboSpool * 2380;
      const turboVol = this.turboSpool > 0.04 ? Math.pow(this.turboSpool, 1.35) * 0.042 : 0;
      this.turboOsc1.frequency.setTargetAtTime(turboFreq, now, 0.06);
      this.turboOsc2.frequency.setTargetAtTime(turboFreq * 1.5, now, 0.06);
      this.turboFilter.frequency.setTargetAtTime(turboFreq * 1.05, now, 0.07);
      this.turboGain.gain.setTargetAtTime(turboVol, now, 0.08);

      // Mute unused traction layers
      this.vvvfGain.gain.setTargetAtTime(0, now, 0.08);
      this.hsGain.gain.setTargetAtTime(0, now, 0.08);
    } else if (mType === 'vvvf') {
      // Multi-step asynchronous-to-synchronous VVVF inverter sweep (accel + regen braking)
      const regenActive = Boolean(
        sim.dynBrakeActive ||
        sim.regenActive ||
        (thr === 0 && brk > 5 && spd > 4 && !sim.eBrake)
      );
      const activeDrive = thr > 0 || regenActive;
      const regenShift = regenActive && thr === 0 ? 0.93 : 1.0;

      let carrierF = 240;
      let h2Ratio = 1.5;
      let h3Ratio = 2.5;
      let filterQ = 1.4;

      if (spd < 16) {
        // Asynchronous low-speed singing ramp
        carrierF = 245 + spd * 14.5;
        h2Ratio = 1.5;
        h3Ratio = 2.02;
        filterQ = 1.8;
      } else if (spd < 30) {
        // 15-pulse step
        carrierF = 335 + (spd - 16) * 21;
        h2Ratio = 1.5;
        h3Ratio = 2.5;
        filterQ = 1.5;
      } else if (spd < 46) {
        // 9-pulse step
        carrierF = 305 + (spd - 30) * 19;
        h2Ratio = 1.333;
        h3Ratio = 2.0;
        filterQ = 1.35;
      } else if (spd < 66) {
        // 5-pulse step
        carrierF = 280 + (spd - 46) * 15;
        h2Ratio = 1.5;
        h3Ratio = 2.0;
        filterQ = 1.2;
      } else if (spd < 86) {
        // 3-pulse step
        carrierF = 265 + (spd - 66) * 11;
        h2Ratio = 1.5;
        h3Ratio = 2.0;
        filterQ = 1.05;
      } else {
        // 1-pulse synchronous high-speed hum
        carrierF = 290 + (spd - 86) * 4.8;
        h2Ratio = 1.5;
        h3Ratio = 2.0;
        filterQ = 0.9;
      }

      const f1 = carrierF * regenShift;
      this.vvvfOsc1.frequency.setTargetAtTime(f1, now, 0.045);
      this.vvvfOsc2.frequency.setTargetAtTime(f1 * h2Ratio, now, 0.045);
      this.vvvfOsc3.frequency.setTargetAtTime(f1 * h3Ratio, now, 0.045);
      this.vvvfFilter.frequency.setTargetAtTime(Math.min(3400, f1 * 2.1 + 260), now, 0.07);
      this.vvvfFilter.Q.setTargetAtTime(filterQ, now, 0.08);

      let vvvfVol = 0.005;
      if (thr > 0) {
        vvvfVol = Math.min(0.115, 0.032 + thrNorm * 0.068 + spd * 0.00025);
      } else if (regenActive) {
        const brkFactor = Math.min(1, brk / 80);
        vvvfVol = Math.min(0.095, 0.026 + brkFactor * 0.055);
      } else if (spd > 3) {
        // Subtle coasting gearbox/traction hum
        vvvfVol = Math.min(0.025, 0.006 + spd * 0.0002);
      }
      this.vvvfGain.gain.setTargetAtTime(vvvfVol, now, 0.07);

      // Mute unused traction layers
      this.turboSpool = 0;
      this.dieselOutGain.gain.setTargetAtTime(0, now, 0.08);
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
      this.hsGain.gain.setTargetAtTime(0, now, 0.08);
      void activeDrive;
    } else {
      // High-speed refined electric motor hum (Whoosh CR400AF etc.)
      const regenActive = Boolean(
        sim.dynBrakeActive ||
        sim.regenActive ||
        (thr === 0 && brk > 5 && spd > 6 && !sim.eBrake)
      );
      const regenShift = regenActive && thr === 0 ? 0.95 : 1.0;
      const hsF = (118 + spd * 2.15 + thrNorm * 46) * regenShift;

      this.hsOsc1.frequency.setTargetAtTime(hsF, now, 0.08);
      this.hsOsc2.frequency.setTargetAtTime(hsF * 1.5, now, 0.08);
      this.hsOsc3.frequency.setTargetAtTime(hsF * 2.0, now, 0.08);
      this.hsFilter.frequency.setTargetAtTime(Math.min(2800, 950 + spd * 4.5), now, 0.1);

      let hsVol = 0.004;
      if (spd > 1.5 || thr > 0) {
        hsVol = Math.min(
          0.095,
          0.016 + thrNorm * 0.042 + (regenActive ? Math.min(0.035, brk * 0.0004) : 0) + spd * 0.00018
        );
      }
      this.hsGain.gain.setTargetAtTime(hsVol, now, 0.08);

      // Mute unused traction layers
      this.turboSpool = 0;
      this.dieselOutGain.gain.setTargetAtTime(0, now, 0.08);
      this.turboGain.gain.setTargetAtTime(0, now, 0.08);
      this.vvvfGain.gain.setTargetAtTime(0, now, 0.08);
    }

    // ========================================================================
    // 2. AMBIENT RAIN, AERODYNAMIC WIND SWOOSH (>140 km/h) & ROLLING BED
    // ========================================================================
    const rainVol = sim.weather === 'rain' ? (inCab ? 0.075 : 0.145) : 0;
    const baseWindVol = Math.max(0, (spd - 45) / 280) * 0.1;
    const tunnelBoost = inTunnel ? 1.6 : 1.0;

    this.ambFilter.frequency.setTargetAtTime(
      inTunnel ? 380 : (sim.weather === 'rain' ? 1280 : 680),
      now,
      0.1
    );
    this.ambGain.gain.setTargetAtTime(
      Math.min(0.28, (rainVol + baseWindVol) * tunnelBoost),
      now,
      0.1
    );

    // Progressive aerodynamic wind swoosh above 140 km/h (especially high-speed trains)
    const aeroSubtle = Math.max(0, (spd - 75) / 300) * 0.045;
    const aeroHigh = spd > 140
      ? Math.pow(Math.min(1.25, (spd - 140) / 210), 1.35) * (mType === 'highspeed' ? 0.24 : 0.18)
      : 0;
    const aeroVol = Math.min(0.36, (aeroSubtle + aeroHigh) * (inTunnel ? 1.55 : 1.0));
    const aeroFreq = inTunnel
      ? 240 + Math.min(480, spd * 1.4)
      : 310 + Math.max(0, spd - 140) * 4.8 + Math.min(260, spd * 1.2);
    this.aeroFilter.frequency.setTargetAtTime(aeroFreq, now, 0.09);
    this.aeroFilter.Q.setTargetAtTime(inTunnel ? 1.45 : 0.75, now, 0.1);
    this.aeroGain.gain.setTargetAtTime(aeroVol, now, 0.09);

    // Continuous rail rolling + hollow metallic bridge resonance bed
    const rollBase = spd > 4 ? Math.min(0.11, 0.012 + (spd / 160) * 0.075) : 0;
    const rollVol = onBridge ? rollBase * 1.75 : rollBase;
    this.rollFilter.frequency.setTargetAtTime(onBridge ? 225 : (140 + Math.min(180, spd * 0.9)), now, 0.08);
    this.rollFilter.Q.setTargetAtTime(onBridge ? 4.4 : 1.0, now, 0.08);
    this.rollGain.gain.setTargetAtTime(rollVol, now, 0.09);

    // ========================================================================
    // 3. MECHANICAL & TRACK CONTACT REALISM
    // ========================================================================

    // Curve flange squeal when |currentCurv| > 0.35 && |speedKmh| > 35
    if (curv > 0.35 && spd > 35) {
      const curvExcess = Math.min(1, (curv - 0.35) / 0.85);
      const spdFactor = Math.min(1, (spd - 35) / 75);
      const flangeVol = Math.min(0.065, 0.012 + curvExcess * spdFactor * 0.052);
      const pitchShift = 2520 + spd * 4.5 + curvExcess * 320;
      this.flangeBp1.frequency.setTargetAtTime(pitchShift, now, 0.12);
      this.flangeBp2.frequency.setTargetAtTime(pitchShift * 1.54, now, 0.12);
      this.flangeLfo.frequency.setTargetAtTime(3.6 + spd * 0.03, now, 0.15);
      this.flangeGain.gain.setTargetAtTime(flangeVol, now, 0.14);
    } else {
      this.flangeGain.gain.setTargetAtTime(0, now, 0.12);
    }

    // Wheel-slip rapid chatter & metallic screech
    if (wheelSlip) {
      const slipVol = Math.min(0.14, 0.065 + thrNorm * 0.055);
      this.slipLfo.frequency.setTargetAtTime(18 + thrNorm * 9, now, 0.05);
      this.slipOsc.frequency.setTargetAtTime(1240 + spd * 6 + thrNorm * 280, now, 0.05);
      this.slipFilter.frequency.setTargetAtTime(1750 + thrNorm * 650, now, 0.06);
      this.slipGain.gain.setTargetAtTime(slipVol, now, 0.04);
    } else {
      this.slipGain.gain.setTargetAtTime(0, now, 0.06);
    }

    // Air compressor low rhythmic thump
    this.compGain.gain.setTargetAtTime(compressorOn ? 0.075 : 0, now, 0.1);

    // Sander subtle grit hiss
    this.sandGain.gain.setTargetAtTime(sanderOn ? 0.045 : 0, now, 0.07);

    // ========================================================================
    // 4. DISTANCE & EVENT TRIGGERS (Rail Clacks, Tunnel Boom, Crossing Bell)
    // ========================================================================

    // Guard against trip restart without resetting lastClackDist
    if (distM < this.lastClackDist - 40) {
      this.lastClackDist = distM;
    }
    if (spd > 6 && Math.abs(distM - this.lastClackDist) >= 22) {
      this.lastClackDist = distM;
      this.playRailClack(spd, onBridge);
    }

    // Automatic tunnel entry/exit pressure boom detection (debounced with manual calls)
    if (this._prevInTunnel === null) {
      this._prevInTunnel = inTunnel;
    } else if (inTunnel !== this._prevInTunnel) {
      this._prevInTunnel = inTunnel;
      if (spd > 20) {
        this.playTunnelBoom(spd);
      }
    }

    // Railroad crossing bell with Doppler pitch shift
    if (sim.nearestCrossingDist !== null && sim.nearestCrossingDist !== undefined && Math.abs(sim.nearestCrossingDist) < 220) {
      if (perfNow - this.lastBellTime > 420) {
        this.lastBellTime = perfNow;
        const prox = Math.max(0, 1 - Math.abs(sim.nearestCrossingDist) / 220);
        this.playCrossingBell(prox, sim.nearestCrossingDist > 0 ? 1.04 : 0.94);
      }
    }
  }

  playRailClack(speedKmh, onBridge) {
    if (!this.initialized || !this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const spd = Math.max(8, Math.abs(Number(speedKmh) || 40));
    const vol = Math.min(0.16, 0.032 + spd * 0.00072) * (onBridge ? 1.45 : 1.0);
    // Double-axle bogie spacing + subtle second-bogie echo
    const axleGap = Math.max(0.048, Math.min(0.17, 5.0 / spd));
    const pulses = [
      { offset: 0, gainScale: 1.0 },
      { offset: axleGap, gainScale: 0.85 }
    ];

    pulses.forEach(({ offset, gainScale }) => {
      const t0 = now + offset;
      const pv = Math.max(0.002, vol * gainScale);

      // Low mechanical wheel-on-joint thump
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(onBridge ? 142 : 98, t0);
      osc.frequency.exponentialRampToValueAtTime(onBridge ? 52 : 40, t0 + 0.048);
      g.gain.setValueAtTime(pv, t0);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.055);
      osc.connect(g);
      g.connect(this.cabBus);
      osc.start(t0);
      osc.stop(t0 + 0.06);

      // Crisp steel rail-gap transient tick
      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuf;
      const nFilt = this.ctx.createBiquadFilter();
      nFilt.type = 'bandpass';
      nFilt.frequency.value = onBridge ? 1650 : 2100;
      nFilt.Q.value = onBridge ? 3.2 : 1.8;
      const nG = this.ctx.createGain();
      nG.gain.setValueAtTime(pv * 0.55, t0);
      nG.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.026);
      nSrc.connect(nFilt);
      nFilt.connect(nG);
      nG.connect(this.cabBus);
      nSrc.start(t0, Math.random() * 0.5, 0.032);

      // Distinct hollow metallic bridge resonance when crossing steel bridges/viaducts
      if (onBridge) {
        const modes = [158, 286, 432];
        modes.forEach((mFreq, idx) => {
          const rOsc = this.ctx.createOscillator();
          const rG = this.ctx.createGain();
          rOsc.type = idx === 0 ? 'triangle' : 'sine';
          rOsc.frequency.setValueAtTime(mFreq, t0);
          rOsc.frequency.exponentialRampToValueAtTime(mFreq * 0.96, t0 + 0.26);
          const mVol = pv * (idx === 0 ? 0.52 : idx === 1 ? 0.34 : 0.18);
          rG.gain.setValueAtTime(Math.max(0.001, mVol), t0);
          rG.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.28);
          rOsc.connect(rG);
          rG.connect(this.cabBus);
          rOsc.start(t0);
          rOsc.stop(t0 + 0.3);
        });
      }
    });
  }

  playTunnelBoom(speedKmh = 80) {
    this.init();
    if (!this.initialized || !this.ctx || !this.enabled) return;

    const perfNow = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (perfNow - this._lastTunnelBoomMs < 350) return;
    this._lastTunnelBoomMs = perfNow;

    const now = this.ctx.currentTime;
    const spd = Math.abs(Number(speedKmh) || 80);
    const intensity = Math.min(1.25, Math.max(0.28, spd / 150));

    // Sub-bass pressure wave thump
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(68 + intensity * 18, now);
    subOsc.frequency.exponentialRampToValueAtTime(22, now + 0.34);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.26 * intensity, now + 0.025);
    subGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.38);
    subOsc.connect(subGain);
    subGain.connect(this.master);
    subOsc.start(now);
    subOsc.stop(now + 0.4);

    // Compressed air-column whoosh burst
    const airSrc = this.ctx.createBufferSource();
    airSrc.buffer = this.pinkNoiseBuf;
    const airFilt = this.ctx.createBiquadFilter();
    airFilt.type = 'lowpass';
    airFilt.frequency.setValueAtTime(340 + intensity * 240, now);
    airFilt.frequency.exponentialRampToValueAtTime(85, now + 0.44);
    airFilt.Q.value = 1.8;
    const airGain = this.ctx.createGain();
    airGain.gain.setValueAtTime(0.001, now);
    airGain.gain.linearRampToValueAtTime(0.28 * intensity, now + 0.035);
    airGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.48);
    airSrc.connect(airFilt);
    airFilt.connect(airGain);
    airGain.connect(this.master);
    airSrc.start(now, Math.random() * 0.5, 0.52);
  }

  playSwitchClick(kind = 'toggle') {
    this.init();
    if (!this.initialized || !this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    const baseFreq = kind === 'notch' ? 520 : kind === 'lever' ? 340 : kind === 'button' ? 680 : 450;
    const snapFreq = kind === 'notch' ? 2900 : kind === 'lever' ? 1950 : 2550;

    // Tactile plastic/metal detent body click
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.018);
    g.gain.setValueAtTime(0.075, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.022);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.025);

    // Crisp micro-switch snap transient
    const nSrc = this.ctx.createBufferSource();
    nSrc.buffer = this.noiseBuf;
    const nFilt = this.ctx.createBiquadFilter();
    nFilt.type = 'bandpass';
    nFilt.frequency.value = snapFreq;
    nFilt.Q.value = 2.6;
    const nG = this.ctx.createGain();
    nG.gain.setValueAtTime(0.065, now);
    nG.gain.exponentialRampToValueAtTime(0.0008, now + 0.014);
    nSrc.connect(nFilt);
    nFilt.connect(nG);
    nG.connect(this.master);
    nSrc.start(now, Math.random() * 0.5, 0.018);
  }

  playCrossingBell(prox, doppler) {
    if (!this.initialized || !this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const p = Math.max(0.05, Math.min(1, Number(prox) || 0.5));
    const d = Math.max(0.7, Math.min(1.3, Number(doppler) || 1.0));

    // Metallic Indonesian crossing bell fundamental + slightly inharmonic overtone
    const partials = [
      { mult: 1.0, vol: 0.065 * p, dur: 0.27 },
      { mult: 2.03, vol: 0.024 * p, dur: 0.16 }
    ];
    partials.forEach(({ mult, vol, dur }) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1180 * d * mult, now);
      g.gain.setValueAtTime(Math.max(0.001, vol), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(g);
      g.connect(this.cabBus);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    });
  }

  startHorn(freqs) {
    this.init();
    if (!this.initialized || !this.ctx || !this.enabled || this.hornActive) return;
    this.hornActive = true;
    const now = this.ctx.currentTime;
    const chord = Array.isArray(freqs) && freqs.length > 0 ? freqs : [277.2, 349.2, 415.3];

    const g = this.ctx.createGain();
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1650;
    lp.Q.value = 1.4;

    // Realistic brass/air-horn formant emphasis
    const formant = this.ctx.createBiquadFilter();
    formant.type = 'peaking';
    formant.frequency.value = 820;
    formant.Q.value = 1.8;
    formant.gain.value = 4.5;

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.19, now + 0.075);

    lp.connect(formant);
    formant.connect(g);
    g.connect(this.master);

    const oscs = [];
    chord.forEach((f) => {
      const base = Math.max(80, Number(f) || 300);
      const o1 = this.ctx.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.setValueAtTime(base * 0.992, now);
      o1.frequency.linearRampToValueAtTime(base, now + 0.06);
      o1.connect(lp);
      o1.start(now);
      oscs.push(o1);

      // Subtle detuned twin for rich air-horn beating
      const o2 = this.ctx.createOscillator();
      o2.type = 'triangle';
      o2.frequency.value = base * 1.003;
      o2.connect(lp);
      o2.start(now);
      oscs.push(o2);
    });

    this.hornNodes = { oscs, gain: g };
  }

  stopHorn() {
    if (!this.hornActive || !this.hornNodes || !this.ctx) return;
    this.hornActive = false;
    const now = this.ctx.currentTime;
    const { oscs, gain } = this.hornNodes;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(0.001, gain.gain.value), now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.19);
    oscs.forEach((o) => {
      try {
        o.stop(now + 0.21);
      } catch (_) {}
    });
    this.hornNodes = null;
  }

  playBrakeHiss(intensity = 0.5) {
    if (!this.initialized || !this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const lvl = Math.max(0.1, Math.min(1.2, Number(intensity) || 0.5));
    const dur = 0.26 + lvl * 0.22;

    // Sharp high-pressure pneumatic valve hiss
    const src1 = this.ctx.createBufferSource();
    src1.buffer = this.noiseBuf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1950;
    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.085 * lvl, now);
    g1.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    src1.connect(hp);
    hp.connect(g1);
    g1.connect(this.master);
    src1.start(now, Math.random() * 0.4, dur + 0.04);

    // Mid-band air reservoir exhaust rush
    const src2 = this.ctx.createBufferSource();
    src2.buffer = this.pinkNoiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1050, now);
    bp.frequency.exponentialRampToValueAtTime(520, now + dur);
    bp.Q.value = 1.2;
    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.065 * lvl, now);
    g2.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    src2.connect(bp);
    bp.connect(g2);
    g2.connect(this.master);
    src2.start(now, Math.random() * 0.4, dur + 0.04);
  }

  playChime(type = 'door') {
    this.init();
    if (!this.initialized || !this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;

    if (type === 'sifa') {
      // Crisp cab vigilance alert double-beep
      [0, 0.13].forEach((offset) => {
        const t0 = now + offset;
        const o = this.ctx.createOscillator();
        const filt = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(1460, t0);
        filt.type = 'lowpass';
        filt.frequency.value = 2800;
        g.gain.setValueAtTime(0.075, t0);
        g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.095);
        o.connect(filt);
        filt.connect(g);
        g.connect(this.master);
        o.start(t0);
        o.stop(t0 + 0.105);
      });
      return;
    }

    // Helper for warm electric chime / KAI station bell note with crystalline overtone
    const playBellNote = (freq, startOffset, duration, volume = 0.11) => {
      const t0 = now + startOffset;
      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      const g1 = this.ctx.createGain();
      const g2 = this.ctx.createGain();

      o1.type = 'sine';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(freq, t0);
      o2.frequency.setValueAtTime(freq * 2.0, t0);

      g1.gain.setValueAtTime(0.001, t0);
      g1.gain.linearRampToValueAtTime(volume, t0 + 0.012);
      g1.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);

      g2.gain.setValueAtTime(0.001, t0);
      g2.gain.linearRampToValueAtTime(volume * 0.28, t0 + 0.008);
      g2.gain.exponentialRampToValueAtTime(0.0008, t0 + duration * 0.55);

      o1.connect(g1);
      o2.connect(g2);
      g1.connect(this.master);
      g2.connect(this.master);

      o1.start(t0);
      o2.start(t0);
      o1.stop(t0 + duration + 0.03);
      o2.stop(t0 + duration + 0.03);
    };

    if (type === 'depart') {
      // Iconic KAI / Nusantara station departure bell melody (bright ascending cadence)
      const melody = [
        { f: 523.25, t: 0.00, d: 0.34, v: 0.105 }, // C5
        { f: 659.25, t: 0.18, d: 0.34, v: 0.110 }, // E5
        { f: 783.99, t: 0.36, d: 0.36, v: 0.115 }, // G5
        { f: 659.25, t: 0.56, d: 0.28, v: 0.095 }, // E5
        { f: 1046.50, t: 0.74, d: 0.68, v: 0.125 } // C6 resolving bell
      ];
      melody.forEach((n) => playBellNote(n.f, n.t, n.d, n.v));
    } else if (type === 'station') {
      // Warm Indonesian station PA arrival Westminster-style 4-tone chime
      const melody = [
        { f: 659.25, t: 0.00, d: 0.44, v: 0.11 }, // E5
        { f: 523.25, t: 0.26, d: 0.44, v: 0.105 }, // C5
        { f: 587.33, t: 0.52, d: 0.44, v: 0.105 }, // D5
        { f: 392.00, t: 0.78, d: 0.72, v: 0.115 }  // G4
      ];
      melody.forEach((n) => playBellNote(n.f, n.t, n.d, n.v));
    } else if (type === 'door') {
      // Crisp pneumatic train door chime
      playBellNote(659.25, 0.00, 0.32, 0.105);
      playBellNote(523.25, 0.20, 0.42, 0.105);
    } else {
      // Generic fallback notification chime
      playBellNote(440.0, 0.00, 0.32, 0.095);
      playBellNote(329.63, 0.20, 0.38, 0.095);
    }
  }
}
