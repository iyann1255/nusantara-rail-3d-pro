// ============================================================================
// REALISTIC ASSET LOADER: CC0 HDRI SKYBOXES, CC0 PBR MAPS & CUSTOM .GLB MODELS
// ============================================================================
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTex(canvas, rx = 1, ry = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 8;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export class AssetManager {
  constructor(renderer) {
    this.renderer = renderer;
    this.texLoader = new THREE.TextureLoader();
    this.rgbeLoader = new RGBELoader();
    this.gltfLoader = new GLTFLoader();
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();

    this.hdriCache = new Map();
    this.pbrCache = new Map();
    this.loadedRealAssets = { hdri: false, ballast: false, grass: false, concrete: false };
  }

  // Load real CC0 1K HDRI Skybox from /assets/hdri/{day,sunset,night}.hdr
  async loadHDRI(timeOfDay) {
    const key = timeOfDay === 'morning' ? 'sunset' : timeOfDay;
    if (this.hdriCache.has(key)) return this.hdriCache.get(key);

    const url = `./assets/hdri/${key}.hdr`;
    try {
      const hdrTex = await this.rgbeLoader.loadAsync(url);
      hdrTex.mapping = THREE.EquirectangularReflectionMapping;
      const envRT = this.pmrem.fromEquirectangular(hdrTex);
      const bundle = { bgTex: hdrTex, envTex: envRT.texture, envRT };
      this.hdriCache.set(key, bundle);
      this.loadedRealAssets.hdri = true;
      return bundle;
    } catch (_) {
      return null;
    }
  }

  // Load real CC0 PBR texture set (Diffuse + Normal + Roughness) with fallback
  async loadPBRSet(name, fallbackFn, repeatX = 1, repeatY = 1) {
    if (this.pbrCache.has(name)) return this.pbrCache.get(name);

    const tryLoad = async (url, isColor) => {
      try {
        const t = await this.texLoader.loadAsync(url);
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(repeatX, repeatY);
        t.anisotropy = 8;
        if (isColor) t.colorSpace = THREE.SRGBColorSpace;
        return t;
      } catch (_) {
        return null;
      }
    };

    const diff = await tryLoad(`./assets/textures/${name}_diff.jpg`, true);
    if (diff) {
      const nor = await tryLoad(`./assets/textures/${name}_nor.jpg`, false);
      const rough = await tryLoad(`./assets/textures/${name}_rough.jpg`, false);
      const set = { map: diff, normalMap: nor, roughnessMap: rough, isReal: true };
      this.pbrCache.set(name, set);
      this.loadedRealAssets[name] = true;
      return set;
    }

    const fb = fallbackFn(repeatX, repeatY);
    this.pbrCache.set(name, fb);
    return fb;
  }

  // Load ANY custom user .glb / .gltf 3D locomotive model (auto-scaled & centered on track!)
  async loadCustomGLB(fileOrUrl, targetLengthM = 18.0) {
    let url = fileOrUrl;
    let revoke = false;
    if (fileOrUrl instanceof File) {
      url = URL.createObjectURL(fileOrUrl);
      revoke = true;
    }
    try {
      const gltf = await this.gltfLoader.loadAsync(url);
      const root = gltf.scene;

      // Compute bounding box to auto-align & auto-scale to railway gauge (~3.1m wide, ~18m long)
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      // Rotate 90deg if the model's longest horizontal axis is X instead of Z
      const wrapper = new THREE.Group();
      if (size.x > size.z * 1.15) {
        root.rotation.y = Math.PI / 2;
        box.setFromObject(root);
        box.getSize(size);
        box.getCenter(center);
      }

      const maxLen = Math.max(size.z, 0.01);
      const scale = targetLengthM / maxLen;
      root.scale.setScalar(scale);

      // Recompute bounds after scaling so wheels sit cleanly on rail head (y = 0.2)
      box.setFromObject(root);
      box.getCenter(center);
      root.position.set(-center.x, -box.min.y + 0.18, -center.z);

      root.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });

      wrapper.add(root);
      return wrapper;
    } finally {
      if (revoke) URL.revokeObjectURL(url);
    }
  }

  // Procedural fallback textures + crisp signage generators
  fallbackBallast(rx = 1, ry = 1) {
    const s = 512;
    const c = makeCanvas(s, s);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5c5852';
    ctx.fillRect(0, 0, s, s);
    const tones = ['#7c7870', '#635f59', '#4a4641', '#8e887f', '#524e48'];
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = tones[Math.floor(hash(i * 19.3) * tones.length)];
      ctx.beginPath();
      ctx.ellipse(hash(i * 3.1) * s, hash(i * 7.7) * s, 3 + hash(i * 11) * 5, 2 + hash(i * 13) * 4, hash(i * 17) * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    return { map: finalizeTex(c, rx, ry, true), normalMap: null, roughnessMap: null, isReal: false };
  }

  fallbackGrass(rx = 1, ry = 1) {
    const s = 512;
    const c = makeCanvas(s, s);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3d6b24';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2000; i++) {
      ctx.fillStyle = hash(i * 16.9) > 0.5 ? 'rgba(79,130,43,0.3)' : 'rgba(42,84,26,0.3)';
      ctx.beginPath();
      ctx.arc(hash(i * 4.1) * s, hash(i * 8.3) * s, 6 + hash(i * 12) * 24, 0, Math.PI * 2);
      ctx.fill();
    }
    return { map: finalizeTex(c, rx, ry, true), normalMap: null, roughnessMap: null, isReal: false };
  }

  fallbackConcrete(rx = 1, ry = 1) {
    const s = 256;
    const c = makeCanvas(s, s);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 1200; i++) {
      const g = 135 + Math.floor(hash(i * 17.9) * 45);
      ctx.fillStyle = `rgba(${g},${g},${g + 3},0.22)`;
      ctx.fillRect(hash(i * 3.7) * s, hash(i * 9.3) * s, 6, 6);
    }
    return { map: finalizeTex(c, rx, ry, true), normalMap: null, roughnessMap: null, isReal: false };
  }

  createPlatformTexture() {
    const size = 256;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(100,116,139,0.28)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= size; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
    }
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 0, 26, size);
    ctx.fillStyle = '#ca8a04';
    for (let y = 6; y < size; y += 12) ctx.fillRect(5, y, 16, 4);
    return finalizeTex(c, 1, 16, true);
  }

  createTunnelTexture() {
    const size = 256;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#242830';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1200; i++) {
      const g = 24 + Math.floor(hash(i * 11.3) * 34);
      ctx.fillStyle = `rgba(${g},${g},${g + 4},0.35)`;
      ctx.fillRect(hash(i * 5.1) * size, hash(i * 7.7) * size, 8, 8);
    }
    ctx.fillStyle = 'rgba(12,15,20,0.7)';
    ctx.fillRect(0, 0, size, 12);
    ctx.fillRect(0, 128, size, 12);
    return finalizeTex(c, 2, 24, true);
  }

  createBuildingFacadeTexture(isNight = false) {
    const w = 256, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5c6878';
    ctx.fillRect(0, 0, w, h);
    const cols = 6, rows = 14, padX = 10, padY = 10;
    const cw = (w - padX * (cols + 1)) / cols;
    const ch = (h - padY * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const lit = hash(r * 31 + col * 17) > 0.42;
        ctx.fillStyle = isNight ? (lit ? '#fde68a' : '#1e293b') : (lit ? '#334155' : '#1e293b');
        ctx.fillRect(padX + col * (cw + padX), padY + r * (ch + padY), cw, ch);
      }
    }
    return finalizeTex(c, 1, 1, true);
  }

  createSignTexture(text, bg, fg, isCircle = false) {
    const size = 256;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    if (isCircle) {
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(128, 128, 114, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 22; ctx.strokeStyle = fg; ctx.stroke();
    } else {
      ctx.fillStyle = bg; ctx.fillRect(10, 44, 236, 168);
      ctx.lineWidth = 14; ctx.strokeStyle = fg; ctx.strokeRect(10, 44, 236, 168);
    }
    ctx.fillStyle = isCircle ? '#0f172a' : fg;
    ctx.font = `900 ${text.length > 3 ? 72 : 92}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 132);
    return finalizeTex(c, 1, 1, true);
  }

  createStationBoardTexture(stationName, code) {
    const c = makeCanvas(512, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#f97316'; ctx.fillRect(0, 0, 512, 14);
    ctx.fillStyle = '#1d4ed8'; ctx.fillRect(0, 114, 512, 14);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 38px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(stationName.toUpperCase(), 256, 56);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 22px ui-monospace, monospace';
    ctx.fillText(`KODE: ${code} • NUSANTARA RAIL 3D`, 256, 94);
    return finalizeTex(c, 1, 1, true);
  }

  createKmPostTexture(kmNum) {
    const c = makeCanvas(160, 220);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, 160, 220);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 150, 210);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(10, 10, 140, 48);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 30px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KM', 80, 35);
    ctx.fillStyle = '#0f172a';
    ctx.font = `900 ${String(kmNum).length > 2 ? 64 : 84}px ui-monospace, monospace`;
    ctx.fillText(String(kmNum), 80, 136);
    return finalizeTex(c, 1, 1, true);
  }

  createLocoGrilleTexture() {
    const c = makeCanvas(256, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 256, 128);
    for (let y = 8; y < 120; y += 10) {
      ctx.fillStyle = '#0b1120';
      ctx.fillRect(8, y, 240, 5);
      ctx.fillStyle = '#475569';
      ctx.fillRect(8, y + 5, 240, 2);
    }
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 124);
    return finalizeTex(c, 2, 1, true);
  }

  createCoachInteriorTexture() {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#fffbeb');
    grad.addColorStop(0.28, '#fde68a');
    grad.addColorStop(0.75, '#d97706');
    grad.addColorStop(1, '#451a03');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Ceiling fluorescent light bar
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(28, 12, 200, 18);

    // Interior vertical handrail pole & seat silhouettes
    ctx.fillStyle = '#78350f';
    ctx.fillRect(18, 152, 68, 72);
    ctx.fillRect(170, 152, 68, 72);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(123, 28, 10, 220);

    // Floor strip
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 224, 256, 32);
    return finalizeTex(c, 1, 1, true);
  }

  createCabLegendTexture() {
    const c = makeCanvas(512, 64);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090e1a';
    ctx.fillRect(0, 0, 512, 64);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 60);
    const labels = [
      { txt: 'SIFA', col: '#fbbf24' },
      { txt: 'SLIP', col: '#fb923c' },
      { txt: 'E-BRK', col: '#f87171' },
      { txt: 'DOORS', col: '#34d399' },
      { txt: 'HI-BM', col: '#60a5fa' }
    ];
    ctx.font = '800 22px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const step = 512 / labels.length;
    labels.forEach((lb, i) => {
      ctx.fillStyle = lb.col;
      ctx.fillText(lb.txt, step * (i + 0.5), 34);
    });
    return finalizeTex(c, 1, 1, true);
  }
}
