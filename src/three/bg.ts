// 3D 深空背景（懒加载）：星空 + 星云 + 片头粒子文字。DPR ≤ 2；页面不可见 / 黑屏时暂停渲染。
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, PerspectiveCamera,
  Points, Scene, ShaderMaterial, Sprite, SpriteMaterial, Vector3, WebGLRenderer, Group,
} from 'three';
import type { BgApi, SceneKey } from '../deck/types';

interface Shot { pos: [number, number, number]; look: [number, number, number]; tint: [string, string] }
const SHOTS: Record<SceneKey, Shot> = {
  intro: { pos: [0, 0, 600], look: [0, 0, 0], tint: ['#1d6fd6', '#6EC8FF'] },
  value: { pos: [80, 40, 560], look: [0, 0, -180], tint: ['#8a6200', '#FFC72C'] },
  loop: { pos: [-120, 20, 520], look: [0, 0, -220], tint: ['#0f6f8a', '#6EC8FF'] },
  need: { pos: [60, -30, 600], look: [0, 0, -120], tint: ['#7a5600', '#FFC72C'] },
  wall: { pos: [0, 60, 520], look: [0, 0, -260], tint: ['#1b4fb0', '#6EC8FF'] },
  map: { pos: [-160, 90, 540], look: [40, 0, -100], tint: ['#123c8a', '#3fa0ff'] },
  A: { pos: [260, -40, 470], look: [120, 0, -320], tint: ['#1d6fd6', '#7FD3FF'] },
  B: { pos: [-260, 70, 460], look: [-120, 20, -320], tint: ['#5b2fc0', '#B58CFF'] },
  C: { pos: [200, 120, 440], look: [60, 40, -340], tint: ['#0f7f78', '#5CF2C8'] },
  D: { pos: [-220, -90, 450], look: [-60, -20, -340], tint: ['#9a3d10', '#FF9F5A'] },
  E: { pos: [120, 40, 420], look: [0, 0, -360], tint: ['#8a6200', '#FFC72C'] },
  paths: { pos: [0, -60, 560], look: [0, 40, -200], tint: ['#1a58c8', '#6EC8FF'] },
  vote: { pos: [0, 30, 640], look: [0, 0, -100], tint: ['#3a2a9a', '#6EC8FF'] },
  route: { pos: [0, 0, 700], look: [0, 0, 0], tint: ['#7a5600', '#FFC72C'] },
  product: { pos: [200, 60, 460], look: [20, 20, -340], tint: ['#0f7f78', '#5CF2C8'] },
  tea: { pos: [0, 40, 620], look: [0, 0, -200], tint: ['#7a5600', '#FFC72C'] },
  diag: { pos: [-80, -20, 540], look: [0, 0, -200], tint: ['#0f6f8a', '#6EC8FF'] },
  pack: { pos: [140, 10, 500], look: [20, 0, -240], tint: ['#8a6200', '#FFC72C'] },
  core: { pos: [0, 90, 600], look: [0, 20, -160], tint: ['#1a58c8', '#FFC72C'] },
};

const STAR_VS = /* glsl */`
attribute float aSize; attribute vec3 aColor; attribute float aPhase;
uniform float uTime; uniform float uPR;
varying vec3 vColor; varying float vA;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  float tw = 0.65 + 0.35*sin(uTime*1.3 + aPhase*6.2831);
  gl_PointSize = aSize * uPR * (320.0 / -mv.z) * tw;
  vColor = aColor; vA = tw;
  gl_Position = projectionMatrix * mv;
}`;
const STAR_FS = /* glsl */`
varying vec3 vColor; varying float vA;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c);
  float a = smoothstep(0.5, 0.0, d); a = a*a;
  gl_FragColor = vec4(vColor, a*vA);
}`;

const INTRO_VS = /* glsl */`
attribute vec3 aStart; attribute vec3 aBurst; attribute float aRand;
uniform float uT; uniform float uPR;
varying float vA; varying float vGold;
float eo(float x){ return 1.0 - pow(1.0 - clamp(x,0.0,1.0), 3.0); }
void main(){
  float a = eo((uT - aRand*0.7) / 2.0);
  vec3 p = mix(aStart, position, a);
  p += vec3(sin(uT*2.0 + aRand*40.0), cos(uT*1.7 + aRand*30.0), 0.0) * 0.8 * a;
  float b = smoothstep(3.7, 6.2, uT + aRand*0.25);
  p = mix(p, aBurst, b*b*(3.0-2.0*b));
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  gl_PointSize = (2.4 + aRand*1.6) * uPR * (600.0 / -mv.z);
  vA = clamp(a*1.2, 0.0, 1.0) * (1.0 - 0.75*smoothstep(5.0, 7.0, uT));
  vGold = smoothstep(1.8, 3.2, uT - aRand*0.5) * (1.0 - b);
  gl_Position = projectionMatrix * mv;
}`;
const INTRO_FS = /* glsl */`
varying float vA; varying float vGold;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  vec3 cyan = vec3(0.43,0.78,1.0); vec3 gold = vec3(1.0,0.78,0.17);
  gl_FragColor = vec4(mix(cyan, gold, vGold) * 1.1, a*vA);
}`;

function glowTexture(): CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  if (g) {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, 'rgba(255,255,255,0.55)'); r.addColorStop(0.35, 'rgba(255,255,255,0.18)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  }
  return new CanvasTexture(c);
}

export function createBackground(canvas: HTMLCanvasElement, opts: { reduced: boolean }): BgApi {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  const pr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(new Color('#060C1C'), 1);
  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 16 / 9, 0.1, 5000);
  camera.position.set(0, 0, 600);

  // ---- 星空 ----
  const N = 5200;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), ph = new Float32Array(N);
  const palette = [new Color('#ffffff'), new Color('#cfe8ff'), new Color('#6EC8FF'), new Color('#FFC72C')];
  for (let i = 0; i < N; i++) {
    const r = 260 + Math.pow(Math.random(), 0.6) * 1500;
    const th = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1;
    const s = Math.sqrt(1 - u * u);
    pos[i * 3] = r * s * Math.cos(th); pos[i * 3 + 1] = r * u * 0.75; pos[i * 3 + 2] = r * s * Math.sin(th) - 300;
    const pick = Math.random();
    const c = palette[pick < 0.55 ? 0 : pick < 0.82 ? 1 : pick < 0.96 ? 2 : 3] ?? palette[0]!;
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    size[i] = 1.2 + Math.pow(Math.random(), 4) * 5;
    ph[i] = Math.random();
  }
  const sg = new BufferGeometry();
  sg.setAttribute('position', new BufferAttribute(pos, 3));
  sg.setAttribute('aColor', new BufferAttribute(col, 3));
  sg.setAttribute('aSize', new BufferAttribute(size, 1));
  sg.setAttribute('aPhase', new BufferAttribute(ph, 1));
  const starMat = new ShaderMaterial({
    vertexShader: STAR_VS, fragmentShader: STAR_FS, transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPR: { value: pr } },
  });
  const stars = new Points(sg, starMat);
  const world = new Group();
  world.add(stars);
  scene.add(world);

  // ---- 星云 ----
  const tex = glowTexture();
  const nebula: { s: Sprite; slot: 0 | 1 }[] = [];
  const nebSpec: [number, number, number, number, 0 | 1][] = [
    [-700, 260, -900, 1900, 0], [760, -220, -1000, 2100, 1], [120, 420, -1300, 1600, 1], [-300, -420, -800, 1400, 0], [0, 0, -1600, 2600, 0],
  ];
  for (const [x, y, z, sc, slot] of nebSpec) {
    const m = new SpriteMaterial({ map: tex, color: new Color('#1d6fd6'), transparent: true, opacity: 0.32, blending: AdditiveBlending, depthWrite: false });
    const s = new Sprite(m); s.position.set(x, y, z); s.scale.set(sc, sc, 1);
    world.add(s); nebula.push({ s, slot });
  }

  // ---- 片头粒子 ----
  let intro: Points | null = null;
  let introMat: ShaderMaterial | null = null;
  let introT0 = -1;

  function buildIntro(): void {
    const W = 1400, H = 280;
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); if (!g) return;
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 210px "NotoSC", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif';
    g.fillText('从会用到就业', W / 2, H / 2 + 6);
    const data = g.getImageData(0, 0, W, H).data;
    const pts: number[] = [];
    const step = 4;
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
      if ((data[(y * W + x) * 4 + 3] ?? 0) > 128) pts.push(x, y);
    }
    const n = pts.length / 2;
    const aspect = camera.aspect;
    const visW = 2 * 600 * Math.tan((55 / 2) * Math.PI / 180) * aspect;
    const scale = Math.min(0.78, (visW * 0.86) / W);
    const p = new Float32Array(n * 3), st = new Float32Array(n * 3), bu = new Float32Array(n * 3), rn = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = ((pts[i * 2] ?? 0) - W / 2) * scale, y = -((pts[i * 2 + 1] ?? 0) - H / 2) * scale;
      p[i * 3] = x; p[i * 3 + 1] = y + 40 * scale; p[i * 3 + 2] = 0;
      const v = new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      st[i * 3] = v.x * 1800; st[i * 3 + 1] = v.y * 1200; st[i * 3 + 2] = v.z * 1200 - 400;
      const d = new Vector3(x, y, 0).normalize().multiplyScalar(0.6).add(new Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)).normalize();
      const r = 300 + Math.random() * 1300;
      bu[i * 3] = d.x * r; bu[i * 3 + 1] = d.y * r * 0.8; bu[i * 3 + 2] = d.z * r - 200;
      rn[i] = Math.random();
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(p, 3));
    geo.setAttribute('aStart', new BufferAttribute(st, 3));
    geo.setAttribute('aBurst', new BufferAttribute(bu, 3));
    geo.setAttribute('aRand', new BufferAttribute(rn, 1));
    introMat = new ShaderMaterial({
      vertexShader: INTRO_VS, fragmentShader: INTRO_FS, transparent: true, depthWrite: false, blending: AdditiveBlending,
      uniforms: { uT: { value: 0 }, uPR: { value: pr } },
    });
    intro = new Points(geo, introMat);
    intro.frustumCulled = false;
    scene.add(intro);
  }

  // ---- 镜头与色调 ----
  let shot: Shot = SHOTS.intro;
  const look = new Vector3(0, 0, 0), lookT = new Vector3(), posT = new Vector3(0, 0, 600);
  const tintA = new Color(shot.tint[0]), tintB = new Color(shot.tint[1]);
  const tA = new Color(), tB = new Color();

  function resize(): void {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  let paused = false, raf = 0, last = performance.now(), time = 0;
  const speed = opts.reduced ? 0.3 : 1;
  function frame(now: number): void {
    raf = 0;
    if (paused || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
    starMat.uniforms.uTime!.value = time;
    world.rotation.y += dt * 0.012 * speed;
    world.rotation.x = Math.sin(time * 0.05) * 0.03;
    posT.set(...shot.pos); lookT.set(...shot.look);
    const k = 1 - Math.exp(-dt * 1.4);
    camera.position.lerp(posT, k); look.lerp(lookT, k); camera.lookAt(look);
    tA.set(shot.tint[0]); tB.set(shot.tint[1]);
    tintA.lerp(tA, k); tintB.lerp(tB, k);
    nebula.forEach(({ s, slot }) => (s.material as SpriteMaterial).color.copy(slot === 0 ? tintA : tintB));
    if (intro && introMat) {
      const t = (now - introT0) / 1000;
      introMat.uniforms.uT!.value = t;
      if (t > 9) { scene.remove(intro); intro.geometry.dispose(); introMat.dispose(); intro = null; introMat = null; }
    }
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  const start = (): void => { if (!raf && !paused && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', start);
  start();

  return {
    setScene(k) { shot = SHOTS[k]; },
    playIntro() {
      const go = (): void => {
        if (intro) { scene.remove(intro); intro.geometry.dispose(); introMat?.dispose(); intro = null; }
        buildIntro(); introT0 = performance.now();
        camera.position.set(0, 0, 640); look.set(0, 0, 0);
      };
      const f = document.fonts;
      if (f && typeof f.load === 'function') void f.load('900 210px "NotoSC"', '从会用到就业').then(go, go);
      else go();
    },
    setPaused(p) { paused = p; if (!p) start(); },
    dispose() {
      cancelAnimationFrame(raf); window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', start);
      sg.dispose(); starMat.dispose(); tex.dispose(); renderer.dispose();
    },
  };
}
