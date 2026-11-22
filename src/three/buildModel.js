/* =========================================================
   HOW A WEB APPLICATION IS BUILT: procedural hero model.

   Four page-shaped layers, built from the ground up. Each
   layer's surface is drawn on a canvas so it shows what that
   layer really does in a web application:
     01 Database           → tables, rows, a relation   (SQL · PostgreSQL)
     02 API                → endpoints and a JSON reply (REST)
     03 Application logic  → a function and its flow     (JavaScript · PHP)
     04 Interface          → React components            (React.js)
   Small orange "requests" travel up and down between the
   layers. On scroll the layers close together, their 3D parts
   press flat, and the finished application lands on top.

   Look: flat "drawing" tones (MeshBasicMaterial, no lights),
   ink outlines on every edge, pencil hatching on the sides.
   ========================================================= */
import * as THREE from 'three';

export const W = 6; // page width
export const D = 4; // page depth (3:2 like a screen)
export const T = 0.12; // plate thickness
const TOP = T / 2;

const C = {
  ink: 0x16181d,
  top: 0xf4f0e7,
  right: 0xd6cfbf,
  front: 0xe6e0d3,
  survey: 0xff4f1a,
  surveyR: 0xc93a0c,
  surveyF: 0xe8461a,
};

const CW = 900, CH = 600; // canvas size, same 3:2 ratio as the plate
const FONT = { d: 'Archivo, system-ui, sans-serif', s: '"Instrument Serif", Georgia, serif', m: '"JetBrains Mono", ui-monospace, monospace' };
const INK = '#16181D', GRAPH = '#5C6068', ORANGE = '#FF4F1A', DEEP = '#B8360B', PAPER = '#F4F0E7', PAPER2 = '#E2DCCF', NAVY = '#1B2A4A';

/** Pencil hatching drawn on a small canvas, used on the plate sides. */
function makeHatch() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#d6cfbf';
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = 'rgba(22,24,29,.28)';
  g.lineWidth = 1.2;
  for (let i = -64; i < 128; i += 8) {
    g.beginPath();
    g.moveTo(i, 64);
    g.lineTo(i + 64, 0);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(4, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- 2D drawings for each layer's surface ---------- */
function base(g) {
  g.fillStyle = PAPER;
  g.fillRect(0, 0, CW, CH);
}
const text = (g, s, x, y, font, color = INK) => { g.font = font; g.fillStyle = color; g.fillText(s, x, y); };
function box(g, x, y, w, h, { fill, stroke = INK, dash, lw = 2 } = {}) {
  if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); }
  if (stroke) { g.setLineDash(dash || []); g.lineWidth = lw; g.strokeStyle = stroke; g.strokeRect(x, y, w, h); g.setLineDash([]); }
}
function arrow(g, x1, y1, x2, y2, color = INK) {
  g.strokeStyle = color; g.fillStyle = color; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1);
  g.beginPath(); g.moveTo(x2, y2);
  g.lineTo(x2 - 14 * Math.cos(a - 0.45), y2 - 14 * Math.sin(a - 0.45));
  g.lineTo(x2 - 14 * Math.cos(a + 0.45), y2 - 14 * Math.sin(a + 0.45));
  g.closePath(); g.fill();
}
const caption = (g, s) => text(g, s, 40, 570, `italic 36px ${FONT.s}`, GRAPH);

const DRAW = [
  // 01 Database: two related tables
  (g) => {
    base(g);
    const table = (x, y, w, name, cols, rows) => {
      box(g, x, y, w, 50, { fill: INK, stroke: null });
      text(g, name, x + 18, y + 34, `600 24px ${FONT.m}`, PAPER);
      const cw = w / cols.length;
      cols.forEach((c, i) => text(g, c, x + 14 + i * cw, y + 80, `500 18px ${FONT.m}`, DEEP));
      for (let r = 0; r < rows; r++) {
        const ry = y + 96 + r * 36;
        g.fillStyle = r % 2 ? PAPER : PAPER2; g.fillRect(x, ry, w, 36);
        cols.forEach((_, i) => { g.fillStyle = i === 0 ? INK : GRAPH; g.fillRect(x + 14 + i * cw, ry + 14, cw * (i === 0 ? 0.3 : 0.62), 8); });
      }
      box(g, x, y, w, 96 + rows * 36, { stroke: INK });
    };
    table(40, 40, 470, 'users', ['id', 'name', 'email'], 7);
    table(600, 40, 260, 'orders', ['id', 'user_id'], 4);
    // relation line: orders.user_id → users.id
    g.setLineDash([10, 8]); g.strokeStyle = ORANGE; g.lineWidth = 3;
    g.beginPath(); g.moveTo(600, 150); g.lineTo(560, 150); g.lineTo(560, 470); g.lineTo(70, 470); g.lineTo(70, 380); g.stroke(); g.setLineDash([]);
    text(g, 'select * from users;', 600, 400, `500 22px ${FONT.m}`, INK);
    caption(g, 'tables & relations');
  },
  // 02 API: endpoints and a JSON response
  (g) => {
    base(g);
    const rows = [['GET', '/api/orders', '200'], ['POST', '/api/orders', '201'], ['PATCH', '/api/orders/:id', '200'], ['DELETE', '/api/orders/:id', '204']];
    rows.forEach(([m, p, s], i) => {
      const y = 40 + i * 78;
      box(g, 40, y, 500, 62, { stroke: INK });
      box(g, 40, y, 110, 62, { fill: i === 1 ? ORANGE : INK, stroke: null });
      text(g, m, 56, y + 40, `600 22px ${FONT.m}`, i === 1 ? INK : PAPER);
      text(g, p, 170, y + 40, `500 24px ${FONT.m}`, INK);
      text(g, s, 478, y + 40, `600 22px ${FONT.m}`, s.startsWith('2') ? '#2F7D4F' : DEEP);
    });
    box(g, 580, 40, 280, 300, { fill: INK, stroke: null });
    ['{', '  "id": 1042,', '  "name": "Ana",', '  "role": "admin"', '}'].forEach((l, i) =>
      text(g, l, 600, 92 + i * 46, `500 22px ${FONT.m}`, i === 0 || i === 4 ? ORANGE : PAPER));
    arrow(g, 540, 150, 578, 150, ORANGE);
    text(g, 'JSON', 600, 380, `600 22px ${FONT.m}`, DEEP);
    caption(g, 'requests & responses');
  },
  // 03 Application logic: a function and its flow
  (g) => {
    base(g);
    box(g, 40, 40, 520, 300, { fill: INK, stroke: null });
    [
      ['function ', 'saveOrder(order) {', ORANGE, PAPER],
      ['  ', 'const data = validate(order)', PAPER, PAPER],
      ['  ', 'if (!data.ok) return error()', PAPER, PAPER],
      ['  ', 'await db.insert(data)', PAPER, PAPER],
      ['  ', 'notify(user, data)', PAPER, PAPER],
      ['', '}', ORANGE, ORANGE],
    ].forEach(([a, b, ca, cb], i) => {
      const y = 92 + i * 44;
      text(g, a, 60, y, `500 22px ${FONT.m}`, ca);
      g.font = `500 22px ${FONT.m}`;
      text(g, b, 60 + g.measureText(a).width, y, `500 22px ${FONT.m}`, cb);
    });
    // flow: validate → save → notify
    const steps = ['validate', 'save', 'notify'];
    steps.forEach((s, i) => {
      const x = 40 + i * 290;
      box(g, x, 400, 230, 80, { fill: i === 1 ? PAPER2 : PAPER, stroke: INK });
      text(g, s, x + 24, 450, `600 26px ${FONT.d}`, INK);
      if (i < 2) arrow(g, x + 234, 440, x + 286, 440, INK);
    });
    box(g, 610, 60, 250, 260, { stroke: GRAPH, dash: [10, 8] });
    text(g, 'JavaScript', 632, 120, `700 28px ${FONT.d}`);
    text(g, 'PHP', 632, 170, `700 28px ${FONT.d}`);
    text(g, 'business rules', 632, 290, `italic 30px ${FONT.s}`, GRAPH);
    caption(g, 'logic & rules');
  },
  // 04 Interface: React components
  (g) => {
    base(g);
    const comp = (x, y, w, h, name, opts = {}) => {
      box(g, x, y, w, h, { fill: opts.fill, stroke: opts.fill === INK ? null : GRAPH, dash: opts.fill ? null : [10, 7] });
      text(g, name, x + 14, y + 32, `600 21px ${FONT.m}`, opts.fill === INK ? PAPER : DEEP);
    };
    comp(40, 40, 820, 70, '<Header />');
    comp(40, 130, 190, 360, '<Sidebar />');
    comp(250, 130, 610, 90, '<Stats />');
    comp(250, 240, 610, 250, '<DataTable />');
    for (let r = 0; r < 4; r++) {
      const y = 296 + r * 46;
      g.fillStyle = r % 2 ? PAPER2 : PAPER; g.fillRect(266, y, 578, 40);
      g.fillStyle = INK; g.fillRect(282, y + 16, 140, 8);
      g.fillStyle = GRAPH; g.fillRect(450, y + 16, 200, 8);
      g.fillStyle = r === 0 ? ORANGE : NAVY; g.fillRect(700, y + 12, 110, 16);
    }
    box(g, 700, 510, 160, 60, { fill: ORANGE, stroke: INK });
    text(g, '<Button />', 714, 548, `600 20px ${FONT.m}`, INK);
    caption(g, 'components & state');
  },
  // 05 The finished application, live in the browser
  (g) => {
    base(g);
    box(g, 0, 0, CW, 70, { fill: INK, stroke: null });
    [ORANGE, PAPER, PAPER].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(40 + i * 36, 35, 11, 0, Math.PI * 2); g.fill(); });
    box(g, 170, 16, 560, 38, { fill: '#2A2D34', stroke: null });
    text(g, 'your-app.com/dashboard', 196, 44, `500 22px ${FONT.m}`, PAPER);
    text(g, '● LIVE', 760, 45, `700 22px ${FONT.d}`, ORANGE);
    // app shell
    box(g, 0, 70, 180, 530, { fill: '#FFFFFF', stroke: null });
    g.fillStyle = NAVY; g.fillRect(24, 96, 28, 28); g.fillStyle = ORANGE; g.fillRect(44, 100, 6, 6);
    [150, 196, 242, 288].forEach((y, i) => { g.fillStyle = i === 0 ? NAVY : '#E6E3DC'; g.fillRect(24, y, i === 0 ? 120 : 100, 14); });
    text(g, 'Overview', 210, 130, `700 32px ${FONT.d}`);
    // four stat cards (a generic app dashboard)
    [0, 1, 2, 3].forEach((i) => {
      const x = 210 + i * 170;
      box(g, x, 150, 156, 54, { fill: '#FFFFFF', stroke: '#D3CFC6' });
      g.fillStyle = i === 0 ? ORANGE : INK; g.fillRect(x + 14, 166, 60, 12);
      g.fillStyle = '#E6E3DC'; g.fillRect(x + 14, 186, 100, 6);
    });
    // chart card + list card
    box(g, 210, 220, 400, 230, { fill: '#FFFFFF', stroke: '#D3CFC6' });
    g.strokeStyle = NAVY; g.lineWidth = 4; g.beginPath();
    [[230, 400], [290, 360], [350, 380], [410, 300], [470, 330], [530, 260], [590, 280]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
    box(g, 630, 220, 250, 230, { fill: '#FFFFFF', stroke: '#D3CFC6' });
    [0, 1, 2, 3].forEach((r) => { const y = 250 + r * 48; g.fillStyle = '#E2DCCF'; g.beginPath(); g.arc(660, y + 10, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = INK; g.fillRect(684, y + 4, 110, 8); g.fillStyle = r === 0 ? ORANGE : '#EEF0F5'; g.fillRect(810, y, 50, 20); });
    box(g, 210, 470, 670, 110, { fill: '#FFFFFF', stroke: '#D3CFC6' });
    [0, 1].forEach((r) => { g.fillStyle = INK; g.fillRect(230, 500 + r * 40, 200, 8); g.fillStyle = GRAPH; g.fillRect(460, 500 + r * 40, 260, 8); });
  },
];

function makeSurface(i) {
  const c = document.createElement('canvas');
  c.width = CW; c.height = CH;
  const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const paint = () => { g.save(); DRAW[i](g); g.restore(); t.needsUpdate = true; };
  paint();
  document.fonts?.ready.then(paint); // redraw once the web fonts are loaded
  return t;
}

// Canvas pixel → plate local position (image top = far edge, -z)
const px = (x) => (x / CW - 0.5) * W;
const pz = (y) => (y / CH - 0.5) * D;

export function createBuilding({ startDrop = 9 } = {}) {
  const disposables = [];
  const track = (o) => (disposables.push(o), o);

  // polygonOffset pushes faces back slightly so the ink lines always draw on top
  const mb = (o) =>
    track(new THREE.MeshBasicMaterial({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o }));
  const hatch = track(makeHatch());

  // Box faces order: +x, -x, +y, -y, +z, -z
  const paper = [mb({ color: C.right }), mb({ color: C.front }), mb({ color: C.top }), mb({ color: C.right }), mb({ color: C.front }), mb({ color: C.front })];
  const orange = [mb({ color: C.surveyR }), mb({ color: C.surveyF }), mb({ color: C.survey }), mb({ color: C.surveyR }), mb({ color: C.surveyF }), mb({ color: C.surveyF })];
  const lineMat = track(new THREE.LineBasicMaterial({ color: C.ink }));
  const wireMat = track(new THREE.LineDashedMaterial({ color: C.ink, dashSize: 0.08, gapSize: 0.06 }));

  function solid(w, h, d, x, y, z, parent, mats = paper, lines = lineMat) {
    const g = track(new THREE.BoxGeometry(w, h, d));
    const m = new THREE.Mesh(g, mats);
    m.position.set(x, y, z);
    m.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(g)), lines));
    parent.add(m);
    return m;
  }
  /** Box in canvas pixels, standing on the plate (used for the 3D parts). */
  const onPage = (x, y, w, h, height, parent, mats) =>
    solid((w / CW) * W, height, (h / CH) * D, px(x + w / 2), TOP + height / 2, pz(y + h / 2), parent, mats);
  /** Wireframe-only box: a component's outline before it's rendered. */
  function wire(x, y, w, h, height, parent) {
    const g = track(new THREE.BoxGeometry((w / CW) * W, height, (h / CH) * D));
    const l = new THREE.LineSegments(track(new THREE.EdgesGeometry(g)), wireMat);
    l.computeLineDistances();
    l.position.set(px(x + w / 2), TOP + height / 2, pz(y + h / 2));
    parent.add(l);
  }
  function cyl(r, h, x, z, y0, parent, mats = paper) {
    const g = track(new THREE.CylinderGeometry(r, r, h, 28));
    const m = new THREE.Mesh(g, [mats[1], mats[2], mats[2]]);
    m.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(g, 40)), lineMat));
    m.position.set(x, y0 + h / 2, z);
    parent.add(m);
    return m;
  }

  const group = new THREE.Group();
  const floors = [];
  const slabs = [];
  const parts = []; // 3D details per layer: they flatten into the page on assembly

  for (let i = 0; i < 5; i++) {
    const f = new THREE.Group();
    group.add(f);
    floors.push(f);
    const surface = track(makeSurface(i));
    const browser = i === 4;
    const mats = browser
      ? [0, 1, 2, 3, 4, 5].map((k) => mb({ ...(k === 2 ? { map: surface } : { color: k === 1 || k > 3 ? C.front : C.right }), transparent: true }))
      : [mb({ map: hatch }), paper[1], mb({ map: surface }), paper[3], paper[4], paper[5]];
    const slab = solid(W, T, D, 0, 0, 0, f, mats, browser ? track(new THREE.LineBasicMaterial({ color: C.ink, transparent: true })) : lineMat);
    slab.userData.floor = i;
    if (!browser) slabs.push(slab);
    const p = new THREE.Group();
    f.add(p);
    parts.push(p);
    f.userData = { drop: browser ? 0 : startDrop, lift: 0, mats, edge: slab.children[0].material };
  }

  // 01 Database: the classic stacked-disc database symbol beside the tables
  {
    const p = parts[0];
    [0, 1, 2].forEach((k) => cyl(0.36, 0.17, px(730), pz(500), TOP + k * 0.2, p, k === 2 ? orange : paper));
    onPage(40, 40, 470, 50, 0.12, p);
    onPage(600, 40, 260, 50, 0.12, p);
  }
  // 02 API: the endpoints stand up like a row of doors
  {
    const p = parts[1];
    [0, 1, 2, 3].forEach((i) => onPage(40, 40 + i * 78, 110, 62, 0.14 + (i === 1 ? 0.16 : 0), p, i === 1 ? orange : paper));
    onPage(580, 40, 280, 300, 0.1, p);
  }
  // 03 Application logic: the three steps as blocks
  {
    const p = parts[2];
    [0, 1, 2].forEach((i) => onPage(40 + i * 290, 400, 230, 80, 0.22 + i * 0.08, p, i === 1 ? orange : paper));
  }
  // 04 Interface: component outlines (dashed) and a solid button
  {
    const p = parts[3];
    wire(40, 40, 820, 70, 0.3, p);
    wire(40, 130, 190, 360, 0.5, p);
    wire(250, 130, 610, 90, 0.36, p);
    wire(250, 240, 610, 250, 0.44, p);
    onPage(700, 510, 160, 60, 0.18, p, orange);
  }

  // "Requests": small orange cubes that travel between the layers
  const packets = [0, 1, 2].map((k) => {
    const m = solid(0.22, 0.22, 0.22, W / 2 - 0.45 - k * 0.5, 0, D / 2 - 0.45, group, orange);
    m.userData.phase = k / 3;
    return m;
  });
  // the shaft they travel in (a dashed vertical line)
  const shaftMat = track(new THREE.LineDashedMaterial({ color: C.survey, dashSize: 0.12, gapSize: 0.1 }));
  const shaft = new THREE.Line(track(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)])), shaftMat);
  shaft.position.set(W / 2 - 0.95, 0, D / 2 - 0.45);
  shaft.computeLineDistances();
  group.add(shaft);

  // Orange dimension line measuring the stack height
  const sMat = track(new THREE.LineBasicMaterial({ color: C.survey }));
  const dim = new THREE.Group();
  dim.position.set(-W / 2 - 0.7, 0, D / 2 + 0.7);
  const dimLine = new THREE.Line(track(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0)])), sMat);
  const tickG = track(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.2, 0, 0), new THREE.Vector3(0.2, 0, 0)]));
  const tick0 = new THREE.Line(tickG, sMat);
  const tick1 = new THREE.Line(tickG, sMat);
  dim.add(dimLine, tick0, tick1);
  group.add(dim);

  // Dashed survey footprint on the ground
  const fp = new THREE.LineLoop(
    track(new THREE.BufferGeometry().setFromPoints([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new THREE.Vector3(a * (W / 2 + 0.35), -0.48, b * (D / 2 + 0.35))))),
    track(new THREE.LineDashedMaterial({ color: C.survey, dashSize: 0.18, gapSize: 0.12 }))
  );
  fp.computeLineDistances();
  group.add(fp);

  // No ground grid: the hero background stays clean paper.
  const grid = new THREE.Group();

  return {
    group,
    grid,
    floors,
    slabs,
    parts,
    packets,
    shaft,
    dimLine,
    tick1,
    dispose: () => disposables.forEach((d) => d.dispose && d.dispose()),
  };
}
