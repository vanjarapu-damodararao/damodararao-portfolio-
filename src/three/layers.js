// Layer labels for the hero stack, bottom to top. Kept separate from
// buildModel.js so the page can show labels without downloading Three.js.
// `code` is the tiny snippet shown when a visitor hovers a layer.
export const LAYERS = [
  { n: '01', name: 'Database', detail: 'SQL · PostgreSQL', code: 'select * from users;' },
  { n: '02', name: 'API', detail: 'REST · JSON', code: 'POST /api/orders → 201' },
  { n: '03', name: 'Application logic', short: 'Logic', detail: 'JavaScript · PHP', code: 'saveOrder(order)' },
  { n: '04', name: 'Interface', detail: 'React.js · HTML · CSS', code: '<DataTable rows={rows} />' },
];
