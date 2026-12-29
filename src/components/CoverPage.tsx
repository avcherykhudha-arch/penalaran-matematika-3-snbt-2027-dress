import React from 'react';
import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';

interface CoverPageProps {
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStart: () => void;
  onReset: () => void;
}

export const CoverPage: React.FC<CoverPageProps> = ({
  hasSavedProgress,
  answeredCount,
  totalQuestions,
  isFullscreen,
  onToggleFullscreen,
  onStart,
  onReset,
}) => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F2F8FF] to-[#E6F7F6] text-[#0B1D33]">
      {/* Animated subtle mathematical blueprint grid */}
      <div className="cover-blueprint-grid pointer-events-none absolute inset-0 opacity-75" />

      {/* Soft ambient radial highlights */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-sky-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full bg-teal-300/25 blur-3xl" />

      {/* Minimal Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
        <div className="font-display text-sm font-bold tracking-wide text-sky-900 whitespace-nowrap shrink-0">
          SNBT 2027 · CBT HOTS
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-white/80 px-3.5 py-2 text-xs font-semibold text-sky-900 backdrop-blur-sm transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar Penuh' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main Hero Split */}
      <main className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-6 sm:px-10 lg:min-h-[calc(100vh-88px)] lg:grid-cols-12 lg:gap-12 lg:pb-12 lg:pt-2">
        {/* Left: Editorial Typography & Primary CTA */}
        <section className="lg:col-span-7">
          <p className="mb-3 text-sm font-semibold tracking-wider text-teal-700">
            LATIHAN DAN TRY OUT SNBT 2027 · HIGHER ORDER THINKING SKILLS
          </p>

          <h1
            className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-[#0B1D33]"
            style={{ textWrap: 'balance' }}
          >
            PENALARAN MATEMATIKA{' '}
            <span className="bg-gradient-to-r from-blue-700 via-sky-600 to-teal-600 bg-clip-text text-transparent">
              GACOR MISTER JONAS 3
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
            &ldquo;Bukan Sekadar Menghitung, tetapi Membuktikan Kemampuan Bernalar!&rdquo;
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Simulasi CBT interaktif berisi 20 soal Penalaran Matematika HOTS dalam 5 kelompok
            stimulus autentik (narasi, diagram optik, peta grid koordinat, mekanisme roda, dan
            tabel klasifikasi), dilengkapi narator bilingual, pembahasan 8 tahap, serta estimasi
            skor IRT simulasi skala 200–800.
          </p>

          {/* Unboxed clean metadata specs */}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-sky-200/80 py-3.5 text-sm font-semibold text-sky-950 tabular-nums">
            <span>20 Soal HOTS</span>
            <span aria-hidden="true" className="text-sky-400">·</span>
            <span>5 Kelompok Stimulus</span>
            <span aria-hidden="true" className="text-sky-400">·</span>
            <span>Skor IRT 200–800</span>
            <span aria-hidden="true" className="text-sky-400">·</span>
            <span>Narator ID/EN</span>
          </div>

          {/* Primary Action */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-700 via-sky-600 to-teal-600 px-8 py-3.5 font-display text-base font-bold tracking-wide text-white shadow-lg shadow-sky-600/25 transition-all hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap"
            >
              <span>
                {hasSavedProgress && answeredCount > 0
                  ? 'LANJUTKAN LATIHAN'
                  : 'MULAI LATIHAN'}
              </span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>

            {hasSavedProgress && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Progres ({answeredCount}/{totalQuestions})</span>
              </button>
            )}
          </div>
        </section>

        {/* Right: Futuristic Mathematical Geometry Showcase SVG */}
        <section className="lg:col-span-5" aria-hidden="true">
          <div className="animate-float-gentle relative mx-auto max-w-[440px] rounded-2xl border border-sky-200/90 bg-white/85 p-5 shadow-xl shadow-sky-900/10 backdrop-blur-md">
            <svg viewBox="0 0 380 340" className="h-auto w-full">
              <defs>
                <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1d4ed8" />
                  <stop offset="50%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0d9488" />
                </linearGradient>
                <linearGradient id="fillArea" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Coordinate frame */}
              <rect x="14" y="14" width="352" height="312" rx="14" fill="#f6faff" stroke="#dbeafe" />
              {[60, 108, 156, 204, 252, 300].map((v) => (
                <line key={`vx-${v}`} x1={v} y1="28" x2={v} y2="306" stroke="#e2eefb" strokeWidth="1" />
              ))}
              {[58, 106, 154, 202, 250, 298].map((h) => (
                <line key={`hy-${h}`} x1="28" y1={h} x2="352" y2={h} stroke="#e2eefb" strokeWidth="1" />
              ))}

              {/* IRT-inspired S-curve */}
              <path
                d="M 38 276 C 110 272, 140 230, 188 158 C 236 86, 268 58, 342 52 L 342 280 L 38 280 Z"
                fill="url(#fillArea)"
              />
              <path
                d="M 38 276 C 110 272, 140 230, 188 158 C 236 86, 268 58, 342 52"
                fill="none"
                stroke="url(#curveGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Geometric construction circle & triangle */}
              <circle cx="190" cy="160" r="68" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="5 4" />
              <polygon
                points="142,208 242,208 190,98"
                fill="rgba(2,132,199,0.08)"
                stroke="#0284c7"
                strokeWidth="1.8"
              />

              {/* Axes */}
              <line x1="34" y1="280" x2="348" y2="280" stroke="#0b1d33" strokeWidth="1.6" />
              <line x1="38" y1="32" x2="38" y2="284" stroke="#0b1d33" strokeWidth="1.6" />

              {/* Points on curve */}
              <circle cx="122" cy="242" r="4.5" fill="#1d4ed8" stroke="#fff" strokeWidth="1.8" />
              <circle cx="188" cy="158" r="6" fill="#0d9488" stroke="#fff" strokeWidth="2" />
              <circle cx="256" cy="76" r="4.5" fill="#0284c7" stroke="#fff" strokeWidth="1.8" />

              {/* Subtle math typography with clean backing */}
              <rect x="48" y="29" width="248" height="22" rx="4" fill="#f6faff" fillOpacity="0.95" />
              <text x="54" y="45" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="600" fill="#0369a1">
                P(θ) = c + (1−c) / (1 + e⁻ᵃ⁽ᶿ⁻ᵇ⁾)
              </text>
              <rect x="200" y="146" width="54" height="19" rx="4" fill="#f6faff" fillOpacity="0.95" />
              <text x="205" y="160" fontFamily="IBM Plex Mono, monospace" fontSize="11.5" fontWeight="600" fill="#0f766e">
                (θ, b)
              </text>
              <text x="236" y="266" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#334155">
                d = √(Δx² + Δy²)
              </text>
              <text x="54" y="302" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#475569">
                KPK(12,8,9) = 72
              </text>
              <text x="206" y="302" fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fontWeight="600" fill="#475569">
                FPB(840,720) = 120
              </text>
            </svg>

            <div className="mt-3 flex items-center justify-between border-t border-sky-100 pt-3 text-xs font-medium text-slate-600 tabular-nums">
              <span>Model 3PL · Estimasi MLE / EAP</span>
              <span className="font-semibold text-teal-700">Skala 200 – 800</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
