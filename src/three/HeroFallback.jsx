import { LAYERS } from './layers';

/**
 * Static drawing of the application stack, shown when WebGL (3D) isn't
 * available or the 3D fails to load. It looks deliberate, not like an error.
 */
const Slab = ({ dy, children }) => (
  <g transform={`translate(0,${dy})`}>
    <path d="M200 380 L330 320 L200 260 L70 320Z" fill="#F4F0E7" />
    <path d="M70 320 V330 L200 390 V380Z" fill="#E6E0D3" />
    <path d="M200 380 V390 L330 330 V320Z" fill="#D9D2C3" />
    {children}
  </g>
);

const DY = [0, -86, -172, -258];

export default function HeroFallback() {
  return (
    <svg className="fallback" viewBox="0 0 560 420" role="img" aria-label="Drawing of a web application built in four layers: database, API, application logic and interface">
      <g fill="none" stroke="#16181D" strokeWidth="1.5" strokeLinejoin="round">
        {/* 01 Database: table rows */}
        <Slab dy={DY[0]}><path d="M120 322 L200 286 M140 331 L220 295 M160 340 L240 304" /><ellipse cx="270" cy="330" rx="16" ry="7" fill="#FF4F1A" /></Slab>
        {/* 02 API: endpoints */}
        <Slab dy={DY[1]}><path d="M115 318 L150 302 L165 309 L130 325Z M155 337 L190 321 L205 328 L170 344Z" fill="#E2DCCF" /><path d="M195 356 L230 340 L245 347 L210 363Z" fill="#FF4F1A" /></Slab>
        {/* 03 Logic: three steps */}
        <Slab dy={DY[2]}><circle cx="150" cy="318" r="9" fill="#F4F0E7" /><circle cx="200" cy="318" r="9" fill="#FF4F1A" /><circle cx="250" cy="318" r="9" fill="#F4F0E7" /><path d="M159 318 H191 M209 318 H241" /></Slab>
        {/* 04 Interface: components */}
        <Slab dy={DY[3]}><path d="M110 320 L200 278 L230 292 L140 334Z" fill="#E2DCCF" /><path d="M215 338 L245 324 L260 331 L230 345Z" fill="#FF4F1A" /></Slab>
        <path d="M40 330 V60" stroke="#FF4F1A" />
        <path d="M34 330 H46 M34 60 H46" stroke="#FF4F1A" />
      </g>
      {LAYERS.map((l, i) => (
        <g key={l.n} transform={`translate(340,${320 + DY[i]})`}>
          <line x1="0" y1="0" x2="26" y2="0" stroke="#16181D" />
          <circle cx="0" cy="0" r="3.5" fill="#ECE7DC" stroke="#16181D" strokeWidth="1.4" />
          <text x="32" y="-2" fontFamily="Archivo, sans-serif" fontWeight="700" fontSize="13" fill="#16181D">{l.n} {l.name}</text>
          <text x="32" y="14" fontFamily="'Instrument Serif', serif" fontStyle="italic" fontSize="14" fill="#5C6068">{l.detail}</text>
        </g>
      ))}
    </svg>
  );
}
