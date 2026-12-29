import React from 'react';

/**
 * TEKS 2 — Diagram Geometri Proyeksi Bayangan (Exact mathematical coordinates!)
 * L = (0, 12), O = (0, 0), B = (2, 6), A = (2, 9), B' = (4, 0), A' = (8, 0).
 */
export const OpticsShadowDiagram: React.FC = () => {
  // Visual scaling: x in [0..9.2], y in [0..13.5]
  const ox = 72;
  const oy = 258;
  const sx = 38;
  const sy = 17.5;

  const px = (x: number) => ox + x * sx;
  const py = (y: number) => oy - y * sy;

  const L = { x: px(0), y: py(12) };
  const O = { x: px(0), y: py(0) };
  const A = { x: px(2), y: py(9) };
  const B = { x: px(2), y: py(6) };
  const Bp = { x: px(4), y: py(0) };
  const Ap = { x: px(8), y: py(0) };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-sky-200/80 bg-white p-3 sm:p-4">
      <svg
        viewBox="0 0 460 315"
        className="mx-auto block h-auto w-full max-w-[520px]"
        role="img"
        aria-label="Diagram lampu sorot L pada tiang vertikal g, panel vertikal AB sepanjang 3 meter pada jarak t = 2 meter, serta bayangan A aksen B aksen di lantai dengan OB aksen = 4 meter dan OA aksen = 8 meter."
      >
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle grid background */}
        <rect x="16" y="14" width="428" height="288" rx="10" fill="#f8fbff" stroke="#e2ecf7" />

        {/* Vertical pole (Tiang g) */}
        <line x1={O.x} y1={py(13.2)} x2={O.x} y2={O.y} stroke="#0b1d33" strokeWidth="3" />
        {/* Floor */}
        <line x1={ox - 24} y1={O.y} x2={px(9.3)} y2={O.y} stroke="#0b1d33" strokeWidth="2.5" />

        {/* Right angle mark at O */}
        <path
          d={`M ${O.x} ${O.y - 12} L ${O.x + 12} ${O.y - 12} L ${O.x + 12} ${O.y}`}
          fill="none"
          stroke="#0284c7"
          strokeWidth="1.5"
        />

        {/* Light rays L-A-A' and L-B-B' */}
        <line
          x1={L.x}
          y1={L.y}
          x2={Ap.x}
          y2={Ap.y}
          stroke="#0284c7"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />
        <line
          x1={L.x}
          y1={L.y}
          x2={Bp.x}
          y2={Bp.y}
          stroke="#0d9488"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />

        {/* Shaded shadow segment B'-A' */}
        <line x1={Bp.x} y1={O.y} x2={Ap.x} y2={O.y} stroke="#0d9488" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
        <line x1={Bp.x} y1={O.y} x2={Ap.x} y2={O.y} stroke="#0f766e" strokeWidth="2.5" />

        {/* Vertical drop dashed line from B to floor to mark distance t */}
        <line x1={B.x} y1={B.y} x2={B.x} y2={O.y} stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Opaque panel AB */}
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0b1d33" strokeWidth="7" strokeLinecap="butt" />
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="butt" />

        {/* Lamp glow & point */}
        <circle cx={L.x} cy={L.y} r="18" fill="url(#lampGlow)" />
        <circle cx={L.x} cy={L.y} r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />

        {/* Key points */}
        <circle cx={A.x} cy={A.y} r="3.5" fill="#0b1d33" />
        <circle cx={B.x} cy={B.y} r="3.5" fill="#0b1d33" />
        <circle cx={O.x} cy={O.y} r="3.5" fill="#0b1d33" />
        <circle cx={Bp.x} cy={Bp.y} r="4" fill="#0d9488" stroke="#fff" strokeWidth="1.5" />
        <circle cx={Ap.x} cy={Ap.y} r="4" fill="#0284c7" stroke="#fff" strokeWidth="1.5" />

        {/* Labels */}
        <text x={O.x} y={py(13.6)} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0b1d33">
          Tiang g
        </text>
        <text x={L.x - 10} y={L.y - 4} textAnchor="end" fontSize="12" fontWeight="700" fill="#0284c7">
          Lampu L
        </text>
        <text x={L.x - 10} y={L.y + 11} textAnchor="end" fontSize="11" fill="#475569">
          (H = ?)
        </text>
        <text x={O.x - 10} y={O.y + 4} textAnchor="end" fontSize="12" fontWeight="700" fill="#0b1d33">
          O
        </text>
        <text x={A.x + 10} y={A.y - 4} fontSize="12" fontWeight="700" fill="#0b1d33">
          A
        </text>
        <text x={B.x + 10} y={B.y + 4} fontSize="12" fontWeight="700" fill="#0b1d33">
          B
        </text>
        <text x={A.x + 12} y={(A.y + B.y) / 2 + 4} fontSize="11.5" fontWeight="600" fill="#0369a1">
          3 m
        </text>

        <text x={Bp.x} y={O.y + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">
          B&apos;
        </text>
        <text x={Ap.x} y={O.y + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
          A&apos;
        </text>
        <text x={px(9.1)} y={O.y - 8} textAnchor="end" fontSize="10.5" fontWeight="600" fill="#64748b">
          Lantai datar
        </text>

        {/* Dimension arrows: t = 2 m */}
        <line x1={O.x + 2} y1={O.y - 26} x2={B.x - 2} y2={O.y - 26} stroke="#475569" strokeWidth="1.2" />
        <text x={(O.x + B.x) / 2} y={O.y - 31} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
          t = 2 m
        </text>

        {/* Dimension bar: x = 4 m (O to B') */}
        <line x1={O.x} y1={O.y + 24} x2={Bp.x} y2={O.y + 24} stroke="#0d9488" strokeWidth="1.4" />
        <line x1={O.x} y1={O.y + 20} x2={O.x} y2={O.y + 28} stroke="#0d9488" strokeWidth="1.4" />
        <line x1={Bp.x} y1={O.y + 20} x2={Bp.x} y2={O.y + 28} stroke="#0d9488" strokeWidth="1.4" />
        <text x={(O.x + Bp.x) / 2} y={O.y + 37} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f766e">
          x = 4 m
        </text>

        {/* Dimension bar: OA' = 8 m */}
        <line x1={O.x} y1={O.y + 44} x2={Ap.x} y2={O.y + 44} stroke="#0284c7" strokeWidth="1.4" />
        <line x1={O.x} y1={O.y + 40} x2={O.x} y2={O.y + 48} stroke="#0284c7" strokeWidth="1.4" />
        <line x1={Ap.x} y1={O.y + 40} x2={Ap.x} y2={O.y + 48} stroke="#0284c7" strokeWidth="1.4" />
        <text x={(O.x + Ap.x) / 2} y={O.y + 56} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
          OA&apos; = 8 m
        </text>
      </svg>
    </div>
  );
};

/**
 * TEKS 3 — Peta Grid Koordinat 7×7 dengan Kota P, Q, R, S, T, U & Tol Setengah Lingkaran
 * P(4,6), Q(2,2), R(3,0), S(5,3), T(7,5), U(7,0).
 */
export const CityGridMapDiagram: React.FC = () => {
  const cell = 44;
  const padX = 48;
  const padTop = 32;
  const gridN = 7;

  const gx = (x: number) => padX + x * cell;
  const gy = (y: number) => padTop + (gridN - y) * cell;

  const P = { x: gx(4), y: gy(6), label: 'P', lx: 0, ly: -12, coord: '(4,6)' };
  const Q = { x: gx(2), y: gy(2), label: 'Q', lx: -16, ly: 4, coord: '(2,2)' };
  const R = { x: gx(3), y: gy(0), label: 'R', lx: 0, ly: 19, coord: '(3,0)' };
  const S = { x: gx(5), y: gy(3), label: 'S', lx: -14, ly: -6, coord: '(5,3)' };
  const T = { x: gx(7), y: gy(5), label: 'T', lx: 15, ly: 4, coord: '(7,5)' };
  const U = { x: gx(7), y: gy(0), label: 'U', lx: 15, ly: 18, coord: '(7,0)' };

  const rPQ = (Math.hypot(4 - 2, 6 - 2) / 2) * cell;
  const rPS = (Math.hypot(5 - 4, 3 - 6) / 2) * cell;

  const straightRoads = [
    [Q, R],
    [R, U],
    [R, S],
    [S, T],
    [S, U],
    [T, U],
  ];

  const cities = [P, Q, R, S, T, U];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-sky-200/80 bg-white p-3 sm:p-4">
      <svg
        viewBox="0 0 430 412"
        className="mx-auto block h-auto w-full max-w-[470px]"
        role="img"
        aria-label="Peta grid koordinat 7 kali 7 memuat kota P(4,6), Q(2,2), R(3,0), S(5,3), T(7,5), dan U(7,0). Jalan tol setengah lingkaran menghubungkan P ke Q dan P ke S. Jalan arteri lurus menghubungkan Q-R, R-U, R-S, S-T, S-U, dan T-U."
      >
        <rect x="6" y="6" width="418" height="400" rx="10" fill="#f8fbff" stroke="#e2ecf7" />

        {/* Grid lines */}
        {Array.from({ length: gridN + 1 }, (_, i) => (
          <g key={`grid-${i}`}>
            <line
              x1={gx(0)}
              y1={gy(i)}
              x2={gx(gridN)}
              y2={gy(i)}
              stroke={i === 0 ? '#64748b' : '#cfe0f0'}
              strokeWidth={i === 0 ? 1.5 : 1}
            />
            <line
              x1={gx(i)}
              y1={gy(0)}
              x2={gx(i)}
              y2={gy(gridN)}
              stroke={i === 0 ? '#64748b' : '#cfe0f0'}
              strokeWidth={i === 0 ? 1.5 : 1}
            />
            {/* Axis ticks */}
            <text x={gx(i)} y={gy(0) + 34} textAnchor="middle" fontSize="10" fill="#64748b">
              {i}
            </text>
            <text x={gx(0) - 14} y={gy(i) + 3.5} textAnchor="end" fontSize="10" fill="#64748b">
              {i}
            </text>
          </g>
        ))}

        {/* Faint diameter reference lines for toll arcs */}
        <line x1={P.x} y1={P.y} x2={Q.x} y2={Q.y} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" opacity="0.65" />
        <line x1={P.x} y1={P.y} x2={S.x} y2={S.y} stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4" opacity="0.65" />

        {/* Semicircular toll roads (bowing outward upper-left & upper-right) */}
        <path
          d={`M ${Q.x} ${Q.y} A ${rPQ} ${rPQ} 0 0 1 ${P.x} ${P.y}`}
          fill="none"
          stroke="#0d9488"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d={`M ${P.x} ${P.y} A ${rPS} ${rPS} 0 0 1 ${S.x} ${S.y}`}
          fill="none"
          stroke="#0d9488"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Straight arterial roads */}
        {straightRoads.map(([from, to], idx) => (
          <line
            key={`road-${idx}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="#0b1d33"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        ))}

        {/* Highlight scale cue R-U = 80 km */}
        <text
          x={(R.x + U.x) / 2}
          y={R.y + 15}
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#0284c7"
        >
          80 km
        </text>

        {/* Tol labels with subtle clean backing */}
        <rect x={gx(0.08)} y={gy(4.92)} width="44" height="14" rx="3" fill="#f8fbff" fillOpacity="0.94" />
        <text x={gx(0.58)} y={gy(4.68)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">
          Tol P–Q
        </text>
        <rect x={gx(5.68)} y={gy(5.9)} width="42" height="14" rx="3" fill="#f8fbff" fillOpacity="0.94" />
        <text x={gx(6.16)} y={gy(5.65)} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">
          Tol P–S
        </text>

        {/* City dots & labels */}
        {cities.map((c) => (
          <g key={c.label}>
            <circle cx={c.x} cy={c.y} r="6.5" fill="#0284c7" stroke="#ffffff" strokeWidth="2.2" />
            <text
              x={c.x + c.lx}
              y={c.y + c.ly}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="800"
              fill="#0b1d33"
            >
              {c.label}
            </text>
          </g>
        ))}

        {/* Legend at bottom */}
        <g transform="translate(24, 386)">
          <line x1="0" y1="0" x2="26" y2="0" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" />
          <text x="34" y="4" fontSize="10.5" fontWeight="600" fill="#334155">
            Tol ½ lingkaran
          </text>

          <line x1="138" y1="0" x2="164" y2="0" stroke="#0b1d33" strokeWidth="2.4" strokeLinecap="round" />
          <text x="172" y="4" fontSize="10.5" fontWeight="600" fill="#334155">
            Jalan arteri lurus
          </text>

          <line x1="278" y1="0" x2="304" y2="0" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="312" y="4" fontSize="10.5" fill="#64748b">
            Garis bantu
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * TEKS 4 — Diagram Lokomotif Riset dengan 4 Pasang Roda (R1=R2, R3, R4)
 */
export const LocomotiveWheelsDiagram: React.FC = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-sky-200/80 bg-white p-3 sm:p-4">
      <svg
        viewBox="0 0 540 218"
        className="mx-auto block h-auto w-full max-w-[560px]"
        role="img"
        aria-label="Skema lokomotif bergerak ke kanan dengan 4 pasang roda: roda IV berjari-jari R4 dengan titik kontak C, roda I berjari-jari R1 dengan titik kontak A, roda II berjari-jari R2 sama dengan R1, dan roda III berjari-jari R3 dengan titik kontak B."
      >
        <rect x="6" y="6" width="528" height="206" rx="10" fill="#f8fbff" stroke="#e2ecf7" />

        {/* Direction arrow (Right) */}
        <line x1="340" y1="34" x2="466" y2="34" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="466,28 480,34 466,40" fill="#0d9488" />
        <text x="404" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
          Arah gerak ke kanan
        </text>

        {/* Locomotive body (clean modern geometric blueprint) */}
        {/* Cab */}
        <rect x="44" y="54" width="102" height="90" rx="6" fill="#e0f2fe" stroke="#0b1d33" strokeWidth="2.2" />
        <rect x="58" y="68" width="32" height="30" rx="3" fill="#ffffff" stroke="#0284c7" strokeWidth="1.6" />
        <rect x="100" y="68" width="32" height="30" rx="3" fill="#ffffff" stroke="#0284c7" strokeWidth="1.6" />
        <rect x="34" y="48" width="120" height="8" rx="3" fill="#0b1d33" />

        {/* Boiler */}
        <rect x="146" y="76" width="286" height="68" rx="6" fill="#f0f9ff" stroke="#0b1d33" strokeWidth="2.2" />
        <rect x="380" y="44" width="26" height="32" rx="3" fill="#cbd5e1" stroke="#0b1d33" strokeWidth="2" />
        <rect x="374" y="38" width="38" height="8" rx="2" fill="#0b1d33" />
        {/* Front nose */}
        <path d="M 432 82 L 456 96 L 456 144 L 432 144 Z" fill="#e0f2fe" stroke="#0b1d33" strokeWidth="2.2" />
        {/* Cowcatcher */}
        <polygon points="456,144 494,168 456,168" fill="#cbd5e1" stroke="#0b1d33" strokeWidth="2" />
        {/* Undercarriage bar */}
        <rect x="36" y="138" width="424" height="10" rx="2" fill="#0b1d33" />

        {/* Rail track */}
        <line x1="22" y1="176" x2="514" y2="176" stroke="#334155" strokeWidth="4" />
        <line x1="22" y1="181" x2="514" y2="181" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Wheel IV (R4 = 20) center (92, 156) */}
        <circle cx="92" cy="156" r="20" fill="#ffffff" stroke="#0b1d33" strokeWidth="2.5" />
        <circle cx="92" cy="156" r="14" fill="none" stroke="#0ea5e9" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="92" y1="156" x2="92" y2="176" stroke="#0284c7" strokeWidth="1.8" />
        <circle cx="92" cy="156" r="3" fill="#0b1d33" />
        <circle cx="92" cy="176" r="4" fill="#e11d48" stroke="#fff" strokeWidth="1.4" />
        <text x="92" y="131" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b1d33">IV</text>
        <text x="103" y="168" fontSize="10" fontWeight="700" fill="#0284c7">R₄</text>
        <text x="92" y="198" textAnchor="middle" fontSize="12" fontWeight="800" fill="#e11d48">C</text>

        {/* Wheel I (R1 = 34) center (192, 142) */}
        <circle cx="192" cy="142" r="34" fill="#ffffff" stroke="#0b1d33" strokeWidth="2.5" />
        <circle cx="192" cy="142" r="26" fill="none" stroke="#0ea5e9" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1="192" y1="142" x2="192" y2="176" stroke="#0284c7" strokeWidth="1.8" />
        <circle cx="192" cy="142" r="3.5" fill="#0b1d33" />
        <circle cx="192" cy="176" r="4.2" fill="#0284c7" stroke="#fff" strokeWidth="1.4" />
        <text x="192" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b1d33">I</text>
        <text x="206" y="160" fontSize="11" fontWeight="700" fill="#0284c7">R₁</text>
        <text x="192" y="198" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0284c7">A</text>

        {/* Wheel II (R2 = R1 = 34) center (292, 142) */}
        <circle cx="292" cy="142" r="34" fill="#ffffff" stroke="#0b1d33" strokeWidth="2.5" />
        <circle cx="292" cy="142" r="26" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="292" y1="142" x2="292" y2="176" stroke="#64748b" strokeWidth="1.8" />
        <circle cx="292" cy="142" r="3.5" fill="#0b1d33" />
        <text x="292" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b1d33">II</text>
        <text x="306" y="160" fontSize="11" fontWeight="700" fill="#475569">R₂</text>

        {/* Coupling rod linking I and II */}
        <line x1="192" y1="142" x2="292" y2="142" stroke="#0f766e" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />

        {/* Wheel III (R3 = 26) center (392, 150) */}
        <circle cx="392" cy="150" r="26" fill="#ffffff" stroke="#0b1d33" strokeWidth="2.5" />
        <circle cx="392" cy="150" r="19" fill="none" stroke="#0d9488" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="392" y1="150" x2="392" y2="176" stroke="#0d9488" strokeWidth="1.8" />
        <circle cx="392" cy="150" r="3.2" fill="#0b1d33" />
        <circle cx="392" cy="176" r="4.2" fill="#0d9488" stroke="#fff" strokeWidth="1.4" />
        <text x="392" y="118" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b1d33">III</text>
        <text x="405" y="166" fontSize="10.5" fontWeight="700" fill="#0f766e">R₃</text>
        <text x="392" y="198" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f766e">B</text>
      </svg>
    </div>
  );
};

/**
 * SOAL 16 — Sub-diagram Roda III terbagi 12 sektor sama besar (NO rotation arrow hint!)
 * Posisi awal B di jam 6 (bawah).
 * Titik 1: jam 8, Titik 2: jam 10, Titik 3: jam 12, Titik 4: jam 2, Titik 5: jam 4.
 */
export const WheelPositionsDiagram: React.FC = () => {
  const cx = 135;
  const cy = 126;
  const r = 74;
  const labelR = 96;

  // Clock angle helper: 12 o'clock = -90 deg
  const pt = (clockHour: number, radius: number) => {
    const rad = ((clockHour * 30 - 90) * Math.PI) / 180;
    return { x: cx + Math.cos(rad) * radius, y: cy + Math.sin(rad) * radius };
  };

  const markers = [
    { hour: 8, label: '1' },
    { hour: 10, label: '2' },
    { hour: 12, label: '3' },
    { hour: 2, label: '4' },
    { hour: 4, label: '5' },
  ];

  const startB = pt(6, r);

  return (
    <div className="my-4 w-full max-w-[300px] overflow-hidden rounded-xl border border-teal-200/80 bg-[#f8fbff] p-2">
      <svg
        viewBox="0 0 270 256"
        className="mx-auto block h-auto w-full"
        role="img"
        aria-label="Roda III terbagi menjadi 12 sektor sama besar. Posisi awal titik B berada di paling bawah pada arah jam 6. Titik 1 di arah jam 8, titik 2 di jam 10, titik 3 di jam 12, titik 4 di jam 2, dan titik 5 di jam 4."
      >
        {/* Rail under wheel */}
        <line x1="28" y1={cy + r + 2} x2="242" y2={cy + r + 2} stroke="#475569" strokeWidth="3" />

        {/* Wheel circle */}
        <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#0b1d33" strokeWidth="2.8" />

        {/* 12 equal sectors */}
        {Array.from({ length: 12 }, (_, h) => {
          const edge = pt(h, r);
          return (
            <line
              key={`spoke-${h}`}
              x1={cx}
              y1={cy}
              x2={edge.x}
              y2={edge.y}
              stroke="#94a3b8"
              strokeWidth={h % 3 === 0 ? 1.5 : 1}
            />
          );
        })}

        {/* Center hub */}
        <circle cx={cx} cy={cy} r="5" fill="#0b1d33" />

        {/* Numbered points 1..5 */}
        {markers.map((m) => {
          const p = pt(m.hour, r);
          const lp = pt(m.hour, labelR);
          return (
            <g key={m.label}>
              <circle cx={p.x} cy={p.y} r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.8" />
              <text
                x={lp.x}
                y={lp.y + 4.5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill="#0b1d33"
              >
                {m.label}
              </text>
            </g>
          );
        })}

        {/* Initial point B at bottom (6 o'clock) */}
        <circle cx={startB.x} cy={startB.y} r="6.5" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
        <text x={cx} y={cy + r + 24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f766e">
          Posisi awal titik B
        </text>
        <text x={cx} y={cy + r + 39} textAnchor="middle" fontSize="10" fill="#475569">
          (12 sektor sama besar)
        </text>
      </svg>
    </div>
  );
};
