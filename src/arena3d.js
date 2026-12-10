/* KOMPLEK RIBUT — Arena 3D (GLB AR_GangKomplek) via three.js. Loader GLB ringan buatan sendiri (tanpa GLTFLoader). */
import * as THREE from 'three';

const CT = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const NC = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

async function parseGLB(buf) {
  const dv = new DataView(buf); if (dv.getUint32(0, true) !== 0x46546C67) throw new Error('bukan GLB');
  const jl = dv.getUint32(12, true), json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
  const bo = 20 + jl + 8, bin = buf.slice(bo, bo + dv.getUint32(20 + jl, true));
  const acc = i => {
    const a = json.accessors[i], bv = json.bufferViews[a.bufferView], T = CT[a.componentType], n = NC[a.type];
    const off = (bv.byteOffset || 0) + (a.byteOffset || 0), stride = bv.byteStride;
    if (!stride || stride === n * T.BYTES_PER_ELEMENT) return { arr: new T(bin, off, a.count * n), n, norm: a.normalized, T };
    const out = new T(a.count * n), src = new DataView(bin);
    for (let k = 0; k < a.count; k++) for (let c = 0; c < n; c++) out[k * n + c] = T === Float32Array ? src.getFloat32(off + k * stride + c * 4, true) : T === Uint16Array ? src.getUint16(off + k * stride + c * 2, true) : src.getUint8(off + k * stride + c);
    return { arr: out, n, norm: a.normalized, T };
  };
  // tekstur
  const texs = await Promise.all(json.images.map(async im => {
    const bv = json.bufferViews[im.bufferView], blob = new Blob([new Uint8Array(bin, bv.byteOffset || 0, bv.byteLength)], { type: im.mimeType });
    const bmp = await createImageBitmap(blob, { imageOrientation: 'none', premultiplyAlpha: 'none' }); return bmp;
  }));
  const texCache = {};
  const getTex = ti => {
    if (texCache[ti]) return texCache[ti];
    const t = json.textures[ti], s = json.samplers ? json.samplers[t.sampler || 0] : {};
    const tx = new THREE.Texture(texs[t.source]); tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace;
    tx.magFilter = THREE.NearestFilter; tx.minFilter = THREE.NearestMipmapLinearFilter; tx.generateMipmaps = true;
    tx.wrapS = s.wrapS === 33071 ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; tx.wrapT = s.wrapT === 33071 ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    tx.anisotropy = 4; tx.needsUpdate = true; return (texCache[ti] = tx);
  };
  const mats = json.materials.map(m => {
    const pb = m.pbrMetallicRoughness || {}, map = pb.baseColorTexture ? getTex(pb.baseColorTexture.index) : null;
    const unlit = m.extensions && m.extensions.KHR_materials_unlit;
    const o = { map, side: m.doubleSided ? THREE.DoubleSide : THREE.FrontSide, name: m.name };
    if (m.alphaMode === 'MASK') { o.alphaTest = m.alphaCutoff != null ? m.alphaCutoff : .5; }
    const mat = (unlit || m.emissiveFactor) ? new THREE.MeshBasicMaterial(o) : new THREE.MeshLambertMaterial(o);
    if (m.name === 'MAT_sky') mat.fog = false;
    return mat;
  });
  const meshes = json.meshes.map(me => me.primitives.map(pr => {
    const g = new THREE.BufferGeometry(), a = pr.attributes;
    const P = acc(a.POSITION); g.setAttribute('position', new THREE.BufferAttribute(P.arr, 3));
    if (a.NORMAL) { const N = acc(a.NORMAL); g.setAttribute('normal', new THREE.BufferAttribute(N.arr, 3)); } else g.computeVertexNormals();
    if (a.TEXCOORD_0) { const U = acc(a.TEXCOORD_0); g.setAttribute('uv', new THREE.BufferAttribute(U.arr, 2)); }
    let vc = false;
    if (a.COLOR_0) { const C = acc(a.COLOR_0); let arr = C.arr; if (C.T !== Float32Array) { const d = C.T === Uint8Array ? 255 : 65535; arr = Float32Array.from(arr, v => v / d); }
      if (C.n === 4) { const f = new Float32Array(arr.length / 4 * 3); for (let i = 0, j = 0; i < arr.length; i += 4, j += 3) { f[j] = arr[i]; f[j + 1] = arr[i + 1]; f[j + 2] = arr[i + 2]; } arr = f; }
      g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); vc = true; }
    if (pr.indices != null) { const I = acc(pr.indices); g.setIndex(new THREE.BufferAttribute(I.T === Uint8Array ? Uint16Array.from(I.arr) : I.arr, 1)); }
    let mat = mats[pr.material];
    if (vc) { mat = mat.clone(); mat.vertexColors = true; }
    return new THREE.Mesh(g, mat);
  }));
  const nodes = json.nodes.map(n => {
    const o = new THREE.Object3D(); o.name = n.name || ''; o.userData = n.extras || {};
    if (n.matrix) { const m = new THREE.Matrix4().fromArray(n.matrix); m.decompose(o.position, o.quaternion, o.scale); }
    if (n.translation) o.position.fromArray(n.translation); if (n.rotation) o.quaternion.fromArray(n.rotation); if (n.scale) o.scale.fromArray(n.scale);
    if (n.mesh != null) for (const m of meshes[n.mesh]) o.add(m.clone());
    return o;
  });
  json.nodes.forEach((n, i) => (n.children || []).forEach(c => nodes[i].add(nodes[c])));
  const root = new THREE.Group(); for (const s of json.scenes[0].nodes) root.add(nodes[s]);
  return { root, byName: Object.fromEntries(nodes.map(n => [n.name, n])), nodes };
}

export class Arena {
  constructor(canvas) {
    this.canvas = canvas; this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    this.r.setClearColor(0xf4c88a); this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog(0xf2c892, 26, 70);
    this.cam = new THREE.PerspectiveCamera(32, 16 / 9, .5, 200);
    this.amb = new THREE.HemisphereLight(0xdfe6ff, 0xe8b886, 1.05); this.scene.add(this.amb);
    this.sun = new THREE.DirectionalLight(0xffd2a0, 1.15); this.sun.position.set(-10, 14, 12); this.scene.add(this.sun);
    this.camX = 0; this.dist = 17; this.shake = 0; this.t = 0; this.anims = []; this.props = {}; this.w = 1; this.h = 1; this.onSfx = null; this.night = 0;
  }
  async load(url) {
    const buf = await (await fetch(url)).arrayBuffer(); const g = await parseGLB(buf); this.g = g; this.scene.add(g.root);
    g.root.traverse(o => { o.matrixAutoUpdate = true; });
    // sembunyikan node bantu
    for (const n of g.nodes) { if (/^(TRG_|SP_|BND_|CAM_|FX_|LIGHT_|UCX_)/.test(n.name)) n.visible = false; }
    const by = g.byName, W = n => by[n];
    this.trg = g.nodes.filter(n => n.name.startsWith('TRG_')).map(n => ({ name: n.name, x: n.position.x, sx: (n.userData.size || [1])[0] }));
    this.rest = new Map(); const keep = n => { if (n && !this.rest.has(n)) this.rest.set(n, { p: n.position.clone(), q: n.quaternion.clone(), s: n.scale.clone() }); return n; };
    const nodesBy = re => g.nodes.filter(n => re.test(n.name)).map(keep);
    this.pots = nodesBy(/PotBunga_\d+$/); this.cloth = nodesBy(/Jemuran_Kain_\d+$/); this.chairs = nodesBy(/KursiPlastik_Jalan/); this.bikes = nodesBy(/Motor_Parkir_\d+$/);
    this.gates = nodesBy(/Pagar_Gerbang(_Jeruji)?$/); this.trees = nodesBy(/Pohon_Depan|Daun_Pisang/);
    this.bulbs = g.nodes.filter(n => /Bohlam/.test(n.name));
    // kucing ambient
    const c = document.createElement('canvas'); c.width = 128; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#2b2623'; x.strokeStyle = '#0d0b0b'; x.lineWidth = 4;
    x.beginPath(); x.ellipse(60, 58, 34, 20, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.arc(98, 40, 16, 0, 7); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(88, 28); x.lineTo(90, 12); x.lineTo(100, 26); x.fill(); x.moveTo(100, 26); x.lineTo(108, 12); x.lineTo(110, 32); x.fill();
    x.beginPath(); x.moveTo(28, 52); x.quadraticCurveTo(8, 40, 14, 18); x.lineWidth = 8; x.stroke(); x.fillStyle = '#f2c14e'; x.fillRect(95, 36, 4, 4); x.fillRect(104, 36, 4, 4);
    for (const lx of [44, 62, 76]) { x.fillStyle = '#2b2623'; x.fillRect(lx, 66, 8, 22); }
    const ct = new THREE.CanvasTexture(c); ct.colorSpace = THREE.SRGBColorSpace; this.cat = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true })); this.cat.scale.set(.75, .56, 1); this.cat.position.set(-14, 1.78, -3.4); this.scene.add(this.cat); this.catT = 14;
    this.camera(0, 17);
  }
  setSize(w, h, dpr) { this.w = w; this.h = h; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  /** cx: tengah kamera, dist: jarak (zoom) */
  camera(cx, dist) {
    const asp = this.cam.aspect, minD = 11 / (2 * Math.tan(16 * Math.PI / 180) * asp); dist = Math.max(dist, minD);
    this.camX = cx; this.dist = dist; const k = dist / 17;
    const sx = this.shake ? (Math.random() - .5) * this.shake * .5 : 0, sy = this.shake ? (Math.random() - .5) * this.shake * .4 : 0;
    this.cam.position.set(cx + sx, 4 * k + sy, dist); this.cam.lookAt(cx, 2.9 * k, 0); this.cam.updateMatrixWorld(); this.cam.updateProjectionMatrix();
  }
  project(x, y, z) { const v = new THREE.Vector3(x, y, z || 0).project(this.cam); return { x: (v.x * .5 + .5) * this.w, y: (-v.y * .5 + .5) * this.h }; }
  /** piksel per meter pada kedalaman lantai gameplay di posisi x */
  ppm(x) { const a = this.project(x, 0, 0), b = this.project(x, 1, 0); return a.y - b.y; }

  /* reaksi properti interaktif (PRD §5.3) */
  react(x, power, kind) {
    const near = n => Math.abs(n.position.x - x) < 1.9 + power * .4;
    for (const n of this.pots) if (near(n)) { const fall = power >= 3 && Math.random() < .35; this.addAnim(n, 'sway', 1.1, fall ? 'fall' : null); }
    for (const n of this.gates) if (near(n)) this.addAnim(n, 'rattle', .7);
    if (this.cloth.some(near) || Math.abs(x - 7.5) < 2.6) { this.cloth.forEach((n, i) => this.addAnim(n, 'cloth', 1.4, power >= 3 && i % 3 === 0 ? 'drop' : null)); }
    for (const n of this.chairs) if (Math.abs(n.position.x - x) < 1.4 + power * .3 && power >= 2) this.addAnim(n, 'slide', 1.0, null, x < n.position.x ? 1 : -1);
    for (const n of this.bikes) if (near(n)) { this.addAnim(n, 'rattle', .9); if (power >= 2 && this.onSfx && !this._horn) { this.onSfx('horn'); this._horn = 40; } }
  }
  addAnim(n, type, dur, end, dir) {
    this.anims = this.anims.filter(a => !(a.n === n && a.type === type)); this.anims.push({ n, type, t: 0, dur, end, dir: dir || 1, ph: Math.random() * 6 });
  }
  resetProps() { this.anims = []; for (const [n, r] of this.rest) { n.position.copy(r.p); n.quaternion.copy(r.q); n.scale.copy(r.s); } }
  update(dt) {
    this.t += dt; if (this._horn) this._horn--;
    for (const n of this.trees) { const r = this.rest.get(n); n.rotation.z = Math.sin(this.t * 1.4 + r.p.x) * .025; }
    for (const n of this.cloth) { const r = this.rest.get(n); if (!this.anims.some(a => a.n === n)) n.rotation.z = Math.sin(this.t * 1.8 + r.p.x * 3) * .05; }
    for (const a of this.anims) {
      a.t += dt; const k = Math.min(1, a.t / a.dur), n = a.n, r = this.rest.get(n), d = Math.exp(-3.2 * k);
      if (a.type === 'sway') { n.rotation.z = Math.sin(a.t * 22 + a.ph) * .22 * d; if (a.end === 'fall') { const f = Math.min(1, a.t / .45); n.rotation.z = f * 1.57 * (a.ph > 3 ? 1 : -1); n.position.y = r.p.y + .15 * (1 - f); } }
      else if (a.type === 'rattle') { n.rotation.y = Math.sin(a.t * 40 + a.ph) * .06 * d; n.position.x = r.p.x + Math.sin(a.t * 50) * .03 * d; }
      else if (a.type === 'cloth') { n.rotation.z = Math.sin(a.t * 12 + a.ph) * .45 * d; if (a.end === 'drop') { const f = Math.min(1, a.t / .5); n.position.y = r.p.y - 1.7 * f * f; n.rotation.z = f * 1.3; } }
      else if (a.type === 'slide') { const f = 1 - Math.pow(1 - k, 3); n.position.x = r.p.x + a.dir * 1.1 * f; n.rotation.z = -a.dir * Math.sin(k * Math.PI) * .6; n.position.y = r.p.y + Math.sin(k * Math.PI) * .35; }
    }
    this.anims = this.anims.filter(a => a.t < a.dur || a.end);
    // kucing lewat
    this.catT -= dt; if (this.catT < 0) { this.cat.position.x += dt * 1.1; this.cat.position.y = 1.78 + Math.sin(this.t * 7) * .02; if (this.cat.position.x > 14) { this.cat.position.x = -14; this.catT = 22 + Math.random() * 15; } }
  }
  setNight(v) { this.night = v; const l = 1 - v * .5; this.amb.intensity = 1.05 * l; this.sun.intensity = 1.15 * l; this.scene.fog.color.setHex(v > .5 ? 0x34406a : 0xf2c892); this.r.setClearColor(v > .5 ? 0x34406a : 0xf4c88a); }
  render() { this.r.render(this.scene, this.cam); }
}
