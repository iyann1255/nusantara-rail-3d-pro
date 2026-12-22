// ============================================================================
// LIGHTWEIGHT POOLED 3D PARTICLE EMITTERS (WebGL2 Shader-Driven THREE.Points)
// - Diesel exhaust smoke plumes rising & drifting (scaled by throttle & speed)
// - Wheel-slip & heavy/emergency brake orange-yellow sparks under bogies
// - Electric pantograph blue arc flashes in rain (krl205 / whoosh)
// ============================================================================
import * as THREE from 'three';

function createSoftParticleTexture(mode = 'smoke') {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const half = size * 0.5;

  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  if (mode === 'smoke') {
    grad.addColorStop(0.0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(0.35, 'rgba(235,238,242,0.58)');
    grad.addColorStop(0.7, 'rgba(200,206,214,0.22)');
    grad.addColorStop(1.0, 'rgba(180,188,198,0.0)');
  } else if (mode === 'spark') {
    grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.25, 'rgba(255,235,170,0.95)');
    grad.addColorStop(0.6, 'rgba(255,140,40,0.45)');
    grad.addColorStop(1.0, 'rgba(255,80,0,0.0)');
  } else {
    // Electric blue arc flash with bright core & cross flare
    grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.18, 'rgba(190,235,255,0.95)');
    grad.addColorStop(0.5, 'rgba(70,165,255,0.45)');
    grad.addColorStop(1.0, 'rgba(20,90,255,0.0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  if (mode === 'arc') {
    ctx.strokeStyle = 'rgba(220,245,255,0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, half);
    ctx.lineTo(size - 10, half);
    ctx.moveTo(half, 14);
    ctx.lineTo(half, size - 14);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createParticleMaterial(map, additive = false) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: map }
    },
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      attribute vec3 aColor;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vAlpha = aAlpha;
        vColor = aColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = clamp(aSize * (340.0 / dist), 1.0, 210.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        if (vAlpha <= 0.004) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * vAlpha;
        if (alpha <= 0.008) discard;
        gl_FragColor = vec4(vColor * tex.rgb, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
  });
}

class ParticlePool {
  constructor(maxCount, texture, additive = false) {
    this.maxCount = maxCount;
    this.cursor = 0;

    this.positions = new Float32Array(maxCount * 3);
    this.velocities = new Float32Array(maxCount * 3);
    this.colors = new Float32Array(maxCount * 3);
    this.sizes = new Float32Array(maxCount);
    this.endSizes = new Float32Array(maxCount);
    this.startSizes = new Float32Array(maxCount);
    this.alphas = new Float32Array(maxCount);
    this.peakAlphas = new Float32Array(maxCount);
    this.ages = new Float32Array(maxCount);
    this.lifetimes = new Float32Array(maxCount);
    this.gravities = new Float32Array(maxCount);
    this.drags = new Float32Array(maxCount);
    this.floorYs = new Float32Array(maxCount);

    for (let i = 0; i < maxCount; i++) {
      this.positions[i * 3 + 1] = -9999;
      this.lifetimes[i] = 0;
      this.ages[i] = 1;
      this.alphas[i] = 0;
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3));
    this.geometry.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1));
    this.geometry.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1));

    this.texture = texture;
    this.material = createParticleMaterial(texture, additive);
    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.activeCount = 0;
  }

  spawn(opts) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxCount;
    const i3 = i * 3;

    this.positions[i3] = opts.x;
    this.positions[i3 + 1] = opts.y;
    this.positions[i3 + 2] = opts.z;

    this.velocities[i3] = opts.vx || 0;
    this.velocities[i3 + 1] = opts.vy || 0;
    this.velocities[i3 + 2] = opts.vz || 0;

    this.colors[i3] = opts.r;
    this.colors[i3 + 1] = opts.g;
    this.colors[i3 + 2] = opts.b;

    this.startSizes[i] = opts.startSize;
    this.endSizes[i] = opts.endSize;
    this.sizes[i] = opts.startSize;

    this.peakAlphas[i] = opts.alpha;
    this.alphas[i] = 0.01;
    this.ages[i] = 0;
    this.lifetimes[i] = Math.max(0.05, opts.life);
    this.gravities[i] = opts.gravity || 0;
    this.drags[i] = opts.drag || 0;
    this.floorYs[i] = opts.floorY !== undefined ? opts.floorY : -9999;
  }

  update(dt) {
    let anyActive = false;
    const dampBase = Math.max(0, 1 - dt);
    for (let i = 0; i < this.maxCount; i++) {
      const life = this.lifetimes[i];
      if (life <= 0) continue;

      this.ages[i] += dt;
      const age = this.ages[i];
      const i3 = i * 3;

      if (age >= life) {
        this.lifetimes[i] = 0;
        this.alphas[i] = 0;
        this.positions[i3 + 1] = -9999;
        continue;
      }

      anyActive = true;
      const t = age / life;

      // Apply gravity & air drag
      this.velocities[i3 + 1] += this.gravities[i] * dt;
      const drag = this.drags[i];
      if (drag > 0) {
        const f = Math.max(0.1, 1 - drag * dt);
        this.velocities[i3] *= f;
        this.velocities[i3 + 1] *= Math.max(0.35, 1 - drag * 0.45 * dt);
        this.velocities[i3 + 2] *= f;
      }

      this.positions[i3] += this.velocities[i3] * dt;
      this.positions[i3 + 1] += this.velocities[i3 + 1] * dt;
      this.positions[i3 + 2] += this.velocities[i3 + 2] * dt;

      // Optional floor bounce (for rail sparks)
      const flY = this.floorYs[i];
      if (this.positions[i3 + 1] < flY) {
        this.positions[i3 + 1] = flY;
        this.velocities[i3 + 1] = Math.abs(this.velocities[i3 + 1]) * 0.35;
      }

      // Smooth size interpolation
      this.sizes[i] = this.startSizes[i] + (this.endSizes[i] - this.startSizes[i]) * t;

      // Fast fade-in (first 12%), smooth fade-out over remainder
      const fadeIn = Math.min(1, t / 0.12);
      const fadeOut = Math.pow(Math.max(0, 1 - t), 1.35);
      this.alphas[i] = this.peakAlphas[i] * fadeIn * fadeOut;
    }

    this.points.visible = anyActive || this.activeCount > 0;
    this.activeCount = anyActive ? 1 : 0;

    if (this.points.visible) {
      this.geometry.attributes.position.needsUpdate = true;
      this.geometry.attributes.aColor.needsUpdate = true;
      this.geometry.attributes.aSize.needsUpdate = true;
      this.geometry.attributes.aAlpha.needsUpdate = true;
    }
    void dampBase;
  }

  reset() {
    for (let i = 0; i < this.maxCount; i++) {
      this.lifetimes[i] = 0;
      this.ages[i] = 1;
      this.alphas[i] = 0;
      this.positions[i * 3 + 1] = -9999;
    }
    this.activeCount = 0;
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aAlpha.needsUpdate = true;
    this.points.visible = false;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    this.texture.dispose();
  }
}

export class ParticleEffectsSystem {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.smokePool = new ParticlePool(110, createSoftParticleTexture('smoke'), false);
    this.sparkPool = new ParticlePool(160, createSoftParticleTexture('spark'), true);
    this.arcPool = new ParticlePool(40, createSoftParticleTexture('arc'), true);

    this.group.add(this.smokePool.points, this.sparkPool.points, this.arcPool.points);

    // Dynamic blue point light for realistic pantograph arc flashes
    this.arcLight = new THREE.PointLight(0x60a5fa, 0, 26, 1.6);
    this.group.add(this.arcLight);

    this.smokeAccum = 0;
    this.sparkAccum = 0;
    this.arcCooldown = 0.8;
    this.arcFlashTimer = 0;
  }

  reset() {
    this.smokePool.reset();
    this.sparkPool.reset();
    this.arcPool.reset();
    this.arcLight.intensity = 0;
    this.smokeAccum = 0;
    this.sparkAccum = 0;
    this.arcCooldown = 0.8;
    this.arcFlashTimer = 0;
  }

  update(sim, sHead, dt) {
    if (!sim || !sHead || !sim.train) return;
    const clampedDt = Math.min(dt, 0.08);
    const tr = sim.train;
    const speedMs = sim.speedMs || 0;
    const absSpeedKmh = Math.abs(sim.speedKmh || 0);
    const throttle = sim.throttle || 0;
    const isDiesel = tr.motorType === 'diesel';
    const isElectric = !isDiesel;

    // ------------------------------------------------------------------------
    // 1. DIESEL EXHAUST SMOKE PLUMES (scaled by sim.throttle & sim.speedMs)
    // ------------------------------------------------------------------------
    if (isDiesel) {
      const throttleFrac = throttle / 8;
      const rate = 3.2 + throttleFrac * 24 + Math.min(10, Math.abs(speedMs) * 0.22);
      this.smokeAccum += clampedDt * rate;

      // Exhaust stack location along loco roof
      const stackZ = tr.id === 'cc201' ? -1.4 : tr.id === 'cc205' ? -0.6 : -1.8;
      const stackY = tr.id === 'cc201' ? 4.22 : 4.35;
      const sx = sHead.x + sHead.tx * stackZ;
      const sy = sHead.y + stackY;
      const sz = sHead.z + sHead.tz * stackZ;

      while (this.smokeAccum >= 1) {
        this.smokeAccum -= 1;
        // Darker, thicker soot at high throttle; light grey wisp at idle
        const shade = Math.max(0.14, 0.56 - throttleFrac * 0.36) + (Math.random() - 0.5) * 0.08;
        const speedDrift = speedMs * 0.35;
        const spread = 0.45 + throttleFrac * 0.65;
        this.smokePool.spawn({
          x: sx + (Math.random() - 0.5) * 0.28,
          y: sy + (Math.random() - 0.5) * 0.12,
          z: sz + (Math.random() - 0.5) * 0.28,
          vx: sHead.tx * speedDrift + (Math.random() - 0.5) * spread + sHead.rx * 0.35,
          vy: 2.1 + throttleFrac * 3.1 + Math.random() * 0.9,
          vz: sHead.tz * speedDrift + (Math.random() - 0.5) * spread + sHead.rz * 0.35,
          r: shade,
          g: shade * 1.01,
          b: shade * 1.04,
          startSize: 0.45 + throttleFrac * 0.35,
          endSize: 2.3 + throttleFrac * 2.6 + Math.random() * 0.8,
          alpha: 0.24 + throttleFrac * 0.44,
          life: 1.35 + throttleFrac * 0.95 + Math.random() * 0.4,
          gravity: 0.35,
          drag: 0.85
        });
      }
    }

    // ------------------------------------------------------------------------
    // 2. WHEEL-SLIP & HEAVY / EMERGENCY BRAKE ORANGE-YELLOW SPARKS
    // ------------------------------------------------------------------------
    const heavyBrake = (sim.eBrake || (sim.brakeBar || 0) > 3.5) && absSpeedKmh > 12;
    const slipping = Boolean(sim.wheelSlip);

    if (slipping || heavyBrake) {
      const sparkRate = (slipping ? 55 : 0) + (sim.eBrake ? 85 : heavyBrake ? 42 : 0);
      this.sparkAccum += clampedDt * sparkRate;
      const bogieOffsets = slipping ? [-4.4, 4.4] : [-5.8, -3.2, 3.2, 5.8, -14.5, -21.0];
      const backDir = speedMs >= 0 ? -1 : 1;

      while (this.sparkAccum >= 1) {
        this.sparkAccum -= 1;
        const bz = bogieOffsets[Math.floor(Math.random() * bogieOffsets.length)];
        const railSide = Math.random() < 0.5 ? -0.62 : 0.62;
        const wx = sHead.x + sHead.tx * bz + sHead.rx * railSide;
        const wy = sHead.y + 0.24;
        const wz = sHead.z + sHead.tz * bz + sHead.rz * railSide;

        const kickBack = (4.5 + Math.abs(speedMs) * 0.48 + Math.random() * 5.0) * backDir;
        const latKick = railSide * (1.2 + Math.random() * 2.8) + (Math.random() - 0.5) * 2.2;
        const hot = Math.random();

        this.sparkPool.spawn({
          x: wx + (Math.random() - 0.5) * 0.16,
          y: wy,
          z: wz + (Math.random() - 0.5) * 0.16,
          vx: sHead.tx * kickBack + sHead.rx * latKick,
          vy: 1.4 + Math.random() * 3.4,
          vz: sHead.tz * kickBack + sHead.rz * latKick,
          // HDR values > 1.0 trigger UnrealBloomPass cleanly
          r: 2.8 + hot * 0.6,
          g: 1.3 + hot * 1.2,
          b: 0.15 + hot * 0.45,
          startSize: 0.18 + Math.random() * 0.14,
          endSize: 0.04,
          alpha: 0.95,
          life: 0.22 + Math.random() * 0.28,
          gravity: -14.0,
          drag: 1.2,
          floorY: sHead.y + 0.12
        });
      }
    }

    // ------------------------------------------------------------------------
    // 3. ELECTRIC PANTOGRAPH BLUE ARC FLASHES (in rain for krl205 / whoosh)
    // ------------------------------------------------------------------------
    if (this.arcFlashTimer > 0) {
      this.arcFlashTimer = Math.max(0, this.arcFlashTimer - clampedDt);
      this.arcLight.intensity = (this.arcFlashTimer / 0.11) * 8.5;
    } else {
      this.arcLight.intensity = 0;
    }

    if (isElectric && absSpeedKmh > 6) {
      const isRain = sim.weather === 'rain' && !sim.inTunnel;
      const highSpeedDry = absSpeedKmh > 190 && !sim.inTunnel;

      if (isRain || highSpeedDry) {
        this.arcCooldown -= clampedDt;
        if (this.arcCooldown <= 0) {
          this.arcCooldown = isRain
            ? (0.35 + Math.random() * 1.45) / Math.max(0.8, Math.min(2.2, absSpeedKmh / 65))
            : (2.2 + Math.random() * 3.5);

          const pantZ = -3.2;
          const px = sHead.x + sHead.tx * pantZ;
          const py = sHead.y + 5.48;
          const pz = sHead.z + sHead.tz * pantZ;

          this.arcLight.position.set(px, py + 0.15, pz);
          this.arcFlashTimer = 0.09 + Math.random() * 0.05;

          // Bright electric-blue core flash
          this.arcPool.spawn({
            x: px,
            y: py,
            z: pz,
            vx: sHead.tx * speedMs * 0.7,
            vy: 0.2,
            vz: sHead.tz * speedMs * 0.7,
            r: 0.9,
            g: 2.4,
            b: 5.0,
            startSize: 0.95 + Math.random() * 0.65,
            endSize: 0.25,
            alpha: 1.0,
            life: 0.11,
            gravity: 0,
            drag: 0.5
          });

          // Crackling cyan-blue spark spray
          const burst = isRain ? 6 : 3;
          for (let k = 0; k < burst; k++) {
            this.arcPool.spawn({
              x: px + (Math.random() - 0.5) * 0.35,
              y: py + (Math.random() - 0.5) * 0.12,
              z: pz + (Math.random() - 0.5) * 0.35,
              vx: sHead.tx * (speedMs * 0.25 - 3.0 - Math.random() * 4) + sHead.rx * (Math.random() - 0.5) * 4.5,
              vy: 0.5 + Math.random() * 2.2,
              vz: sHead.tz * (speedMs * 0.25 - 3.0 - Math.random() * 4) + sHead.rz * (Math.random() - 0.5) * 4.5,
              r: 0.7,
              g: 1.9,
              b: 4.2,
              startSize: 0.22 + Math.random() * 0.14,
              endSize: 0.04,
              alpha: 0.95,
              life: 0.16 + Math.random() * 0.16,
              gravity: -9.5,
              drag: 1.4
            });
          }
        }
      }
    }

    this.smokePool.update(clampedDt);
    this.sparkPool.update(clampedDt);
    this.arcPool.update(clampedDt);
  }

  dispose() {
    this.scene.remove(this.group);
    this.smokePool.dispose();
    this.sparkPool.dispose();
    this.arcPool.dispose();
  }
}
