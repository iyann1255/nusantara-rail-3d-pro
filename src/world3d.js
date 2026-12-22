// ============================================================================
// PHOTOREALISTIC THREE.JS WEBGL2 PBR ENGINE
// - Poly Haven CC0 HDRI Skyboxes & Image-Based Lighting (IBL)
// - CC0 PBR Diffuse + Normal + Roughness Texture Maps
// - UnrealBloomPass Post-Processing + ACESFilmicToneMapping + PCFSoftShadowMap
// - Pooled 3D Particle FX (Diesel Exhaust, Wheel-Slip/Brake Sparks, Pantograph Arcs)
// - Detailed Bogies (Side-Frames, Coil Springs, Rotating Wheelsets), Couplers,
//   Animated Sliding Coach Doors, Red Tail Lights, Heritage CC201 Support
// - Trackside KM Posts, Major Station Footbridges, Benches & Live Digital Clocks
// - Sculpted 3D Cab Cockpit (LED Lamps, Reverser/Throttle/Brake Levers,
//   Raindrop Windshield Cleared by 3D Wipers, Upgraded Live Dashboard)
// - Smooth Mouse Free-Look & Scroll Zoom Across All Camera Modes
// ============================================================================
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { sampleSpline, isOnBridge, isInTunnel } from './data.js';
import { AssetManager } from './assets.js';
import { ParticleEffectsSystem } from './particles.js';

const ADJ_OFFSET = -4.6;
const GAUGE_HALF = 0.62;

function alignObjectToSpline(obj, s, lateralOffset = 0, yOffset = 0, reverseFacing = false) {
  obj.position.set(
    s.x + s.rx * lateralOffset,
    s.y + yOffset,
    s.z + s.rz * lateralOffset
  );
  const dir = reverseFacing ? -1 : 1;
  obj.lookAt(
    obj.position.x + s.tx * dir * 10,
    obj.position.y + s.ty * dir * 10,
    obj.position.z + s.tz * dir * 10
  );
}

// Smooth upward-normal ribbon geometry along the 3D track spline
// Profile points must be ordered left-to-right (increasing lateral X) for +Y upward normals.
function buildRibbonGeometry(spline, dStart, dEnd, stepM, profilePoints, uvScaleU = 1, uvScaleV = 0.25) {
  const segs = Math.max(2, Math.ceil((dEnd - dStart) / stepM));
  const pCount = profilePoints.length;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const d = dStart + (i / segs) * (dEnd - dStart);
    const s = sampleSpline(spline, d);
    for (let j = 0; j < pCount; j++) {
      const [px, py, u] = profilePoints[j];
      positions.push(s.x + s.rx * px, s.y + py, s.z + s.rz * px);
      uvs.push(u * uvScaleU, d * uvScaleV);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < pCount - 1; j++) {
      const a = i * pCount + j;
      const b = a + 1;
      const c = (i + 1) * pCount + j;
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export class World3DPro {
  constructor(canvas) {
    this.canvas = canvas;
    this.quality = 'ultra'; // 'ultra' | 'high' | 'medium'
    this.useBloom = true;
    this.useHDRI = true;
    this.baseFov = 62;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(this.baseFov, 16 / 9, 0.12, 2400);

    // Post-processing Composer with UnrealBloomPass for HDR light glow
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(800, 480), 0.34, 0.55, 0.88);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.outputPass);

    this.assets = new AssetManager(this.renderer);
    this.particles = new ParticleEffectsSystem(this.scene);

    // Fallback Physical Sky Dome (used if HDRI off or loading)
    this.sky = new Sky();
    this.sky.scale.setScalar(4500);
    this.scene.add(this.sky);

    // Lighting Rig
    this.hemiLight = new THREE.HemisphereLight(0xbdd9ff, 0x3b4d2e, 0.65);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff5e0, 2.5);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 260;
    const sc = 85;
    this.sunLight.shadow.camera.left = -sc;
    this.sunLight.shadow.camera.right = sc;
    this.sunLight.shadow.camera.top = sc;
    this.sunLight.shadow.camera.bottom = -sc;
    this.sunLight.shadow.bias = -0.0004;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Headlight SpotLight
    this.headlightSpot = new THREE.SpotLight(0xfff4cc, 0, 290, Math.PI * 0.2, 0.55, 1.25);
    this.scene.add(this.headlightSpot);
    this.scene.add(this.headlightSpot.target);

    // 3D Rain Particles
    this.rainSystem = this.createRainSystem();
    this.scene.add(this.rainSystem);

    // Reusable procedural secondary textures
    this.texPlatform = this.assets.createPlatformTexture();
    this.texTunnel = this.assets.createTunnelTexture();
    this.texBuildingDay = this.assets.createBuildingFacadeTexture(false);
    this.texBuildingNight = this.assets.createBuildingFacadeTexture(true);
    this.texLocoGrille = this.assets.createLocoGrilleTexture();
    this.texCoachInterior = this.assets.createCoachInteriorTexture();
    this.texCabLegend = this.assets.createCabLegendTexture();

    // Live 3D Cab Dashboard CanvasTexture (upgraded 640x320)
    this.cabScreenCanvas = document.createElement('canvas');
    this.cabScreenCanvas.width = 640;
    this.cabScreenCanvas.height = 320;
    this.cabScreenCtx = this.cabScreenCanvas.getContext('2d');
    this.cabScreenTex = new THREE.CanvasTexture(this.cabScreenCanvas);
    this.cabScreenTex.colorSpace = THREE.SRGBColorSpace;
    this.lastCabDraw = 0;

    // Live Station Overhead Digital Clock CanvasTexture
    this.stationClockCanvas = document.createElement('canvas');
    this.stationClockCanvas.width = 256;
    this.stationClockCanvas.height = 96;
    this.stationClockCtx = this.stationClockCanvas.getContext('2d');
    this.stationClockTex = new THREE.CanvasTexture(this.stationClockCanvas);
    this.stationClockTex.colorSpace = THREE.SRGBColorSpace;
    this.lastClockSec = -1;
    this.updateStationClockTexture(0);

    // Live Translucent Cab Windshield Raindrop CanvasTexture
    this.windshieldCanvas = document.createElement('canvas');
    this.windshieldCanvas.width = 512;
    this.windshieldCanvas.height = 256;
    this.windshieldCtx = this.windshieldCanvas.getContext('2d');
    this.windshieldTex = new THREE.CanvasTexture(this.windshieldCanvas);
    this.windshieldTex.colorSpace = THREE.SRGBColorSpace;
    this.windshieldDrops = [];
    this.windshieldAccum = 0;
    this.prevWiperAng = -0.68;
    this.windshieldMat = null;

    // Scene state containers
    this.routeGroup = null;
    this.trainGroup = null;
    this.cabGroup = null;
    this.customLocoMesh = null;
    this.customLocoName = null;
    this.wheelMeshes = [];
    this.headlightCones = [];
    this.coachDoorPairs = [];
    this.coachInteriorMats = [];
    this.tailLightMats = [];
    this.doorOpenProgress = 0;
    this.aiMeshes = [];
    this.signalMeshes = [];
    this.crossingObjects = [];
    this.stationLampMats = [];

    // 3D Cab animation state
    this.cabLedMats = {};
    this.cabThrottleAngle = 0.55;
    this.cabBrakeAngle = 0.55;
    this.cabReverserAngle = -0.42;

    // Camera smoothing + Free-Look & Zoom state
    this.camPosLerp = new THREE.Vector3();
    this.camLookLerp = new THREE.Vector3();
    this.camInitialized = false;
    this._lastCameraMode = null;
    this.camYawTarget = 0;
    this.camPitchTarget = 0;
    this.camYaw = 0;
    this.camPitch = 0;
    this.camZoomTarget = 0;
    this.camZoom = 0;

    // Reusable scratch math objects (zero per-frame allocations)
    this._cabAnchor = new THREE.Object3D();
    this._lookEuler = new THREE.Euler(0, 0, 0, 'YXZ');
    this._lookQuat = new THREE.Quaternion();
    this._tmpTargetPos = new THREE.Vector3();
    this._tmpTargetLook = new THREE.Vector3();
    this._tmpOffset = new THREE.Vector3();
    this._tmpDummy = new THREE.Object3D();
  }

  // ==========================================================================
  // CAMERA FREE-LOOK & ZOOM PUBLIC API
  // ==========================================================================
  setCameraLookOffset(yawDelta, pitchDelta) {
    if (!Number.isFinite(yawDelta)) yawDelta = 0;
    if (!Number.isFinite(pitchDelta)) pitchDelta = 0;
    this.camYawTarget += yawDelta;
    this.camPitchTarget += pitchDelta;

    if (this._lastCameraMode === 'cab') {
      this.camYawTarget = THREE.MathUtils.clamp(this.camYawTarget, -1.25, 1.25);
      this.camPitchTarget = THREE.MathUtils.clamp(this.camPitchTarget, -0.58, 0.52);
    } else {
      // External modes allow full 360° yaw orbit and safe ground-clearing pitch
      this.camPitchTarget = THREE.MathUtils.clamp(this.camPitchTarget, -0.32, 0.95);
    }
  }

  adjustCameraZoom(delta) {
    if (!Number.isFinite(delta)) return;
    // Support both raw WheelEvent.deltaY (~±100) and normalized deltas (~±0.1)
    const step = Math.abs(delta) > 5 ? delta * 0.0012 : delta;
    this.camZoomTarget = THREE.MathUtils.clamp(this.camZoomTarget + step, -0.95, 1.25);
  }

  resetCameraLook() {
    this.camYawTarget = 0;
    this.camPitchTarget = 0;
    this.camZoomTarget = 0;
  }

  setQuality(preset) {
    this.quality = preset;
    if (preset === 'ultra') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this.sunLight.castShadow = true;
      this.useBloom = true;
      this.useHDRI = true;
    } else if (preset === 'high') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.shadowMap.enabled = true;
      this.sunLight.castShadow = true;
      this.useBloom = true;
      this.useHDRI = true;
    } else {
      this.renderer.setPixelRatio(1);
      this.renderer.shadowMap.enabled = false;
      this.sunLight.castShadow = false;
      this.useBloom = false;
      this.useHDRI = true;
    }
    const w = this.canvas.clientWidth || 800;
    const h = this.canvas.clientHeight || 480;
    this.resize(w, h);
  }

  resize(w, h) {
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }

  createRainSystem() {
    const count = 1100;
    const pos = new Float32Array(count * 6);
    this.rainOffsets = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.rainOffsets[i * 3] = (Math.random() - 0.5) * 52;
      this.rainOffsets[i * 3 + 1] = Math.random() * 24;
      this.rainOffsets[i * 3 + 2] = (Math.random() - 0.5) * 58;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.45 });
    const lines = new THREE.LineSegments(geo, mat);
    lines.frustumCulled = false;
    lines.visible = false;
    return lines;
  }

  // ==========================================================================
  // REAL CC0 HDRI SKYBOX + IBL LIGHTING + FOG + BLOOM TUNING
  // ==========================================================================
  async applyEnvironment(timeOfDay, weather) {
    const uniforms = this.sky.material.uniforms;
    const sunVec = new THREE.Vector3();

    let elevDeg = 38, azimDeg = 145;
    let sunCol = 0xfff5e4, sunInt = 2.6, hemiSky = 0x9ec5fe, hemiGnd = 0x3b4d2e, hemiInt = 0.65;
    let fogCol = 0xc8dcf0, fogDensity = 0.00048, exposure = 1.02;
    let bloomStrength = 0.28, bgIntensity = 1.0, envIntensity = 1.0;

    if (timeOfDay === 'morning') {
      elevDeg = 12; azimDeg = 115;
      sunCol = 0xffd599; sunInt = 2.3; hemiSky = 0xfde68a; hemiGnd = 0x3a4a2b; hemiInt = 0.6;
      fogCol = 0xe8d9c5; fogDensity = 0.00075; exposure = 0.98;
      bloomStrength = 0.34; bgIntensity = 0.9; envIntensity = 0.95;
    } else if (timeOfDay === 'sunset') {
      elevDeg = 4.5; azimDeg = 235;
      sunCol = 0xff8344; sunInt = 2.4; hemiSky = 0xfb923c; hemiGnd = 0x2a1f2d; hemiInt = 0.55;
      fogCol = 0xd98a5b; fogDensity = 0.0008; exposure = 0.94;
      bloomStrength = 0.42; bgIntensity = 0.85; envIntensity = 0.9;
    } else if (timeOfDay === 'night') {
      elevDeg = -8; azimDeg = 210;
      sunCol = 0x7aa2f7; sunInt = 0.42; hemiSky = 0x1e293b; hemiGnd = 0x090d16; hemiInt = 0.38;
      fogCol = 0x09101f; fogDensity = 0.0012; exposure = 0.85;
      bloomStrength = 0.62; bgIntensity = 0.65; envIntensity = 0.55;
    }

    if (weather === 'fog') {
      sunInt *= 0.55; fogCol = timeOfDay === 'night' ? 0x0e1726 : 0xcbd5e1;
      fogDensity = 0.0044; bgIntensity *= 0.65;
    } else if (weather === 'rain') {
      sunInt *= 0.48; fogCol = timeOfDay === 'night' ? 0x0a111f : 0x7b899b;
      fogDensity = 0.0024; bgIntensity *= 0.55;
    }

    const phi = THREE.MathUtils.degToRad(90 - elevDeg);
    const theta = THREE.MathUtils.degToRad(azimDeg);
    sunVec.setFromSphericalCoords(1, phi, theta);

    uniforms['turbidity'].value = weather === 'clear' ? 4.5 : 14;
    uniforms['rayleigh'].value = timeOfDay === 'sunset' ? 3.0 : 1.5;
    uniforms['mieCoefficient'].value = 0.005;
    uniforms['mieDirectionalG'].value = 0.82;
    uniforms['sunPosition'].value.copy(sunVec);

    this.sunDir = sunVec.clone().normalize();
    this.sunLight.color.setHex(sunCol);
    this.sunLight.intensity = sunInt;
    this.baseSunIntensity = sunInt;
    this.hemiLight.color.setHex(hemiSky);
    this.hemiLight.groundColor.setHex(hemiGnd);
    this.hemiLight.intensity = hemiInt;
    this.baseHemiIntensity = hemiInt;

    this.scene.fog = new THREE.FogExp2(fogCol, fogDensity);
    this.renderer.toneMappingExposure = exposure;
    this.bloomPass.strength = bloomStrength;
    this.rainSystem.visible = (weather === 'rain');

    // Load Real Poly Haven CC0 HDRI Skybox & IBL Reflections
    let hdriApplied = false;
    if (this.useHDRI) {
      const hdri = await this.assets.loadHDRI(timeOfDay);
      if (hdri) {
        this.scene.background = hdri.bgTex;
        this.scene.backgroundIntensity = bgIntensity;
        this.scene.backgroundBlurriness = weather === 'fog' ? 0.35 : weather === 'rain' ? 0.2 : 0.0;
        this.scene.environment = hdri.envTex;
        this.scene.environmentIntensity = envIntensity;
        this.sky.visible = false;
        hdriApplied = true;
      }
    }
    if (!hdriApplied) {
      this.sky.visible = true;
      this.scene.background = new THREE.Color(fogCol);
    }

    if (this.railMat) this.railMat.roughness = weather === 'rain' ? 0.09 : 0.22;
    const isDark = (timeOfDay === 'night' || timeOfDay === 'sunset');
    if (this.coachWindowMat) {
      this.coachWindowMat.emissive.setHex(isDark ? 0xffe49e : 0x000000);
      this.coachWindowMat.emissiveIntensity = timeOfDay === 'night' ? 1.45 : isDark ? 0.65 : 0;
    }
    if (this.buildingMat) {
      this.buildingMat.map = isDark ? this.texBuildingNight : this.texBuildingDay;
      this.buildingMat.emissive.setHex(isDark ? 0xffd580 : 0x000000);
      this.buildingMat.emissiveIntensity = timeOfDay === 'night' ? 0.45 : 0;
      this.buildingMat.needsUpdate = true;
    }
    this.stationLampMats.forEach(m => { m.emissiveIntensity = isDark ? 2.8 : 0.15; });
  }

  // ==========================================================================
  // BUILD FULL 3D ROUTE WORLD WITH REAL CC0 PBR TEXTURE SETS
  // ==========================================================================
  async buildRouteWorld(route, spline, signals, train, aiTrains, timeOfDay, weather) {
    if (this.customLocoMesh && this.locoMesh) {
      this.locoMesh.remove(this.customLocoMesh);
    }
    this.disposeGroup(this.routeGroup);
    this.disposeGroup(this.trainGroup);
    this.disposeGroup(this.cabGroup);
    this.particles.reset();

    this.aiMeshes = [];
    this.signalMeshes = [];
    this.crossingObjects = [];
    this.stationLampMats = [];
    this.wheelMeshes = [];
    this.headlightCones = [];
    this.coachDoorPairs = [];
    this.coachInteriorMats = [];
    this.tailLightMats = [];
    this.doorOpenProgress = 0;
    this.windshieldDrops = [];
    this.camInitialized = false;
    this.resetCameraLook();
    this.camYaw = 0;
    this.camPitch = 0;
    this.camZoom = 0;

    this.route = route;
    this.spline = spline;
    this.trainSpec = train;

    // Load Real CC0 1K PBR Texture Sets in parallel (with seamless procedural fallback)
    const [pbrBallast, pbrGrass, pbrConcrete] = await Promise.all([
      this.assets.loadPBRSet('ballast', (rx, ry) => this.assets.fallbackBallast(rx, ry), 1, 1),
      this.assets.loadPBRSet('grass', (rx, ry) => this.assets.fallbackGrass(rx, ry), 1, 1),
      this.assets.loadPBRSet('concrete', (rx, ry) => this.assets.fallbackConcrete(rx, ry), 1, 1)
    ]);

    const rg = new THREE.Group();
    this.routeGroup = rg;
    this.scene.add(rg);
    const len = route.lengthM;

    // 1. REAL PBR CRUSHED-GRAVEL BALLAST BED (Diffuse + Normal + Roughness)
    const ballastMat = new THREE.MeshStandardMaterial({
      map: pbrBallast.map,
      normalMap: pbrBallast.normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: pbrBallast.roughnessMap,
      roughness: 0.92,
      metalness: 0.04
    });

    const mainBallastProfile = [
      [-2.4, -0.38, 0.0],
      [-1.55, 0.02, 0.2],
      [1.55, 0.02, 0.8],
      [2.4, -0.38, 1.0]
    ];
    const mainBallast = new THREE.Mesh(
      buildRibbonGeometry(spline, -180, len + 120, 18, mainBallastProfile, 1.5, 0.22),
      ballastMat
    );
    mainBallast.receiveShadow = true;
    rg.add(mainBallast);

    const adjBallastProfile = mainBallastProfile.map(([px, py, u]) => [px + ADJ_OFFSET, py, u]);
    const adjBallast = new THREE.Mesh(
      buildRibbonGeometry(spline, -180, len + 120, 22, adjBallastProfile, 1.5, 0.22),
      ballastMat
    );
    adjBallast.receiveShadow = true;
    rg.add(adjBallast);

    // 2. FOUR EXTRUDED METALLIC PBR STEEL RAILS (Reflects HDRI Sky!)
    this.railMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.94,
      roughness: weather === 'rain' ? 0.09 : 0.22
    });
    for (const rx of [-GAUGE_HALF, GAUGE_HALF, ADJ_OFFSET - GAUGE_HALF, ADJ_OFFSET + GAUGE_HALF]) {
      const rProf = [
        [rx - 0.065, 0.04, 0],
        [rx - 0.045, 0.14, 0.25],
        [rx - 0.055, 0.20, 0.4],
        [rx + 0.055, 0.20, 0.6],
        [rx + 0.045, 0.14, 0.75],
        [rx + 0.065, 0.04, 1]
      ];
      rg.add(new THREE.Mesh(buildRibbonGeometry(spline, -180, len + 120, 14, rProf, 1, 0.2), this.railMat));
    }

    // 3. SLIDING-WINDOW INSTANCED 3D CONCRETE/WOOD SLEEPERS
    const tieGeo = new THREE.BoxGeometry(2.35, 0.12, 0.24);
    const tieMat = new THREE.MeshStandardMaterial({
      map: pbrConcrete.map,
      color: route.id === 'priangan' ? 0x6b5744 : 0x9fa6b2,
      roughness: 0.88,
      metalness: 0.05
    });
    this.sleeperCount = 360;
    this.sleeperInst = new THREE.InstancedMesh(tieGeo, tieMat, this.sleeperCount);
    this.sleeperInst.receiveShadow = true;
    this.sleeperInst.frustumCulled = false;
    rg.add(this.sleeperInst);
    this.lastSleeperBucket = -9999;

    // 4. CONTINUOUS NORMAL-MAPPED 3D TERRAIN & VOLCANIC MOUNTAINS
    this.buildTerrain(rg, route, spline, pbrGrass);

    // 5. 3D CONCRETE VIADUCT BRIDGES + REFLECTIVE RIVER
    this.buildBridges(rg, route, spline, pbrConcrete);

    // 6. 3D TUNNELS
    this.buildTunnels(rg, route, spline, pbrConcrete);

    // 7. ELECTRIFIED CATENARY
    if (route.electrified) this.buildCatenary(rg, route, spline);

    // 8. 3D STATIONS (with Footbridges, Benches & Live Overhead Digital Clocks)
    this.buildStations(rg, route, spline);

    // 9. 3D LEVEL CROSSINGS
    this.buildCrossings(rg, route, spline);

    // 10. 3D SPEED SIGNS, TRACKSIDE KILOMETER POSTS & GLOWING BLOCK SIGNALS
    this.buildSignsAndSignals(rg, route, spline, signals);

    // 11. MULTI-CLUSTER 3D TROPICAL TREES / URBAN BUILDINGS
    this.buildSceneryProps(rg, route, spline);

    // 12. DETAILED 3D LOCOMOTIVE (OR CUSTOM .GLB), ARTICULATED COACHES, 3D CAB & AI TRAINS
    this.buildPlayerTrain(train);
    this.buildCabInterior(train);
    this.buildAiTrains(aiTrains);

    // 13. APPLY REAL HDRI SKYBOX & PBR LIGHTING
    await this.applyEnvironment(timeOfDay, weather);
  }

  buildTerrain(rg, route, spline, pbrGrass) {
    const mat = new THREE.MeshStandardMaterial({
      map: pbrGrass.map,
      normalMap: pbrGrass.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: pbrGrass.roughnessMap,
      color: route.scenery === 'urban' ? 0x7c867e : route.scenery === 'rural' ? 0xa3c278 : 0x99b882,
      roughness: 0.94,
      metalness: 0.0
    });

    const step = 42;
    const dStart = -200, dEnd = route.lengthM + 200;
    const segs = Math.ceil((dEnd - dStart) / step);
    const offsets = [-220, -95, -26, -7.2, 3.0, 26, 95, 220];
    const pCount = offsets.length;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i <= segs; i++) {
      const d = dStart + (i / segs) * (dEnd - dStart);
      const s = sampleSpline(spline, d);
      const onBr = isOnBridge(route, d);
      const inTun = isInTunnel(route, d);

      for (let j = 0; j < pCount; j++) {
        const lat = offsets[j];
        const absL = Math.abs(lat);
        let hOff = -0.46;

        if (onBr) {
          hOff = absL < 10 ? -15.5 : -13.5 + (absL - 10) * 0.09;
        } else if (inTun) {
          hOff = absL < 12 ? 12.8 : 18 + Math.sin(d * 0.008 + j) * 6 + absL * 0.14;
        } else if (absL > 10) {
          if (route.scenery === 'mountain') {
            const wave = Math.sin(d * 0.0038 + lat * 0.025) * 14 + Math.cos(d * 0.009 - lat * 0.015) * 7;
            hOff = Math.max(-5.5, (absL - 14) * 0.16 + wave);
          } else if (route.scenery === 'rural') {
            const wave = Math.sin(d * 0.0028 + lat * 0.018) * 5.5 + Math.cos(d * 0.006 - lat * 0.01) * 3.0;
            hOff = Math.max(-2.5, (absL - 22) * 0.065 + wave);
          } else if (route.scenery === 'highspeed') {
            hOff = -1.8 + (absL > 50 ? (absL - 50) * 0.1 + Math.sin(d * 0.0025 + lat * 0.02) * 7 : 0);
          } else {
            hOff = -0.5 + Math.sin(d * 0.005 + lat * 0.02) * 1.1;
          }
        }
        positions.push(s.x + s.rx * lat, s.y + hOff, s.z + s.rz * lat);
        uvs.push(lat * 0.06, d * 0.06);
      }
    }

    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < pCount - 1; j++) {
        const a = i * pCount + j;
        const b = a + 1;
        const c = (i + 1) * pCount + j;
        const d = c + 1;
        indices.push(a, b, c);
        indices.push(b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    rg.add(mesh);

    if (route.scenery !== 'urban') {
      const peakMat = new THREE.MeshStandardMaterial({ color: 0x2c4a35, roughness: 0.96, flatShading: true });
      for (let d = 1400; d < route.lengthM; d += 2200) {
        const s = sampleSpline(spline, d);
        for (const side of [-1, 1]) {
          const r = 190 + ((d * 17) % 110);
          const h = 120 + ((d * 29 + (side > 0 ? 40 : 0)) % 95);
          const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), peakMat);
          const distSide = 300 + ((d * 13) % 130);
          cone.position.set(s.x + s.rx * side * distSide, s.y + h * 0.34 - 18, s.z + s.rz * side * distSide);
          rg.add(cone);
        }
      }
    }
  }

  buildBridges(rg, route, spline, pbrConcrete) {
    const concMat = new THREE.MeshStandardMaterial({
      map: pbrConcrete.map,
      normalMap: pbrConcrete.normalMap,
      roughnessMap: pbrConcrete.roughnessMap,
      roughness: 0.85,
      metalness: 0.06
    });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.35 });
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x1a536e, metalness: 0.82, roughness: 0.1 });

    for (const br of route.bridges) {
      const deckProf = [
        [ADJ_OFFSET - 2.6, -1.6, 0],
        [ADJ_OFFSET - 2.6, -0.05, 0.1],
        [2.6, -0.05, 0.9],
        [2.6, -1.6, 1.0]
      ];
      const deck = new THREE.Mesh(buildRibbonGeometry(spline, br.startM, br.endM, 16, deckProf, 1, 0.08), concMat);
      deck.castShadow = true;
      deck.receiveShadow = true;
      rg.add(deck);

      for (const sideX of [ADJ_OFFSET - 2.45, 2.45]) {
        const railProf = [[sideX - 0.1, -0.05, 0], [sideX - 0.1, 1.25, 0.5], [sideX + 0.1, 1.25, 1]];
        rg.add(new THREE.Mesh(buildRibbonGeometry(spline, br.startM, br.endM, 18, railProf), steelMat));
      }

      const pierGeo = new THREE.BoxGeometry(7.2, 18, 2.2);
      for (let d = br.startM + 25; d < br.endM - 15; d += 42) {
        const pier = new THREE.Mesh(pierGeo, concMat);
        alignObjectToSpline(pier, sampleSpline(spline, d), ADJ_OFFSET * 0.5, -10.4);
        rg.add(pier);
      }

      const midS = sampleSpline(spline, (br.startM + br.endM) * 0.5);
      const water = new THREE.Mesh(new THREE.PlaneGeometry(360, br.endM - br.startM + 70), waterMat);
      water.rotation.x = -Math.PI / 2;
      water.position.set(midS.x, midS.y - 13.2, midS.z);
      rg.add(water);
    }
  }

  buildTunnels(rg, route, spline, pbrConcrete) {
    const tunMat = new THREE.MeshStandardMaterial({
      map: this.texTunnel,
      roughness: 0.92,
      metalness: 0.05,
      side: THREE.DoubleSide
    });
    const portalMat = new THREE.MeshStandardMaterial({
      map: pbrConcrete.map,
      normalMap: pbrConcrete.normalMap,
      color: 0x7c8490,
      roughness: 0.9
    });

    for (const tun of route.tunnels) {
      const archPts = [];
      const cx = ADJ_OFFSET * 0.5;
      for (let i = 0; i <= 14; i++) {
        const ang = Math.PI - (i / 14) * Math.PI;
        archPts.push([cx + Math.cos(ang) * 5.6, -0.3 + Math.sin(ang) * 6.2, i / 14]);
      }
      rg.add(new THREE.Mesh(buildRibbonGeometry(spline, tun.startM, tun.endM, 16, archPts, 1, 0.08), tunMat));

      for (const edgeD of [tun.startM, tun.endM]) {
        const pg = new THREE.Group();
        const top = new THREE.Mesh(new THREE.BoxGeometry(15, 3.2, 1.8), portalMat); top.position.set(cx, 6.8, 0);
        const lW = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.6, 2.2), portalMat); lW.position.set(cx - 6.4, 3.6, 0);
        const rW = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.6, 2.2), portalMat); rW.position.set(cx + 6.4, 3.6, 0);
        pg.add(top, lW, rW);
        alignObjectToSpline(pg, sampleSpline(spline, edgeD), 0, 0);
        rg.add(pg);
      }
    }
  }

  buildCatenary(rg, route, spline) {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.32 });
    const count = Math.floor(route.lengthM / 55);
    const masts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 6.6, 0.24), poleMat, count * 2);
    const arms = new THREE.InstancedMesh(new THREE.BoxGeometry(8.8, 0.18, 0.18), poleMat, count);
    const dummy = new THREE.Object3D();
    let mIdx = 0, aIdx = 0;

    for (let i = 0; i < count; i++) {
      const d = 30 + i * 55;
      if (isInTunnel(route, d)) continue;
      const s = sampleSpline(spline, d);
      alignObjectToSpline(dummy, s, 2.6, 3.2); dummy.updateMatrix(); masts.setMatrixAt(mIdx++, dummy.matrix);
      alignObjectToSpline(dummy, s, ADJ_OFFSET - 2.6, 3.2); dummy.updateMatrix(); masts.setMatrixAt(mIdx++, dummy.matrix);
      alignObjectToSpline(dummy, s, ADJ_OFFSET * 0.5, 6.15); dummy.updateMatrix(); arms.setMatrixAt(aIdx++, dummy.matrix);
    }
    masts.count = mIdx; arms.count = aIdx;
    rg.add(masts, arms);

    const wireMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    for (const wx of [0, ADJ_OFFSET]) {
      rg.add(new THREE.Mesh(buildRibbonGeometry(spline, 0, route.lengthM, 30, [[wx - 0.025, 5.55, 0], [wx + 0.025, 5.55, 1]]), wireMat));
    }
  }

  updateStationClockTexture(elapsedSec) {
    const secTotal = Math.floor(elapsedSec);
    if (secTotal === this.lastClockSec) return;
    this.lastClockSec = secTotal;

    const c = this.stationClockCtx;
    c.fillStyle = '#070b14';
    c.fillRect(0, 0, 256, 96);
    c.strokeStyle = '#334155';
    c.lineWidth = 4;
    c.strokeRect(3, 3, 250, 90);

    // Simulated departure base clock 07:15:00 + elapsedSec
    const base = 7 * 3600 + 15 * 60 + secTotal;
    const hh = String(Math.floor(base / 3600) % 24).padStart(2, '0');
    const mm = String(Math.floor((base % 3600) / 60)).padStart(2, '0');
    const ss = String(base % 60).padStart(2, '0');

    c.fillStyle = '#38bdf8';
    c.font = '900 42px ui-monospace, monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(`${hh}:${mm}:${ss}`, 128, 44);

    c.fillStyle = '#f97316';
    c.font = '800 15px system-ui, sans-serif';
    c.fillText('WIB • NUSANTARA RAIL', 128, 78);
    this.stationClockTex.needsUpdate = true;
  }

  buildStations(rg, route, spline) {
    const platMat = new THREE.MeshStandardMaterial({ map: this.texPlatform, roughness: 0.72, metalness: 0.06 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.4, metalness: 0.38, side: THREE.DoubleSide });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.32 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.82, metalness: 0.08 });
    const benchSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.35 });
    const bridgeSteelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.38 });
    const bridgeGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8, transparent: true, opacity: 0.42, roughness: 0.12, metalness: 0.2
    });
    const clockFaceMat = new THREE.MeshStandardMaterial({
      map: this.stationClockTex, emissiveMap: this.stationClockTex, emissive: 0xffffff, emissiveIntensity: 1.3
    });
    const stopMat = new THREE.MeshBasicMaterial({ map: this.assets.createSignTexture('STOP', '#dc2626', '#ffffff', false), side: THREE.DoubleSide });

    route.stations.forEach((st, stIdx) => {
      const sideSign = st.side === 'right' ? 1 : -1;
      const innerX = sideSign === 1 ? 1.85 : ADJ_OFFSET - 1.85;
      const outerX = innerX + sideSign * 6.0;
      const midX = (innerX + outerX) * 0.5;
      const dStart = Math.max(-80, st.distM - 105);
      const dEnd = st.distM + 35;

      const pProf = sideSign === 1
        ? [[innerX, -0.2, 0], [innerX, 1.05, 0.05], [outerX, 1.05, 1], [outerX, -0.2, 1]]
        : [[outerX, -0.2, 1], [outerX, 1.05, 1], [innerX, 1.05, 0.05], [innerX, -0.2, 0]];
      const plat = new THREE.Mesh(buildRibbonGeometry(spline, dStart, dEnd, 14, pProf, 1, 0.08), platMat);
      plat.receiveShadow = true; plat.castShadow = true;
      rg.add(plat);

      const rIn = innerX + sideSign * 0.35;
      const rOut = outerX + sideSign * 0.25;
      const rProf = sideSign === 1
        ? [[rIn, 4.9, 0], [rIn, 5.15, 0.1], [rOut, 4.85, 0.9], [rOut, 4.65, 1]]
        : [[rOut, 4.65, 1], [rOut, 4.85, 0.9], [rIn, 5.15, 0.1], [rIn, 4.9, 0]];
      const roof = new THREE.Mesh(buildRibbonGeometry(spline, dStart + 10, dEnd - 8, 14, rProf), roofMat);
      roof.castShadow = true;
      rg.add(roof);

      const lampMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 0.2 });
      this.stationLampMats.push(lampMat);

      const shirtColors = [0x3b82f6, 0xef4444, 0x10b981, 0xf59e0b, 0x6366f1, 0xec4899];
      let bayIdx = 0;
      for (let d = dStart + 18; d < dEnd - 12; d += 18) {
        const s = sampleSpline(spline, d);
        const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 3.85, 8), pillarMat);
        alignObjectToSpline(pil, s, midX, 2.95);
        rg.add(pil);

        const beam = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.18, 0.22), pillarMat);
        alignObjectToSpline(beam, s, midX, 4.85);
        rg.add(beam);

        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 1.6), lampMat);
        alignObjectToSpline(lamp, s, midX - sideSign * 1.1, 4.72);
        rg.add(lamp);

        // Platform Benches between pillars
        if (bayIdx % 2 === 0 && d + 9 < dEnd - 12) {
          const sbS = sampleSpline(spline, d + 9);
          const bench = new THREE.Group();
          const seat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 2.4), woodMat);
          seat.position.y = 0.48;
          const back = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 2.4), woodMat);
          back.position.set(sideSign * 0.24, 0.72, 0);
          const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.48, 0.1), benchSteelMat);
          leg1.position.set(0, 0.24, -0.95);
          const leg2 = leg1.clone();
          leg2.position.z = 0.95;
          bench.add(seat, back, leg1, leg2);
          alignObjectToSpline(bench, sbS, midX + sideSign * 0.95, 1.05);
          rg.add(bench);
        }
        bayIdx++;

        // Waiting 3D Passengers
        const pax = new THREE.Group();
        const body = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.22, 0.72, 4, 6),
          new THREE.MeshStandardMaterial({ color: shirtColors[Math.floor(Math.abs(d)) % shirtColors.length], roughness: 0.8 })
        );
        body.position.y = 0.65;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), new THREE.MeshStandardMaterial({ color: 0xe5b899, roughness: 0.7 }));
        head.position.y = 1.38;
        pax.add(body, head);
        alignObjectToSpline(pax, s, innerX + sideSign * (1.4 + ((d * 7) % 18) * 0.12), 1.05);
        rg.add(pax);
      }

      // Station Name Signboard
      const sbTex = this.assets.createStationBoardTexture(st.name, st.code);
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 1.1, 0.18),
        new THREE.MeshStandardMaterial({ map: sbTex, emissiveMap: sbTex, emissive: 0xffffff, emissiveIntensity: 0.45 })
      );
      alignObjectToSpline(board, sampleSpline(spline, st.distM - 32), midX, 3.9, true);
      rg.add(board);

      // Overhead Live Digital Station Clock hanging under canopy
      const clockGroup = new THREE.Group();
      const clockBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.68, 0.24), benchSteelMat);
      const clockFaceF = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.56), clockFaceMat);
      clockFaceF.position.z = 0.13;
      const clockFaceB = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.56), clockFaceMat);
      clockFaceB.position.z = -0.13;
      clockFaceB.rotation.y = Math.PI;
      const hang1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), pillarMat);
      hang1.position.set(-0.6, 0.75, 0);
      const hang2 = hang1.clone();
      hang2.position.x = 0.6;
      clockGroup.add(clockBox, clockFaceF, clockFaceB, hang1, hang2);
      alignObjectToSpline(clockGroup, sampleSpline(spline, st.distM - 14), midX - sideSign * 0.6, 3.75, true);
      rg.add(clockGroup);

      // Major Station Pedestrian Footbridge (JPO) spanning over both tracks (clearance 6.75m > 5.55m catenary)
      const isMajor = (stIdx === 0 || stIdx === route.stations.length - 1 || stIdx % 2 === 0);
      if (isMajor && st.distM - 54 > -60) {
        const fbS = sampleSpline(spline, st.distM - 54);
        const fb = new THREE.Group();
        const spanCenter = ADJ_OFFSET * 0.5;
        const leftPierX = ADJ_OFFSET - 4.4;
        const rightPierX = 4.4;
        const spanW = rightPierX - leftPierX + 1.4;

        // Main enclosed walkway deck + glazed sides + arched/sloped roof
        const deck = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.35, 3.2), bridgeSteelMat);
        deck.position.set(spanCenter, 6.85, 0);
        deck.castShadow = true;
        const fbRoof = new THREE.Mesh(new THREE.BoxGeometry(spanW + 0.5, 0.26, 3.6), roofMat);
        fbRoof.position.set(spanCenter, 9.55, 0);
        fbRoof.castShadow = true;
        const glassF = new THREE.Mesh(new THREE.BoxGeometry(spanW - 0.6, 1.85, 0.08), bridgeGlassMat);
        glassF.position.set(spanCenter, 8.15, 1.56);
        const glassB = glassF.clone();
        glassB.position.z = -1.56;
        const railF = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.65, 0.14), bridgeSteelMat);
        railF.position.set(spanCenter, 7.2, 1.56);
        const railB = railF.clone();
        railB.position.z = -1.56;
        fb.add(deck, fbRoof, glassF, glassB, railF, railB);

        // Support columns + staircase ramps on both track sides
        for (const px of [leftPierX, rightPierX]) {
          for (const pz of [-1.2, 1.2]) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.0, 0.45), bridgeSteelMat);
            col.position.set(px, 3.5, pz);
            col.castShadow = true;
            fb.add(col);
          }
          const stair = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 9.5), bridgeSteelMat);
          stair.position.set(px + (px > 0 ? 1.15 : -1.15), 3.9, 5.2);
          stair.rotation.x = 0.62;
          fb.add(stair);
        }

        alignObjectToSpline(fb, fbS, 0, 0);
        rg.add(fb);
      }

      if (st.distM > 50) {
        const stopGroup = new THREE.Group();
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), pillarMat); post.position.y = 1.2;
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.85), stopMat); sign.position.y = 2.35;
        stopGroup.add(post, sign);
        alignObjectToSpline(stopGroup, sampleSpline(spline, st.distM), sideSign === 1 ? 2.1 : -2.1, 0, true);
        rg.add(stopGroup);
      }
    });
  }

  buildCrossings(rg, route, spline) {
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.88 });
    const postMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.4 });
    const armMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
    const s35Mat = new THREE.MeshBasicMaterial({ map: this.assets.createSignTexture('S35', '#facc15', '#0f172a', false), side: THREE.DoubleSide });

    for (const cr of route.crossings) {
      const g = new THREE.Group();
      const road = new THREE.Mesh(new THREE.BoxGeometry(48, 0.14, 7.2), roadMat);
      road.position.set(ADJ_OFFSET * 0.5, 0.02, 0); road.receiveShadow = true;
      g.add(road);

      const arms = [], beacons = [];
      for (const gx of [ADJ_OFFSET - 2.9, 2.9]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.6, 0.28), postMat); post.position.set(gx, 1.3, 3.6);
        g.add(post);
        const bMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.2 });
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), bMat); beacon.position.set(gx, 2.75, 3.6);
        g.add(beacon); beacons.push(bMat);
        const pivot = new THREE.Group(); pivot.position.set(gx, 1.15, 3.6);
        const dir = gx > 0 ? -1 : 1;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 0.12), armMat); bar.position.x = dir * 1.9;
        pivot.add(bar); g.add(pivot);
        arms.push({ pivot, dir });
      }

      // Waiting Car with Glowing Headlights
      const car = new THREE.Group();
      const carBody = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.1, 1.9), new THREE.MeshPhysicalMaterial({ color: 0xdc2626, metalness: 0.4, roughness: 0.25, clearcoat: 0.8 }));
      carBody.position.y = 0.7;
      const carTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.75, 1.65), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 }));
      carTop.position.set(-0.2, 1.45, 0);
      car.add(carBody, carTop);
      car.position.set(7.6, 0.05, 1.6);
      g.add(car);

      alignObjectToSpline(g, sampleSpline(spline, cr.distM), 0, 0);
      rg.add(g);
      this.crossingObjects.push({ distM: cr.distM, arms, beacons });

      const wb = new THREE.Group();
      const wp = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.3, 6), postMat); wp.position.y = 1.15;
      const ws = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.75), s35Mat); ws.position.y = 2.25;
      wb.add(wp, ws);
      alignObjectToSpline(wb, sampleSpline(spline, cr.distM - 300), 2.55, 0, true);
      rg.add(wb);
    }
  }

  buildSignsAndSignals(rg, route, spline, signals) {
    const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.38 });
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.55 });
    const kmStoneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.82 });

    // Speed Limit Signs
    for (const z of route.speedZones) {
      if (z.startM < 50) continue;
      const sMat = new THREE.MeshBasicMaterial({ map: this.assets.createSignTexture(String(z.limit), '#ffffff', '#dc2626', true), transparent: true, side: THREE.DoubleSide });
      const g = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 6), postMat); post.position.y = 1.25;
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), sMat); disc.position.y = 2.55;
      g.add(post, disc);
      alignObjectToSpline(g, sampleSpline(spline, z.startM), 2.6, 0, true);
      rg.add(g);
    }

    // Trackside Kilometer Posts (KM 1, KM 2, ...) every 1,000 meters
    const kmBlockGeo = new THREE.BoxGeometry(0.54, 1.15, 0.18);
    const kmFaceGeo = new THREE.PlaneGeometry(0.48, 0.68);
    for (let km = 1; km * 1000 < route.lengthM - 80; km++) {
      const d = km * 1000;
      if (isInTunnel(route, d)) continue;
      const nearStation = route.stations.some(st => Math.abs(st.distM - d) < 120);
      const kmLat = nearStation ? -2.35 : 2.35;

      const kmTex = this.assets.createKmPostTexture(km);
      const kmFaceMat = new THREE.MeshStandardMaterial({ map: kmTex, roughness: 0.55 });
      const g = new THREE.Group();
      const block = new THREE.Mesh(kmBlockGeo, kmStoneMat);
      block.position.y = 0.58;
      const faceF = new THREE.Mesh(kmFaceGeo, kmFaceMat);
      faceF.position.set(0, 0.72, 0.095);
      const faceB = new THREE.Mesh(kmFaceGeo, kmFaceMat);
      faceB.position.set(0, 0.72, -0.095);
      faceB.rotation.y = Math.PI;
      g.add(block, faceF, faceB);
      alignObjectToSpline(g, sampleSpline(spline, d), kmLat, 0, true);
      rg.add(g);
    }

    // Lightweight instanced hectometer marker stakes every 200m (great sense of speed)
    const hmMax = Math.floor(route.lengthM / 200) + 1;
    const hmInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.52, 0.08), kmStoneMat, hmMax);
    const dummy = new THREE.Object3D();
    let hmIdx = 0;
    for (let d = 200; d < route.lengthM - 100 && hmIdx < hmMax; d += 200) {
      if (d % 1000 === 0 || isInTunnel(route, d)) continue;
      if (route.stations.some(st => Math.abs(st.distM - d) < 110)) continue;
      alignObjectToSpline(dummy, sampleSpline(spline, d), 2.25, 0.25, true);
      dummy.updateMatrix();
      hmInst.setMatrixAt(hmIdx++, dummy.matrix);
    }
    hmInst.count = hmIdx;
    rg.add(hmInst);

    // Block Signals
    for (const sig of signals) {
      const g = new THREE.Group();
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 5.2, 8), postMat); mast.position.y = 2.6;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.75, 0.45), housingMat); head.position.set(0, 5.1, 0);
      g.add(mast, head);
      const makeLens = (yOff, hex) => {
        const mat = new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.08 });
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 10), mat); m.position.set(0, 5.1 + yOff, 0.22);
        g.add(m); return mat;
      };
      const redMat = makeLens(0.5, 0xef4444);
      const yelMat = makeLens(0.0, 0xf59e0b);
      const grnMat = makeLens(-0.5, 0x10b981);
      alignObjectToSpline(g, sampleSpline(spline, sig.distM), 2.75, 0, true);
      rg.add(g);
      this.signalMeshes.push({ sig, redMat, yelMat, grnMat });
    }
  }

  buildSceneryProps(rg, route, spline) {
    const dummy = new THREE.Object3D();

    if (route.scenery === 'urban') {
      this.buildingMat = new THREE.MeshStandardMaterial({ map: this.texBuildingDay, roughness: 0.68, metalness: 0.2 });
      const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.buildingMat, 540);
      inst.receiveShadow = true;
      let idx = 0;
      for (let d = 40; d < route.lengthM && idx < 538; d += 50) {
        if (isOnBridge(route, d)) continue;
        if (route.stations.some(st => Math.abs(st.distM - d) < 120)) continue;
        const s = sampleSpline(spline, d);
        for (const side of [-1, 1]) {
          const w = 10 + ((d * 13 + (side > 0 ? 7 : 0)) % 14);
          const h = 12 + ((d * 29 + (side > 0 ? 19 : 3)) % 38);
          const depth = 10 + ((d * 17) % 12);
          const lat = side > 0 ? (15 + w * 0.5 + ((d * 11) % 24)) : (ADJ_OFFSET - 15 - w * 0.5 - ((d * 7) % 24));
          alignObjectToSpline(dummy, s, lat, h * 0.5 - 0.5);
          dummy.scale.set(w, h, depth); dummy.updateMatrix();
          inst.setMatrixAt(idx++, dummy.matrix);
        }
      }
      inst.count = idx; rg.add(inst);
    } else {
      // Multi-tier realistic tropical trees (trunks + dark base canopy + sunlit top canopy)
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x543824, roughness: 0.95 });
      const crownMat1 = new THREE.MeshStandardMaterial({ color: 0x225426, roughness: 0.88, flatShading: true });
      const crownMat2 = new THREE.MeshStandardMaterial({ color: 0x36752e, roughness: 0.85, flatShading: true });
      const maxTrees = 900;
      const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.36, 3.8, 6), trunkMat, maxTrees);
      const crowns1 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.6, 1), crownMat1, maxTrees);
      const crowns2 = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.9, 1), crownMat2, maxTrees);

      let idx = 0;
      const spacing = route.id === 'nusantara' ? 56 : 34;
      for (let d = 40; d < route.lengthM && idx < maxTrees - 2; d += spacing) {
        if (isOnBridge(route, d) || isInTunnel(route, d)) continue;
        if (route.stations.some(st => Math.abs(st.distM - d) < 115)) continue;
        const s = sampleSpline(spline, d);
        for (const side of [-1, 1]) {
          const rand = Math.abs(Math.sin(d * 0.13 + side * 4.1));
          const lat = side > 0 ? (10 + rand * 45) : (ADJ_OFFSET - 10 - rand * 45);
          const sc = 0.8 + rand * 1.05;
          const hillY = route.scenery === 'mountain' && Math.abs(lat) > 14
            ? (Math.abs(lat) - 14) * 0.14
            : route.scenery === 'rural' && Math.abs(lat) > 22
              ? (Math.abs(lat) - 22) * 0.05
              : -0.4;
          const bx = s.x + s.rx * lat, by = s.y + hillY, bz = s.z + s.rz * lat;

          dummy.position.set(bx, by + 1.8 * sc, bz);
          dummy.rotation.set(0, rand * Math.PI * 2, 0);
          dummy.scale.setScalar(sc); dummy.updateMatrix();
          trunks.setMatrixAt(idx, dummy.matrix);

          dummy.position.set(bx, by + 4.3 * sc, bz);
          dummy.scale.set(sc * 1.1, sc * 0.95, sc * 1.1); dummy.updateMatrix();
          crowns1.setMatrixAt(idx, dummy.matrix);

          dummy.position.set(bx + 0.5 * sc, by + 5.7 * sc, bz - 0.4 * sc);
          dummy.scale.set(sc * 0.85, sc * 0.85, sc * 0.85); dummy.updateMatrix();
          crowns2.setMatrixAt(idx, dummy.matrix);
          idx++;
        }
      }
      trunks.count = idx; crowns1.count = idx; crowns2.count = idx;
      rg.add(trunks, crowns1, crowns2);
    }
  }

  // ==========================================================================
  // DETAILED 3D BOGIE BUILDER (SIDE-FRAMES + COIL SPRINGS + ROTATING WHEELSETS)
  // ==========================================================================
  buildBogie(wheelSteel, darkMat, springMat, axleOffsets, sharedGeos) {
    const bogie = new THREE.Group();
    const minZ = Math.min(...axleOffsets);
    const maxZ = Math.max(...axleOffsets);
    const frameLen = (maxZ - minZ) + 1.15;
    const midZ = (minZ + maxZ) * 0.5;

    // Left & right bogie side-frames
    const sideFrameGeo = new THREE.BoxGeometry(0.18, 0.34, frameLen);
    for (const sx of [-0.94, 0.94]) {
      const frame = new THREE.Mesh(sideFrameGeo, darkMat);
      frame.position.set(sx, 0.58, midZ);
      bogie.add(frame);

      // Secondary suspension helical coil springs (2 stacked pairs per side)
      for (const spz of [midZ - 0.34, midZ + 0.34]) {
        for (let ring = 0; ring < 3; ring++) {
          const coil = new THREE.Mesh(sharedGeos.springRing, springMat);
          coil.rotation.x = Math.PI / 2;
          coil.position.set(sx * 0.98, 0.58 + ring * 0.11, spz);
          bogie.add(coil);
        }
      }
    }

    // Center bolster crossbeam
    const bolster = new THREE.Mesh(sharedGeos.bolster, darkMat);
    bolster.position.set(0, 0.66, midZ);
    bogie.add(bolster);

    // Flanged rotating wheelsets + axlebox caps
    for (const az of axleOffsets) {
      const ws = new THREE.Group();
      ws.position.set(0, 0.54, az);

      const axle = new THREE.Mesh(sharedGeos.axle, darkMat);
      const discL = new THREE.Mesh(sharedGeos.wheelDisc, wheelSteel);
      discL.position.x = -GAUGE_HALF;
      const discR = new THREE.Mesh(sharedGeos.wheelDisc, wheelSteel);
      discR.position.x = GAUGE_HALF;
      const flangeL = new THREE.Mesh(sharedGeos.wheelFlange, wheelSteel);
      flangeL.position.x = -(GAUGE_HALF - 0.06);
      const flangeR = new THREE.Mesh(sharedGeos.wheelFlange, wheelSteel);
      flangeR.position.x = (GAUGE_HALF - 0.06);

      ws.add(axle, discL, discR, flangeL, flangeR);
      bogie.add(ws);
      this.wheelMeshes.push(ws);

      // Exterior journal axleboxes
      for (const sx of [-1.02, 1.02]) {
        const ab = new THREE.Mesh(sharedGeos.axleBox, darkMat);
        ab.position.set(sx, 0.54, az);
        bogie.add(ab);
      }
    }

    return bogie;
  }

  // ==========================================================================
  // HIGH-DETAIL 3D LOCOMOTIVE (INCL. CC201), BOGIES, COUPLERS, ANIMATED DOORS
  // ==========================================================================
  buildPlayerTrain(tr) {
    const tg = new THREE.Group();
    this.trainGroup = tg;
    this.scene.add(tg);

    const paintMat = new THREE.MeshPhysicalMaterial({
      color: tr.colorBody,
      metalness: tr.id === 'krl205' ? 0.72 : 0.28,
      roughness: tr.id === 'whoosh' ? 0.14 : 0.28,
      clearcoat: 0.88,
      clearcoatRoughness: 0.14
    });
    const stripeMat = new THREE.MeshStandardMaterial({ color: tr.colorStripe, metalness: 0.22, roughness: 0.32 });
    const stripe2Mat = new THREE.MeshStandardMaterial({ color: tr.colorStripe2, metalness: 0.28, roughness: 0.32 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a2230, metalness: 0.6, roughness: 0.48 });
    const gangwayMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88, metalness: 0.1 });
    const wheelSteel = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.88, roughness: 0.26 });
    const springMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.28 });
    const handrailMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.4, roughness: 0.35 });
    const grilleMat = new THREE.MeshStandardMaterial({ map: this.texLocoGrille, metalness: 0.6, roughness: 0.42 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x08101c, metalness: 0.15, roughness: 0.06, clearcoat: 1.0 });
    const insulatorMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4 });

    this.coachWindowMat = new THREE.MeshStandardMaterial({
      color: 0x152238, metalness: 0.25, roughness: 0.12, emissive: 0x000000, emissiveIntensity: 0
    });
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 3.2 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2222, emissive: 0xff1111, emissiveIntensity: 4.2 });
    this.tailLightMats.push(tailMat);

    // Shared bogie geometries for efficiency
    const sharedBogieGeos = {
      axle: (() => { const g = new THREE.CylinderGeometry(0.08, 0.08, 1.56, 10); g.rotateZ(Math.PI / 2); return g; })(),
      wheelDisc: (() => { const g = new THREE.CylinderGeometry(0.47, 0.47, 0.12, 16); g.rotateZ(Math.PI / 2); return g; })(),
      wheelFlange: (() => { const g = new THREE.CylinderGeometry(0.52, 0.52, 0.035, 16); g.rotateZ(Math.PI / 2); return g; })(),
      springRing: new THREE.TorusGeometry(0.11, 0.028, 6, 12),
      bolster: new THREE.BoxGeometry(1.9, 0.24, 0.55),
      axleBox: new THREE.BoxGeometry(0.18, 0.24, 0.24)
    };
    const couplerGeo = new THREE.BoxGeometry(0.34, 0.24, 0.85);
    const hoseGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.62, 6);

    // Container for lead loco (allows hot-swapping custom .glb!)
    const locoRoot = new THREE.Group();
    const builtInLoco = new THREE.Group();
    const bodyLen = tr.id === 'whoosh' ? 15.5 : 17.6;

    if (tr.id === 'cc201') {
      // ======================================================================
      // 5TH LOCOMOTIVE: CLASSIC HERITAGE CC201 (GE U18C BOXY HOOD DIESEL)
      // Cream / Red / Blue stripes, short nose, boxy cab, long narrow hood,
      // side walkways & handrails, twin lower headlights + upper brow lamp!
      // ======================================================================
      const deckLen = 17.8;
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.64, deckLen), darkMat);
      chassis.position.y = 0.78;
      builtInLoco.add(chassis);

      // Walkway skirt stripe along frame
      const frameStripe = new THREE.Mesh(new THREE.BoxGeometry(2.98, 0.2, deckLen + 0.04), stripe2Mat);
      frameStripe.position.y = 1.16;
      builtInLoco.add(frameStripe);

      // Main Boxy Heritage Cab (forward-middle section)
      const cabBox = new THREE.Mesh(new THREE.BoxGeometry(2.9, 2.75, 3.9), paintMat);
      cabBox.position.set(0, 2.52, 4.1);
      cabBox.castShadow = true; cabBox.receiveShadow = true;
      const cabStripe1 = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.42, 3.94), stripeMat);
      cabStripe1.position.set(0, 1.82, 4.1);
      const cabStripe2 = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.22, 3.94), stripe2Mat);
      cabStripe2.position.set(0, 1.48, 4.1);
      const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.22, 4.35), stripeMat);
      cabRoof.position.set(0, 3.96, 4.2);
      builtInLoco.add(cabBox, cabStripe1, cabStripe2, cabRoof);

      // Twin Front Cab Windshields + Side Windows
      for (const wx of [-0.66, 0.66]) {
        const fw = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.78, 0.14), glassMat);
        fw.position.set(wx, 3.22, 6.04);
        builtInLoco.add(fw);
      }
      const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.72, 1.85), glassMat);
      sideWin.position.set(0, 3.16, 4.25);
      builtInLoco.add(sideWin);

      // Short Front Hood (sloped slightly downward for classic GE U18C profile)
      const shortHood = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.62, 2.65), paintMat);
      shortHood.position.set(0, 1.98, 7.28);
      shortHood.castShadow = true;
      const shRed = new THREE.Mesh(new THREE.BoxGeometry(2.31, 0.46, 2.7), stripeMat);
      shRed.position.set(0, 1.82, 7.28);
      const shBlue = new THREE.Mesh(new THREE.BoxGeometry(2.31, 0.22, 2.7), stripe2Mat);
      shBlue.position.set(0, 1.48, 7.28);
      builtInLoco.add(shortHood, shRed, shBlue);

      // Long Narrower Rear Diesel Hood (exposing side walkways!)
      const longHood = new THREE.Mesh(new THREE.BoxGeometry(2.04, 2.38, 10.6), paintMat);
      longHood.position.set(0, 2.36, -3.1);
      longHood.castShadow = true; longHood.receiveShadow = true;
      const lhRed = new THREE.Mesh(new THREE.BoxGeometry(2.09, 0.42, 10.64), stripeMat);
      lhRed.position.set(0, 1.82, -3.1);
      const lhBlue = new THREE.Mesh(new THREE.BoxGeometry(2.09, 0.22, 10.64), stripe2Mat);
      lhBlue.position.set(0, 1.48, -3.1);
      builtInLoco.add(longHood, lhRed, lhBlue);

      // Louvered Diesel Radiator Grilles on both sides of long hood
      const grilleL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.15, 4.8), grilleMat);
      grilleL.position.set(-1.04, 2.68, -4.4);
      const grilleR = grilleL.clone();
      grilleR.position.x = 1.04;
      builtInLoco.add(grilleL, grilleR);

      // Dynamic Brake Blister + Twin Exhaust Stacks + Roof Horn
      const dynBlister = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.48, 3.2), stripeMat);
      dynBlister.position.set(0, 3.72, -1.6);
      const stack1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.45, 10), darkMat);
      stack1.position.set(0, 4.02, -1.4);
      const stack2 = stack1.clone();
      stack2.position.z = -3.8;
      builtInLoco.add(dynBlister, stack1, stack2);

      for (const hx of [-0.18, 0.18]) {
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.03, 0.52, 8), wheelSteel);
        horn.rotation.x = Math.PI / 2;
        horn.position.set(hx, 4.15, 5.15);
        builtInLoco.add(horn);
      }

      // Classic Side Walkway Safety Handrails
      for (const sx of [-1.42, 1.42]) {
        const topRail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 11.2, 6), handrailMat);
        topRail.rotation.x = Math.PI / 2;
        topRail.position.set(sx, 2.02, -3.0);
        builtInLoco.add(topRail);
        for (let rz = -8.2; rz <= 2.2; rz += 2.0) {
          const stanchion = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.92, 6), handrailMat);
          stanchion.position.set(sx, 1.56, rz);
          builtInLoco.add(stanchion);
        }
      }

      // Classic Red Cowcatcher / Pilot Plow
      const pilot = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.48, 0.68, 4), stripeMat);
      pilot.rotation.y = Math.PI / 4;
      pilot.position.set(0, 0.56, deckLen * 0.5 + 0.35);
      builtInLoco.add(pilot);

      // Upper Cab Brow Marker Lamp
      const upperLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 12), lampMat);
      upperLamp.rotation.x = Math.PI / 2;
      upperLamp.position.set(0, 3.84, 6.26);
      builtInLoco.add(upperLamp);
    } else {
      // ======================================================================
      // CC206 / CC205 / KRL-205 / WHOOSH HIGH-DETAIL BUILT-IN LOCOMOTIVES
      // ======================================================================
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.96, 3.0, bodyLen), paintMat);
      body.position.y = 2.48; body.castShadow = true; body.receiveShadow = true;
      builtInLoco.add(body);

      if (tr.id === 'whoosh') {
        const noseGeo = new THREE.ConeGeometry(1.66, 5.4, 20);
        noseGeo.rotateX(Math.PI / 2); noseGeo.scale(0.92, 0.85, 1);
        const nose = new THREE.Mesh(noseGeo, paintMat);
        nose.position.set(0, 2.08, bodyLen * 0.5 + 2.45); nose.castShadow = true;
        builtInLoco.add(nose);
      } else {
        const hood = new THREE.Mesh(new THREE.BoxGeometry(2.88, 1.5, 1.3), stripeMat);
        hood.position.set(0, 1.78, bodyLen * 0.5 + 0.6);
        const pilot = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 0.65, 4), darkMat);
        pilot.rotation.y = Math.PI / 4;
        pilot.position.set(0, 0.55, bodyLen * 0.5 + 1.15);
        builtInLoco.add(hood, pilot);
      }

      const s1 = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.44, bodyLen + 0.05), stripeMat); s1.position.y = 1.66;
      const s2 = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.22, bodyLen + 0.05), stripe2Mat); s2.position.y = 1.32;
      const ws = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.96, 0.14), glassMat); ws.position.set(0, 3.12, bodyLen * 0.5 + 0.05);
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.68, bodyLen + 0.9), darkMat); chassis.position.y = 0.74;
      builtInLoco.add(s1, s2, ws, chassis);

      // Diesel Side Radiator Grilles & Exhaust Stack
      if (tr.motorType === 'diesel') {
        for (const sx of [-1.49, 1.49]) {
          const gr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.05, 5.6), grilleMat);
          gr.position.set(sx, 2.86, -1.6);
          builtInLoco.add(gr);
        }
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.42, 10), darkMat);
        stack.position.set(0, 4.32, tr.id === 'cc205' ? -0.6 : -1.8);
        builtInLoco.add(stack);
      }

      // Rooftop HVAC & Radiator Pod + Horn Trumpets
      const roofPod = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.36, 7.8), darkMat); roofPod.position.set(0, 4.14, -1.2);
      builtInLoco.add(roofPod);
      for (const hx of [-0.24, 0.0, 0.24]) {
        const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.03, 0.5, 8), wheelSteel);
        horn.rotation.x = Math.PI / 2;
        horn.position.set(hx, 4.18, bodyLen * 0.5 - 2.2);
        builtInLoco.add(horn);
      }

      // Detailed Single-Arm Z-Pantograph for Electric Trains (KRL-205 & Whoosh)
      if (tr.motorType !== 'diesel') {
        const pGroup = new THREE.Group();
        pGroup.position.set(0, 4.02, -3.2);
        for (const ix of [-0.55, 0.55]) {
          const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.26, 8), insulatorMat);
          ins.position.set(ix, 0.12, 0);
          pGroup.add(ins);
        }
        const baseFrame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.1, 0.8), darkMat);
        baseFrame.position.y = 0.24;
        const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.95, 0.1), wheelSteel);
        lowerArm.position.set(0, 0.62, -0.35);
        lowerArm.rotation.x = -0.62;
        const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.0, 0.09), wheelSteel);
        upperArm.position.set(0, 1.15, -0.35);
        upperArm.rotation.x = 0.64;
        const panHead = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.07, 0.24), wheelSteel);
        panHead.position.set(0, 1.46, 0);
        pGroup.add(baseFrame, lowerArm, upperArm, panHead);
        builtInLoco.add(pGroup);
      }
    }

    // Detailed Bogies (Co-Co 3-axle for diesels, Bo-Bo 2-axle for electric)
    const locoAxlesA = tr.motorType === 'diesel' ? [-6.0, -4.5, -3.0] : [-5.5, -3.4];
    const locoAxlesB = tr.motorType === 'diesel' ? [3.0, 4.5, 6.0] : [3.4, 5.5];
    builtInLoco.add(
      this.buildBogie(wheelSteel, darkMat, springMat, locoAxlesA, sharedBogieGeos),
      this.buildBogie(wheelSteel, darkMat, springMat, locoAxlesB, sharedBogieGeos)
    );

    // Front & Rear Knuckle Couplers + Air Hoses on Locomotive
    for (const cz of [-(bodyLen * 0.5 + 0.55), bodyLen * 0.5 + (tr.id === 'whoosh' ? 2.4 : 0.9)]) {
      const cpl = new THREE.Mesh(couplerGeo, darkMat);
      cpl.position.set(0, 0.82, cz);
      builtInLoco.add(cpl);
    }

    // Twin Headlights + Volumetric Translucent Light Cones
    const coneGeo = new THREE.ConeGeometry(2.6, 26, 16, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    coneGeo.translate(0, 0, 13);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xfff4cc, transparent: true, opacity: 0.0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });
    const hlZ = tr.id === 'whoosh' ? bodyLen * 0.5 + 2.6 : tr.id === 'cc201' ? 8.65 : bodyLen * 0.5 + 1.2;
    const hlX = tr.id === 'cc201' ? 0.68 : 0.85;
    for (const hx of [-hlX, hlX]) {
      const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.16, 12), lampMat);
      hl.rotation.x = Math.PI / 2;
      hl.position.set(hx, 1.62, hlZ);
      builtInLoco.add(hl);

      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.copy(hl.position);
      locoRoot.add(cone);
      this.headlightCones.push(coneMat);
    }

    this.builtInLocoMesh = builtInLoco;
    locoRoot.add(builtInLoco);
    if (this.customLocoMesh) {
      builtInLoco.visible = false;
      locoRoot.add(this.customLocoMesh);
    }

    tg.add(locoRoot);
    this.locoMesh = locoRoot;

    // ========================================================================
    // ARTICULATED TRAILING COACHES (BOGIES, COUPLERS, SLIDING DOORS, TAIL LIGHTS)
    // ========================================================================
    this.coachMeshes = [];
    const carLen = tr.id === 'cc205' ? 13.5 : 17.5;
    this.carSpacing = carLen + 1.1;

    const interiorMat = new THREE.MeshStandardMaterial({
      map: this.texCoachInterior,
      emissiveMap: this.texCoachInterior,
      emissive: 0xffd27d,
      emissiveIntensity: 0.35,
      roughness: 0.8
    });
    this.coachInteriorMats.push(interiorMat);

    for (let i = 0; i < tr.cars; i++) {
      const car = new THREE.Group();
      const isLastCar = (i === tr.cars - 1);

      if (tr.id === 'cc205') {
        const hopper = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.35, carLen), darkMat);
        hopper.position.y = 2.1; hopper.castShadow = true;
        const coal = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.65, carLen - 1.2), new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 0.95 }));
        coal.position.y = 3.35;
        const cStripe = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.28, carLen), stripeMat);
        cStripe.position.y = 1.45;
        car.add(hopper, coal, cStripe);
      } else {
        // Segmented passenger coach body with genuine recessed doorway openings at z = ±5.8m!
        const doorZPos = 5.8;
        const doorW = 1.32;
        const bodyW = 2.92;
        const endSegLen = (carLen * 0.5) - (doorZPos + doorW * 0.5); // ~2.29m
        const midSegLen = (doorZPos - doorW * 0.5) * 2;              // ~10.28m

        // End sections + center passenger cabin section
        const addBodySegment = (segZ, segL, withWindows) => {
          const b = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 2.95, segL), paintMat);
          b.position.set(0, 2.42, segZ);
          b.castShadow = true; b.receiveShadow = true;
          const s = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.05, 0.4, segL + 0.01), stripeMat);
          s.position.set(0, 1.62, segZ);
          const s2 = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.05, 0.18, segL + 0.01), stripe2Mat);
          s2.position.set(0, 1.32, segZ);
          car.add(b, s, s2);
          if (withWindows) {
            const win = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.06, 0.85, segL - 0.6), this.coachWindowMat);
            win.position.set(0, 2.75, segZ);
            car.add(win);
          }
        };

        addBodySegment(0, midSegLen, true);
        addBodySegment(doorZPos + doorW * 0.5 + endSegLen * 0.5, endSegLen, false);
        addBodySegment(-(doorZPos + doorW * 0.5 + endSegLen * 0.5), endSegLen, false);

        // Continuous roof header & lower sill across doorways
        const roofBand = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.02, 0.58, carLen), paintMat);
        roofBand.position.y = 3.62;
        const sillBand = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.02, 0.24, carLen), darkMat);
        sillBand.position.y = 1.06;
        car.add(roofBand, sillBand);

        // Rooftop AC Pod
        const acPod = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.26, 4.2), darkMat);
        acPod.position.set(0, 4.02, 0);
        car.add(acPod);

        // Warm-Lit Vestibule Interiors + Animated Sliding Door Leaves (both sides!)
        const leafLen = doorW * 0.5;
        const leafGeo = new THREE.BoxGeometry(0.08, 2.18, leafLen);
        const leafStripeGeo = new THREE.BoxGeometry(0.095, 0.4, leafLen);
        const leafWinGeo = new THREE.BoxGeometry(0.1, 0.78, leafLen * 0.64);

        for (const dz of [-doorZPos, doorZPos]) {
          // Recessed warm-lit interior vestibule box
          const vestibule = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.28, 2.22, doorW + 0.04), interiorMat);
          vestibule.position.set(0, 2.24, dz);
          car.add(vestibule);

          // Left & right sides of the coach
          for (const sideX of [-1, 1]) {
            const xPos = sideX * (bodyW * 0.5 - 0.02);

            const makeDoorLeaf = (zBase) => {
              const leaf = new THREE.Group();
              const panel = new THREE.Mesh(leafGeo, paintMat);
              const lStr = new THREE.Mesh(leafStripeGeo, stripeMat);
              lStr.position.y = -0.62;
              const lWin = new THREE.Mesh(leafWinGeo, glassMat);
              lWin.position.y = 0.42;
              leaf.add(panel, lStr, lWin);
              leaf.position.set(xPos, 2.24, zBase);
              car.add(leaf);
              return leaf;
            };

            const leftBaseZ = dz - leafLen * 0.5;
            const rightBaseZ = dz + leafLen * 0.5;
            const leftMesh = makeDoorLeaf(leftBaseZ);
            const rightMesh = makeDoorLeaf(rightBaseZ);

            this.coachDoorPairs.push({
              leftMesh,
              rightMesh,
              leftBaseZ,
              rightBaseZ,
              slideDist: 0.58
            });
          }
        }

        // Flexible Accordion Gangway Diaphragm Bellows (front of every coach, rear of non-last coaches)
        const gwFront = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.35, 0.75), gangwayMat);
        gwFront.position.set(0, 2.25, carLen * 0.5 + 0.34);
        car.add(gwFront);
        if (!isLastCar) {
          const gwRear = gwFront.clone();
          gwRear.position.z = -(carLen * 0.5 + 0.34);
          car.add(gwRear);
        }
      }

      // Coach Underframe Chassis
      const cCh = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, carLen), darkMat);
      cCh.position.y = 0.72;
      car.add(cCh);

      // Detailed 2-Axle Bogies with Side-Frames, Coil Springs & Rotating Wheelsets
      const bDist = carLen * 0.33;
      car.add(
        this.buildBogie(wheelSteel, darkMat, springMat, [-bDist - 1.0, -bDist + 1.0], sharedBogieGeos),
        this.buildBogie(wheelSteel, darkMat, springMat, [bDist - 1.0, bDist + 1.0], sharedBogieGeos)
      );

      // Inter-car Couplers & Air Brake Hoses
      for (const cz of [carLen * 0.5 + 0.42, -(carLen * 0.5 + 0.42)]) {
        const cpl = new THREE.Mesh(couplerGeo, darkMat);
        cpl.position.set(0, 0.82, cz);
        const hose = new THREE.Mesh(hoseGeo, gangwayMat);
        hose.position.set(0.32, 0.62, cz);
        hose.rotation.z = 0.25;
        car.add(cpl, hose);
      }

      // Glowing Red Tail Lights on the Final Carriage!
      if (isLastCar) {
        const rearZ = -(carLen * 0.5 + 0.06);
        for (const tx of [-0.95, 0.95]) {
          const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 12), darkMat);
          bezel.rotation.x = Math.PI / 2;
          bezel.position.set(tx, 1.52, rearZ);
          const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 12), tailMat);
          tl.rotation.x = Math.PI / 2;
          tl.position.set(tx, 1.52, rearZ - 0.02);
          car.add(bezel, tl);
        }
        // Upper red end-of-train marker lamp
        const topTail = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), tailMat);
        topTail.position.set(0, 3.42, rearZ - 0.04);
        car.add(topTail);
      }

      tg.add(car);
      this.coachMeshes.push(car);
    }
  }

  async loadCustomLocomotiveFile(file) {
    const model = await this.assets.loadCustomGLB(file, 18.2);
    if (this.customLocoMesh && this.locoMesh) {
      this.locoMesh.remove(this.customLocoMesh);
    }
    this.customLocoMesh = model;
    this.customLocoName = file.name;
    if (this.locoMesh) {
      if (this.builtInLocoMesh) this.builtInLocoMesh.visible = false;
      this.locoMesh.add(model);
    }
    return file.name;
  }

  clearCustomLocomotive() {
    if (this.customLocoMesh && this.locoMesh) {
      this.locoMesh.remove(this.customLocoMesh);
    }
    this.customLocoMesh = null;
    this.customLocoName = null;
    if (this.builtInLocoMesh) this.builtInLocoMesh.visible = true;
  }

  // ==========================================================================
  // UPGRADED 3D CAB COCKPIT: SCULPTED SIDE DESKS, LED LAMPS, REVERSER LEVER,
  // RAINDROP WINDSHIELD CLEARED BY 3D WIPERS & LIVE DASHBOARD DISPLAY
  // ==========================================================================
  buildCabInterior(tr) {
    const cg = new THREE.Group();
    this.cabGroup = cg;
    this.scene.add(cg);

    const deskMat = new THREE.MeshStandardMaterial({ color: 0x1b222e, roughness: 0.62, metalness: 0.28 });
    const sideDeskMat = new THREE.MeshStandardMaterial({ color: 0x131924, roughness: 0.66, metalness: 0.32 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x0b101b, roughness: 0.48, metalness: 0.45 });
    const slotMat = new THREE.MeshStandardMaterial({ color: 0x05070c, roughness: 0.7 });
    const leverMetal = new THREE.MeshStandardMaterial({ color: 0xd8dee9, metalness: 0.9, roughness: 0.16 });

    // Main Sculpted Center Driver Console Desk
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.56, 1.06), deskMat);
    desk.position.set(0, -0.78, -0.95); desk.rotation.x = 0.22;
    const deskHood = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.42), trimMat);
    deskHood.position.set(0, -0.37, -1.04); deskHood.rotation.x = 0.18;
    cg.add(desk, deskHood);

    // Sculpted Angled Side Desks (Left & Right Driver Wing Consoles)
    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 1.25), sideDeskMat);
    leftWing.position.set(-1.26, -0.76, -0.62);
    leftWing.rotation.set(0.12, 0.36, -0.05);
    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.58, 1.25), sideDeskMat);
    rightWing.position.set(1.26, -0.76, -0.62);
    rightWing.rotation.set(0.12, -0.36, 0.05);

    // Side Switch Module & Radio Handset Box on Side Desks
    const radioBox = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.32), trimMat);
    radioBox.position.set(-1.14, -0.44, -0.68);
    radioBox.rotation.y = 0.36;
    const switchBank = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.42), trimMat);
    switchBank.position.set(1.12, -0.46, -0.66);
    switchBank.rotation.y = -0.36;
    cg.add(leftWing, rightWing, radioBox, switchBank);

    // Side Pillars, Top Visor & Grab Handles
    const leftPil = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.85, 0.16), trimMat); leftPil.position.set(-1.26, 0.1, -1.25);
    const rightPil = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.85, 0.16), trimMat); rightPil.position.set(1.26, 0.1, -1.25);
    const topVisor = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.22, 0.36), trimMat); topVisor.position.set(0, 0.92, -1.15);
    cg.add(leftPil, rightPil, topVisor);

    // Side Grab Handles on Pillars
    for (const gx of [-1.14, 1.14]) {
      const grab = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 8), leverMetal);
      grab.position.set(gx, 0.08, -1.18);
      cg.add(grab);
    }

    if (tr.cabStyle === 'classic' || tr.cabStyle === 'freight') {
      const midPil = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.78, 0.08), trimMat);
      midPil.position.set(0, 0.1, -1.28);
      cg.add(midPil);
    }

    // Lever Quadrant Base Helper
    const addLeverBase = (x, z) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.32), trimMat);
      base.position.set(x, -0.5, z);
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.045, 0.25), slotMat);
      slot.position.set(x, -0.495, z);
      cg.add(base, slot);
    };

    // Animated 3D Reverser Lever (F / N / R)
    addLeverBase(-0.84, -0.82);
    this.cabReverserPivot = new THREE.Group();
    this.cabReverserPivot.position.set(-0.84, -0.49, -0.82);
    const rShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 10), leverMetal); rShaft.position.y = 0.09;
    const rKnob = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.035, 0.045), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 }));
    rKnob.position.y = 0.18;
    this.cabReverserPivot.add(rShaft, rKnob);
    cg.add(this.cabReverserPivot);

    // Animated 3D Throttle Lever
    addLeverBase(-0.56, -0.82);
    this.cabThrottlePivot = new THREE.Group();
    this.cabThrottlePivot.position.set(-0.56, -0.49, -0.82);
    const tShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 10), leverMetal); tShaft.position.y = 0.12;
    const tKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 }));
    tKnob.rotation.z = Math.PI / 2; tKnob.position.y = 0.24;
    this.cabThrottlePivot.add(tShaft, tKnob);
    cg.add(this.cabThrottlePivot);

    // Animated 3D Air Brake Lever
    addLeverBase(0.56, -0.82);
    this.cabBrakePivot = new THREE.Group();
    this.cabBrakePivot.position.set(0.56, -0.49, -0.82);
    const bShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.24, 10), leverMetal); bShaft.position.y = 0.12;
    const bKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 }));
    bKnob.rotation.z = Math.PI / 2; bKnob.position.y = 0.24;
    this.cabBrakePivot.add(bShaft, bKnob);
    cg.add(this.cabBrakePivot);

    // Illuminated 3D LED Status Lamps Panel (SIFA amber, Wheel Slip orange, E-Brake red, Doors green, High-Beam blue)
    const ledPanel = new THREE.Group();
    ledPanel.position.set(0, -0.34, -0.97);
    ledPanel.rotation.x = -0.58;
    const ledStripBg = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.095, 0.025), trimMat);
    ledPanel.add(ledStripBg);

    const legendPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.042),
      new THREE.MeshBasicMaterial({ map: this.texCabLegend })
    );
    legendPlane.position.set(0, -0.022, 0.015);
    ledPanel.add(legendPlane);

    const ledSpecs = [
      { key: 'sifa', hex: 0xf59e0b },
      { key: 'slip', hex: 0xf97316 },
      { key: 'ebrake', hex: 0xef4444 },
      { key: 'doors', hex: 0x10b981 },
      { key: 'highbeam', hex: 0x3b82f6 }
    ];
    this.cabLedMats = {};
    const ledGeo = new THREE.SphereGeometry(0.016, 10, 10);
    const ledBezelGeo = new THREE.CylinderGeometry(0.021, 0.021, 0.012, 10);
    ledBezelGeo.rotateX(Math.PI / 2);

    ledSpecs.forEach((spec, idx) => {
      const lx = -0.248 + idx * 0.124;
      const bezel = new THREE.Mesh(ledBezelGeo, slotMat);
      bezel.position.set(lx, 0.022, 0.014);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.hex,
        emissive: spec.hex,
        emissiveIntensity: 0.08,
        roughness: 0.2
      });
      const bulb = new THREE.Mesh(ledGeo, mat);
      bulb.position.set(lx, 0.022, 0.019);
      ledPanel.add(bezel, bulb);
      this.cabLedMats[spec.key] = mat;
    });
    cg.add(ledPanel);

    // LIVE 3D INSTRUMENT CLUSTER DISPLAY (Upgraded Speed, Limit, Signal, Brake BAR, Fuel/Energy %, Passengers)
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.04), trimMat);
    bezel.position.set(0, -0.49, -0.88); bezel.rotation.x = -0.68;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.62, 0.30),
      new THREE.MeshBasicMaterial({ map: this.cabScreenTex })
    );
    screen.position.set(0, -0.474, -0.865); screen.rotation.x = -0.68;
    cg.add(bezel, screen);

    // Translucent Windshield Glass Plane (shows subtle glass tint + dynamic raindrop streaks cleared by wipers)
    this.windshieldMat = new THREE.MeshBasicMaterial({
      map: this.windshieldTex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false
    });
    const windshieldMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 1.38), this.windshieldMat);
    windshieldMesh.position.set(0, 0.18, -1.29);
    windshieldMesh.renderOrder = 4;
    cg.add(windshieldMesh);
    this.clearWindshieldCanvas(false);

    // 3D Windshield Wipers
    this.cabWipers = [];
    const wiperMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.4 });
    for (const wx of [-0.46, 0.46]) {
      const wp = new THREE.Group(); wp.position.set(wx, -0.46, -1.32);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.88, 0.02), wiperMat); blade.position.y = 0.44;
      wp.add(blade); cg.add(wp);
      this.cabWipers.push(wp);
    }

    const cabLight = new THREE.PointLight(0x93c5fd, 0.38, 3.4);
    cabLight.position.set(0, 0.4, -0.5);
    cg.add(cabLight);
  }

  clearWindshieldCanvas(isRain) {
    const ctx = this.windshieldCtx;
    ctx.clearRect(0, 0, 512, 256);
    // Subtle translucent glass glare tint along top edge
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, isRain ? 'rgba(148,184,218,0.16)' : 'rgba(186,216,245,0.09)');
    g.addColorStop(0.25, 'rgba(186,216,245,0.02)');
    g.addColorStop(1, 'rgba(15,23,42,0.03)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);
    this.windshieldTex.needsUpdate = true;
  }

  updateCabWindshield(sim, dt, wAng) {
    const isRain = (sim.weather === 'rain' && !sim.inTunnel);
    if (!isRain) {
      if (this.windshieldDrops.length > 0) {
        this.windshieldDrops = [];
        this.clearWindshieldCanvas(false);
      }
      this.prevWiperAng = wAng;
      return;
    }

    this.windshieldAccum += dt;
    if (this.windshieldAccum < 0.04) return;
    const stepDt = this.windshieldAccum;
    this.windshieldAccum = 0;

    // Spawn new raindrops across the windshield
    const spawnCount = Math.min(10, Math.floor(4 + Math.abs(sim.speedKmh || 0) * 0.04));
    for (let k = 0; k < spawnCount && this.windshieldDrops.length < 185; k++) {
      this.windshieldDrops.push({
        x: Math.random() * 512,
        y: Math.random() * 210,
        r: 1.5 + Math.random() * 2.8,
        vy: 18 + Math.random() * 42 + Math.abs(sim.speedKmh || 0) * 0.35,
        len: 4 + Math.random() * 14
      });
    }

    // Wiper pivot coordinates mapped from 3D (-0.46, +0.46) onto 512x256 canvas
    const pivots = [160, 352];
    const pivotY = 250;
    const minAng = Math.min(this.prevWiperAng, wAng) - 0.06;
    const maxAng = Math.max(this.prevWiperAng, wAng) + 0.06;
    const wipeActive = Boolean(sim.wipersOn);

    // Update & filter raindrops (cleared whenever swept by either 3D wiper blade!)
    const kept = [];
    for (let i = 0; i < this.windshieldDrops.length; i++) {
      const d = this.windshieldDrops[i];
      d.y += d.vy * stepDt;
      d.x += (Math.random() - 0.5) * 4 * stepDt;
      if (d.y > 260) continue;

      let wiped = false;
      if (wipeActive) {
        for (const px of pivots) {
          const dx = d.x - px;
          const dy = pivotY - d.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 14 && dist < 178) {
            // Note: 3D wiper rotation.z positive rotates left (-X), negative rotates right (+X)
            const dropAng = Math.atan2(-dx, dy);
            if (dropAng >= minAng && dropAng <= maxAng) {
              wiped = true;
              break;
            }
          }
        }
      }
      if (!wiped) kept.push(d);
    }
    this.windshieldDrops = kept;
    this.prevWiperAng = wAng;

    // Redraw translucent glass + raindrop streaks
    const ctx = this.windshieldCtx;
    ctx.clearRect(0, 0, 512, 256);

    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(148,184,218,0.16)');
    g.addColorStop(0.5, 'rgba(186,216,245,0.04)');
    g.addColorStop(1, 'rgba(15,23,42,0.06)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle faint wiper arc moisture rim
    if (wipeActive) {
      ctx.strokeStyle = 'rgba(203,213,225,0.14)';
      ctx.lineWidth = 2;
      for (const px of pivots) {
        ctx.beginPath();
        ctx.arc(px, pivotY, 174, -Math.PI * 0.5 - 0.72, -Math.PI * 0.5 + 0.72);
        ctx.stroke();
      }
    }

    // Draw raindrop streaks & beads
    ctx.strokeStyle = 'rgba(219,234,254,0.34)';
    ctx.fillStyle = 'rgba(226,240,255,0.52)';
    for (let i = 0; i < kept.length; i++) {
      const d = kept[i];
      ctx.lineWidth = Math.max(1, d.r * 0.55);
      ctx.beginPath();
      ctx.moveTo(d.x, d.y - d.len);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    this.windshieldTex.needsUpdate = true;
  }

  updateLiveCabScreen(sim) {
    const c = this.cabScreenCtx;
    const W = 640, H = 320;
    c.fillStyle = '#060c18';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#1e3a5f';
    c.lineWidth = 4;
    c.strokeRect(4, 4, W - 8, H - 8);

    // Top Header Bar
    c.fillStyle = '#0f1c33';
    c.fillRect(8, 8, W - 16, 36);
    c.fillStyle = '#94a3b8';
    c.font = '800 18px ui-monospace, monospace';
    c.textAlign = 'left';
    const trCode = (sim.train && sim.train.code) ? sim.train.code : 'LOCO';
    const revStr = sim.reverser > 0 ? 'F' : sim.reverser < 0 ? 'R' : 'N';
    c.fillText(`${trCode}  •  REV [${revStr}]`, 20, 32);

    // Passenger count or Freight tonnage on top-right
    c.textAlign = 'right';
    const isFreight = sim.train && sim.train.id === 'cc205';
    const paxVal = sim.passengers !== undefined ? Math.round(sim.passengers) : 0;
    c.fillStyle = isFreight ? '#fbbf24' : '#34d399';
    c.fillText(isFreight ? `KARGO ${sim.train.massTons}t` : `PNP: ${paxVal}`, W - 20, 32);

    // Left Panel: Large Speed + Speed Limit
    const overspeed = sim.speedKmh > sim.currentLimit + 3;
    c.fillStyle = overspeed ? '#ef4444' : '#38bdf8';
    c.font = '900 94px ui-monospace, monospace';
    c.textAlign = 'center';
    c.fillText(String(Math.round(Math.abs(sim.speedKmh || 0))), 160, 152);
    c.fillStyle = '#94a3b8';
    c.font = '800 21px system-ui, sans-serif';
    c.fillText(`KM/J   (MAX ${sim.currentLimit})`, 160, 188);

    // Fuel / Energy % Bar (under Speed)
    const isElectric = sim.train && sim.train.motorType !== 'diesel';
    const fuelPct = Math.max(0, Math.min(100, sim.fuelPct !== undefined ? sim.fuelPct : 100));
    const fuelLabel = isElectric ? `ENERGI ${Math.round(fuelPct)}%` : `BBM ${Math.round(fuelPct)}%`;
    c.textAlign = 'left';
    c.fillStyle = fuelPct < 20 ? '#ef4444' : isElectric ? '#38bdf8' : '#fbbf24';
    c.font = '800 18px ui-monospace, monospace';
    c.fillText(fuelLabel, 26, 224);
    c.fillStyle = '#1e293b';
    c.fillRect(26, 232, 265, 16);
    c.fillStyle = fuelPct < 20 ? '#ef4444' : isElectric ? '#0ea5e9' : '#f59e0b';
    c.fillRect(26, 232, (fuelPct / 100) * 265, 16);

    // Right Panel: Throttle, Brake BAR & Main Res BAR
    c.textAlign = 'left';
    c.fillStyle = '#cbd5e1';
    c.font = '800 20px ui-monospace, monospace';
    c.fillText(`GAS N${sim.throttle}`, 335, 82);
    c.fillStyle = '#1e293b'; c.fillRect(335, 90, 275, 20);
    c.fillStyle = '#2563eb'; c.fillRect(335, 90, ((sim.throttle || 0) / 8) * 275, 20);

    const brakeBar = sim.brakeBar || 0;
    const mainRes = sim.mainResBar !== undefined ? sim.mainResBar : 8.4;
    c.fillStyle = sim.eBrake ? '#f87171' : '#cbd5e1';
    c.fillText(sim.eBrake ? `REM DARURAT (${brakeBar.toFixed(1)} BAR)` : `REM ${brakeBar.toFixed(1)} BAR`, 335, 146);
    c.fillStyle = '#1e293b'; c.fillRect(335, 154, 275, 20);
    c.fillStyle = '#ef4444'; c.fillRect(335, 154, Math.min(1, brakeBar / 5) * 275, 20);

    // Main Reservoir / Dynamic Regen readout
    c.fillStyle = '#94a3b8';
    c.font = '700 18px ui-monospace, monospace';
    const regenStr = isElectric && sim.regenKwh ? `  •  REGEN +${sim.regenKwh.toFixed(1)}kWh` : '';
    c.fillText(`MR ${mainRes.toFixed(1)} BAR${regenStr}`, 335, 204);

    // Active status pills (SIFA / SLIP / DOORS)
    if (sim.sifaAlertActive) {
      c.fillStyle = '#f59e0b';
      c.fillRect(335, 218, 128, 30);
      c.fillStyle = '#0f172a';
      c.font = '900 18px system-ui, sans-serif';
      c.fillText('! SIFA [Q]', 348, 239);
    } else if (sim.wheelSlip) {
      c.fillStyle = '#f97316';
      c.fillRect(335, 218, 145, 30);
      c.fillStyle = '#0f172a';
      c.font = '900 18px system-ui, sans-serif';
      c.fillText('! SLIP [X]', 348, 239);
    } else if (sim.doorsOpen) {
      c.fillStyle = '#10b981';
      c.fillRect(335, 218, 155, 30);
      c.fillStyle = '#052e16';
      c.font = '900 18px system-ui, sans-serif';
      c.fillText('PINTU BUKA', 348, 239);
    }

    // Bottom Status Strip: Signal + Distance + Grade
    c.fillStyle = '#0b1426';
    c.fillRect(8, 264, W - 16, 48);
    const nextSig = sim.signals ? sim.signals.find(s => s.distM > sim.distM - 5) : null;
    const asp = nextSig ? nextSig.aspect : 'GREEN';
    const sigDist = nextSig ? Math.max(0, Math.round(nextSig.distM - sim.distM)) : 0;
    c.fillStyle = asp === 'RED' ? '#ef4444' : asp === 'YELLOW' ? '#f59e0b' : '#10b981';
    c.beginPath(); c.arc(38, 288, 13, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f8fafc';
    c.font = '800 21px system-ui, sans-serif';
    c.textAlign = 'left';
    const sigTxt = asp === 'RED' ? `MERAH (${sigDist}m)` : asp === 'YELLOW' ? `KUNING (${sigDist}m)` : 'AMAN';
    c.fillText(`SINYAL: ${sigTxt}`, 64, 295);

    c.textAlign = 'right';
    c.fillStyle = '#cbd5e1';
    c.fillText(`GRADIEN: ${(sim.currentGrade || 0).toFixed(1)}%`, W - 22, 295);

    this.cabScreenTex.needsUpdate = true;
  }

  buildAiTrains(aiTrains) {
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
    const hlMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef08a, emissiveIntensity: 3.5 });
    for (const ai of aiTrains) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshPhysicalMaterial({ color: ai.colorHex, metalness: 0.35, roughness: 0.3, clearcoat: 0.65 });
      const accMat = new THREE.MeshStandardMaterial({ color: ai.accentHex, roughness: 0.4 });
      for (let c = 0; c < 4; c++) {
        const zOff = -c * 17.5;
        const b = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.0, 16.5), bodyMat); b.position.set(0, 2.4, zOff);
        const st = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.45, 16.5), accMat); st.position.set(0, 1.6, zOff);
        const ch = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.6, 16.5), darkMat); ch.position.set(0, 0.72, zOff);
        g.add(b, st, ch);
      }
      for (const hx of [-0.8, 0.8]) {
        const hl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), hlMat); hl.position.set(hx, 1.7, 8.35);
        g.add(hl);
      }
      this.routeGroup.add(g);
      this.aiMeshes.push({ ai, mesh: g });
    }
  }

  updateAndRender(sim, dt) {
    if (!this.spline || !this.locoMesh) return;
    const sHead = sampleSpline(this.spline, sim.distM);

    // 1. Sliding-Window Sleepers
    const bucket = Math.floor(sim.distM / 20);
    if (bucket !== this.lastSleeperBucket && this.sleeperInst) {
      this.lastSleeperBucket = bucket;
      const dummy = this._tmpDummy;
      const startD = Math.max(-180, bucket * 20 - 80);
      for (let i = 0; i < this.sleeperCount; i++) {
        alignObjectToSpline(dummy, sampleSpline(this.spline, startD + i * 0.95), 0, 0.03);
        dummy.updateMatrix();
        this.sleeperInst.setMatrixAt(i, dummy.matrix);
      }
      this.sleeperInst.instanceMatrix.needsUpdate = true;
    }

    // 2. Position Lead Locomotive + Rotating Bogie Wheelsets + Articulated Carriages
    const shake = Math.sin(sim.elapsedSec * 31) * (sim.cabShake || 0) * 0.016;
    alignObjectToSpline(this.locoMesh, sHead, 0, shake, false);
    this.locoMesh.visible = (sim.camera !== 'cab');

    const dRot = ((sim.speedMs || 0) * dt) / 0.47;
    for (let i = 0; i < this.wheelMeshes.length; i++) {
      this.wheelMeshes[i].rotation.x += dRot;
    }

    for (let i = 0; i < this.coachMeshes.length; i++) {
      alignObjectToSpline(this.coachMeshes[i], sampleSpline(this.spline, sim.distM - (i + 1) * this.carSpacing), 0, 0, false);
    }

    // 2b. Smoothly Animate Sliding Passenger Doors & Warm Interior Illumination
    const targetDoor = sim.doorsOpen ? 1 : 0;
    if (Math.abs(this.doorOpenProgress - targetDoor) > 0.001) {
      this.doorOpenProgress += (targetDoor - this.doorOpenProgress) * Math.min(1, dt * 4.5);
      if (Math.abs(this.doorOpenProgress - targetDoor) < 0.002) this.doorOpenProgress = targetDoor;
      const eased = this.doorOpenProgress * this.doorOpenProgress * (3 - 2 * this.doorOpenProgress);
      for (let i = 0; i < this.coachDoorPairs.length; i++) {
        const pair = this.coachDoorPairs[i];
        pair.leftMesh.position.z = pair.leftBaseZ - pair.slideDist * eased;
        pair.rightMesh.position.z = pair.rightBaseZ + pair.slideDist * eased;
      }
      const glow = 0.35 + eased * 1.65;
      for (let i = 0; i < this.coachInteriorMats.length; i++) {
        this.coachInteriorMats[i].emissiveIntensity = glow;
      }
    }

    // 2c. Update Live Overhead Station Digital Clocks (1Hz)
    this.updateStationClockTexture(sim.elapsedSec || 0);

    // 2d. Update Pooled 3D Particle FX (Diesel Exhaust, Sparks, Pantograph Blue Arcs)
    this.particles.update(sim, sHead, dt);

    // 3. AI Trains
    for (const item of this.aiMeshes) {
      alignObjectToSpline(item.mesh, sampleSpline(this.spline, item.ai.distM), ADJ_OFFSET, 0, true);
    }

    // 4. Signal Emissive Glow (HDR Bloom triggers cleanly!)
    for (const sm of this.signalMeshes) {
      const asp = sm.sig.aspect;
      sm.redMat.emissiveIntensity = asp === 'RED' ? 4.2 : 0.06;
      sm.yelMat.emissiveIntensity = asp === 'YELLOW' ? 4.2 : 0.06;
      sm.grnMat.emissiveIntensity = asp === 'GREEN' ? 3.8 : 0.06;
    }

    // 5. Crossings
    const flashOn = Math.floor(sim.elapsedSec * 5) % 2 === 0;
    for (const cr of this.crossingObjects) {
      const dAhead = cr.distM - sim.distM;
      const closing = dAhead < 550 && dAhead > -65;
      const targetAngle = closing ? 0 : 1.25;
      for (const a of cr.arms) {
        a.pivot.rotation.z += (a.dir * targetAngle - a.pivot.rotation.z) * Math.min(1, dt * 3.5);
      }
      cr.beacons.forEach((b, bi) => {
        b.emissiveIntensity = closing ? ((bi === 0 ? flashOn : !flashOn) ? 4.2 : 0.15) : 0.1;
      });
    }

    // 6. Sun Shadow Frustum & Tunnel Dimming
    this.sunLight.intensity = this.baseSunIntensity * (sim.inTunnel ? 0.04 : 1.0);
    this.hemiLight.intensity = this.baseHemiIntensity * (sim.inTunnel ? 0.18 : 1.0);
    if (this.sunDir) {
      this.sunLight.position.set(sHead.x + this.sunDir.x * 110, sHead.y + Math.max(25, this.sunDir.y * 110), sHead.z + this.sunDir.z * 110);
      this.sunLight.target.position.set(sHead.x, sHead.y, sHead.z);
    }

    // 7. Headlights + Volumetric Cones
    const beamNeeded = (sim.inTunnel || sim.timeOfDay === 'night' || sim.timeOfDay === 'sunset' || sim.weather === 'fog');
    this.headlightSpot.intensity = sim.headlights === 2 ? (beamNeeded ? 210 : 40) : sim.headlights === 1 ? (beamNeeded ? 85 : 18) : 0;
    this.headlightSpot.position.set(sHead.x + sHead.tx * 9.5, sHead.y + 2.3, sHead.z + sHead.tz * 9.5);
    this.headlightSpot.target.position.set(sHead.x + sHead.tx * 72, sHead.y + sHead.ty * 72 + 0.5, sHead.z + sHead.tz * 72);
    const coneOp = (sim.headlights > 0 && beamNeeded) ? (sim.headlights === 2 ? 0.13 : 0.07) : 0.0;
    this.headlightCones.forEach(m => { m.opacity = coneOp; });

    // 8. 4 Cameras + Smooth Free-Look & Zoom + 3D Cockpit Update
    if (this._lastCameraMode !== sim.camera) {
      this._lastCameraMode = sim.camera;
      this.resetCameraLook();
    }
    const lookLerp = Math.min(1, dt * 10);
    this.camYaw += (this.camYawTarget - this.camYaw) * lookLerp;
    this.camPitch += (this.camPitchTarget - this.camPitch) * lookLerp;
    this.camZoom += (this.camZoomTarget - this.camZoom) * lookLerp;

    if (sim.camera === 'cab') {
      // Smooth FOV zoom inside cab (38°..78°)
      const desiredFov = THREE.MathUtils.clamp(this.baseFov + this.camZoom * 20, 38, 78);
      if (Math.abs(this.camera.fov - desiredFov) > 0.05) {
        this.camera.fov = desiredFov;
        this.camera.updateProjectionMatrix();
      }

      // Compute fixed cab orientation along track spline (desk stays fixed to train!)
      this._cabAnchor.position.set(sHead.x + sHead.tx * 8.4, sHead.y + 3.25 + shake, sHead.z + sHead.tz * 8.4);
      const sLook = sampleSpline(this.spline, sim.distM + 55);
      this._cabAnchor.lookAt(sLook.x, sLook.y + 2.45, sLook.z);

      this.cabGroup.visible = true;
      this.cabGroup.position.copy(this._cabAnchor.position);
      this.cabGroup.quaternion.copy(this._cabAnchor.quaternion);

      // Apply free-look offset to the camera ONLY so driver can look around the cockpit!
      this.camera.position.copy(this._cabAnchor.position);
      this._lookEuler.set(this.camPitch, this.camYaw, 0, 'YXZ');
      this._lookQuat.setFromEuler(this._lookEuler);
      this.camera.quaternion.copy(this._cabAnchor.quaternion).multiply(this._lookQuat);

      // Smoothly animate Reverser, Throttle & Brake levers
      const targetThrottle = 0.55 - ((sim.throttle || 0) / 8) * 1.15;
      const targetBrake = 0.55 - (sim.eBrake ? 1 : (sim.brakeCmd || 0) / 100) * 1.15;
      const targetRev = sim.reverser > 0 ? -0.42 : sim.reverser < 0 ? 0.42 : 0.0;
      const levK = Math.min(1, dt * 12);
      this.cabThrottleAngle += (targetThrottle - this.cabThrottleAngle) * levK;
      this.cabBrakeAngle += (targetBrake - this.cabBrakeAngle) * levK;
      this.cabReverserAngle += (targetRev - this.cabReverserAngle) * levK;
      this.cabThrottlePivot.rotation.x = this.cabThrottleAngle;
      this.cabBrakePivot.rotation.x = this.cabBrakeAngle;
      if (this.cabReverserPivot) this.cabReverserPivot.rotation.x = this.cabReverserAngle;

      // Update Illuminated 3D Cab LED Status Lamps
      const sifaBlink = sim.sifaAlertActive && (Math.floor(sim.elapsedSec * 7) % 2 === 0);
      if (this.cabLedMats.sifa) this.cabLedMats.sifa.emissiveIntensity = sifaBlink ? 4.8 : (sim.sifaAlertActive ? 0.9 : 0.06);
      if (this.cabLedMats.slip) this.cabLedMats.slip.emissiveIntensity = sim.wheelSlip ? 4.5 : 0.06;
      if (this.cabLedMats.ebrake) this.cabLedMats.ebrake.emissiveIntensity = sim.eBrake ? 4.8 : 0.06;
      if (this.cabLedMats.doors) this.cabLedMats.doors.emissiveIntensity = sim.doorsOpen ? 4.0 : 0.06;
      if (this.cabLedMats.highbeam) {
        this.cabLedMats.highbeam.emissiveIntensity = sim.headlights === 2 ? 4.2 : sim.headlights === 1 ? 1.1 : 0.05;
      }

      // 3D Windshield Wipers + Raindrop Glass Clearing
      const wAng = sim.wipersOn ? Math.sin(sim.wiperPhase) * 0.72 : -0.68;
      this.cabWipers.forEach(w => { w.rotation.z = wAng; });
      this.updateCabWindshield(sim, dt, wAng);

      const now = performance.now();
      if (now - this.lastCabDraw > 120) {
        this.lastCabDraw = now;
        this.updateLiveCabScreen(sim);
      }
    } else {
      // Restore base FOV in external modes (zoom controls orbit distance instead)
      if (Math.abs(this.camera.fov - this.baseFov) > 0.05) {
        this.camera.fov = this.baseFov;
        this.camera.updateProjectionMatrix();
      }

      this.cabGroup.visible = false;
      const targetPos = this._tmpTargetPos;
      const targetLook = this._tmpTargetLook;
      if (sim.camera === 'chase') {
        const sBack = sampleSpline(this.spline, sim.distM - 24);
        targetPos.set(sBack.x + sBack.rx * 5.2, sBack.y + 7.2, sBack.z + sBack.rz * 5.2);
        targetLook.set(sHead.x + sHead.tx * 16, sHead.y + 2.5, sHead.z + sHead.tz * 16);
      } else if (sim.camera === 'side') {
        const sFront = sampleSpline(this.spline, sim.distM + 22);
        targetPos.set(sFront.x + sFront.rx * 13.5, sFront.y + 3.4, sFront.z + sFront.rz * 13.5);
        targetLook.set(sHead.x - sHead.tx * 8, sHead.y + 2.4, sHead.z - sHead.tz * 8);
      } else {
        const sMid = sampleSpline(this.spline, sim.distM - 36);
        targetPos.set(sMid.x + sMid.rx * 34, sMid.y + 24, sMid.z + sMid.rz * 34);
        targetLook.set(sHead.x + sHead.tx * 12, sHead.y + 2, sHead.z + sHead.tz * 12);
      }

      // Apply smooth Free-Look orbit (yaw/pitch) & Zoom distance multiplier around targetLook
      if (Math.abs(this.camYaw) > 0.0005 || Math.abs(this.camPitch) > 0.0005 || Math.abs(this.camZoom) > 0.0005) {
        const offset = this._tmpOffset.subVectors(targetPos, targetLook);
        const zoomScale = THREE.MathUtils.clamp(Math.pow(1.55, this.camZoom), 0.45, 2.4);
        offset.multiplyScalar(zoomScale);

        // Horizontal orbit yaw around Y
        if (Math.abs(this.camYaw) > 0.0005) {
          const cosY = Math.cos(this.camYaw);
          const sinY = Math.sin(this.camYaw);
          const ox = offset.x, oz = offset.z;
          offset.x = ox * cosY - oz * sinY;
          offset.z = ox * sinY + oz * cosY;
        }
        // Vertical orbit pitch adjustment
        if (Math.abs(this.camPitch) > 0.0005) {
          const horiz = Math.hypot(offset.x, offset.z) || 0.001;
          const curElev = Math.atan2(offset.y, horiz);
          const newElev = THREE.MathUtils.clamp(curElev + this.camPitch, 0.04, 1.38);
          const r = offset.length();
          const newHoriz = Math.cos(newElev) * r;
          offset.x = (offset.x / horiz) * newHoriz;
          offset.z = (offset.z / horiz) * newHoriz;
          offset.y = Math.sin(newElev) * r;
        }

        targetPos.copy(targetLook).add(offset);
        targetPos.y = Math.max(sHead.y + 1.15, targetPos.y);
      }

      if (!this.camInitialized) {
        this.camPosLerp.copy(targetPos); this.camLookLerp.copy(targetLook); this.camInitialized = true;
      } else {
        const k = Math.min(1, dt * 6.5);
        this.camPosLerp.lerp(targetPos, k); this.camLookLerp.lerp(targetLook, k);
      }
      this.camera.position.copy(this.camPosLerp);
      this.camera.lookAt(this.camLookLerp);
    }

    this.sky.position.copy(this.camera.position);

    // 9. 3D Rain
    if (sim.weather === 'rain' && !sim.inTunnel) {
      this.rainSystem.visible = true;
      const arr = this.rainSystem.geometry.attributes.position.array;
      const off = this.rainOffsets;
      const cx = this.camera.position.x, cy = this.camera.position.y, cz = this.camera.position.z;
      const fall = dt * 24;
      for (let i = 0; i < off.length / 3; i++) {
        off[i * 3 + 1] -= fall;
        if (off[i * 3 + 1] < -4) off[i * 3 + 1] = 20;
        const x = cx + off[i * 3], y = cy + off[i * 3 + 1], z = cz + off[i * 3 + 2];
        const b = i * 6;
        arr[b] = x; arr[b + 1] = y; arr[b + 2] = z;
        arr[b + 3] = x - 0.15; arr[b + 4] = y - 1.1; arr[b + 5] = z + (sim.speedMs || 0) * 0.03;
      }
      this.rainSystem.geometry.attributes.position.needsUpdate = true;
    } else {
      this.rainSystem.visible = false;
    }

    // 10. Render with Post-Processing Bloom (or direct renderer on Medium)
    if (this.useBloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  disposeGroup(grp) {
    if (!grp) return;
    this.scene.remove(grp);
    const sharedTextures = new Set([
      this.texPlatform,
      this.texTunnel,
      this.texBuildingDay,
      this.texBuildingNight,
      this.texLocoGrille,
      this.texCoachInterior,
      this.texCabLegend,
      this.cabScreenTex,
      this.stationClockTex,
      this.windshieldTex
    ]);
    grp.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(m => {
          // Dispose per-route/per-station CanvasTextures safely without disposing reusable textures
          if (m.map && !sharedTextures.has(m.map) && m.map.isCanvasTexture) {
            m.map.dispose();
          }
          m.dispose();
        });
      }
    });
  }
}
