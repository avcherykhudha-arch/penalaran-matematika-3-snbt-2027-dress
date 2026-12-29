import React from 'react';
import { Award, CheckCircle2, Eye, RotateCcw, Target, XCircle, MinusCircle } from 'lucide-react';
import type { IRTResultSummary } from '../types/cbt';

interface ResultsPageProps {
  result: IRTResultSummary;
  onReview: () => void;
  onRetry: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ result, onReview, onRetry }) => {
  // Normalized angle for 200..800 semicircular gauge
  const scoreRatio = Math.max(0, Math.min(1, (result.score - 200) / 600));
  const arcLen = Math.PI * 100; // semicircle radius = 100
  const dashOffset = arcLen * (1 - scoreRatio);

  const scoreTone =
    result.score >= 700
      ? 'text-teal-700'
      : result.score >= 600
      ? 'text-sky-700'
      : result.score >= 500
      ? 'text-blue-700'
      : result.score >= 400
      ? 'text-amber-700'
      : 'text-rose-700';

  return (
    <div className="min-h-screen bg-[#F4F8FC] pb-16">
      {/* Clean Header */}
      <header className="border-b border-sky-200/80 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
          <div>
            <p className="font-display text-sm font-extrabold tracking-tight text-[#0B1D33] sm:text-base">
              PENALARAN MATEMATIKA GACOR MISTER JONAS 3
            </p>
            <p className="text-xs font-medium text-teal-700">
              Laporan Hasil Try Out · Estimasi Skor IRT Simulasi
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReview}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-700 whitespace-nowrap"
            >
              <Eye className="h-4 w-4" />
              <span>Tinjau Jawaban</span>
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Ulangi Try Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-8 sm:px-8">
        {/* Hero Score Card */}
        <section className="overflow-hidden rounded-2xl border border-sky-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Semicircle Gauge */}
            <div className="flex flex-col items-center md:col-span-5">
              <p className="text-xs font-bold tracking-wider text-sky-800">
                ESTIMASI SKOR IRT SIMULASI
              </p>
              <svg viewBox="0 0 260 150" className="mt-2 h-auto w-full max-w-[280px]" role="img" aria-label={`Skor estimasi IRT simulasi ${result.score} dari rentang 200 sampai 800`}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="50%" stopColor="#0284c7" />
                    <stop offset="100%" stopColor="#0d9488" />
                  </linearGradient>
                </defs>
                <path
                  d="M 30 128 A 100 100 0 0 1 230 128"
                  fill="none"
                  stroke="#e2eef7"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <path
                  d="M 30 128 A 100 100 0 0 1 230 128"
                  fill="none"
                  stroke="url(#scoreGrad)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray={arcLen}
                  strokeDashoffset={dashOffset}
                />
                <text
                  x="130"
                  y="112"
                  textAnchor="middle"
                  fontFamily="Outfit, sans-serif"
                  fontSize="44"
                  fontWeight="800"
                  fill="#0b1d33"
                >
                  {result.score}
                </text>
                <text x="30" y="146" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
                  200
                </text>
                <text x="130" y="146" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
                  500
                </text>
                <text x="230" y="146" textAnchor="middle" fontSize="11" fontWeight="600" fill="#64748b">
                  800
                </text>
              </svg>

              <p className="mt-1 text-center text-xs text-slate-500 tabular-nums">
                Model 3PL ({result.estimationMethod}) · θ = {result.theta.toFixed(2)} (SE ±{' '}
                {result.se.toFixed(2)})
              </p>
            </div>

            {/* Category & Counts */}
            <div className="space-y-4 md:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-slate-500">
                  <Award className="h-4 w-4 text-teal-600" />
                  <span>KATEGORI PERFORMA</span>
                </div>
                <h1 className={`mt-1 font-display text-2xl font-extrabold sm:text-3xl ${scoreTone}`}>
                  {result.category}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {result.categorySummary}
                </p>
              </div>

              {/* 4 Key Stats */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Benar</span>
                  </div>
                  <p className="mt-1 font-display text-2xl font-extrabold text-emerald-950 tabular-nums">
                    {result.correctCount}
                  </p>
                </div>

                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Salah</span>
                  </div>
                  <p className="mt-1 font-display text-2xl font-extrabold text-rose-950 tabular-nums">
                    {result.wrongCount}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <MinusCircle className="h-3.5 w-3.5" />
                    <span>Kosong</span>
                  </div>
                  <p className="mt-1 font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                    {result.unansweredCount}
                  </p>
                </div>

                <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                    <Target className="h-3.5 w-3.5" />
                    <span>Ketepatan</span>
                  </div>
                  <p className="mt-1 font-display text-2xl font-extrabold text-sky-950 tabular-nums">
                    {result.accuracy}%
                  </p>
                </div>
              </div>

              <p className="rounded-lg border border-amber-200/90 bg-amber-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950">
                <strong>Catatan Metodologi:</strong> Nilai ini merupakan{' '}
                <strong>ESTIMASI SKOR IRT SIMULASI</strong> menggunakan model 3PL (parameter
                a, b, c hasil kalibrasi desain soal internal, estimasi MLE dengan fallback Bayesian
                EAP untuk pola jawaban ekstrem), <strong>bukan</strong> skor resmi SNBT/SNPMB.
              </p>
            </div>
          </div>
        </section>

        {/* Topic Breakdown Bar Visualization */}
        <section className="rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#0B1D33]">
            Analisis Kemampuan per Kelompok Materi
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Persentase jawaban benar dibandingkan rata-rata tingkat kesulitan (b) setiap kelompok
            stimulus.
          </p>

          <div className="mt-5 space-y-4">
            {result.topicBreakdowns.map((tb) => (
              <div key={tb.topic} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="font-semibold text-[#0B1D33]">{tb.topic}</span>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {tb.correct}/{tb.total} benar · {tb.accuracy}% · b̄ = {tb.avgDifficulty.toFixed(2)}
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      tb.accuracy >= 75
                        ? 'bg-gradient-to-r from-sky-500 to-teal-500'
                        : tb.accuracy >= 50
                        ? 'bg-gradient-to-r from-blue-500 to-sky-400'
                        : 'bg-gradient-to-r from-amber-500 to-rose-500'
                    }`}
                    style={{ width: `${tb.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section className="rounded-2xl border border-sky-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#0B1D33]">
            Rekomendasi Peningkatan Kemampuan
          </h2>
          <ul className="mt-4 space-y-3">
            {result.recommendations.map((rec, idx) => (
              <li
                key={idx}
                className="flex gap-3 rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3 text-sm leading-relaxed text-slate-800"
              >
                <span className="mt-0.5 font-mono text-xs font-bold text-teal-700 tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onReview}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 via-sky-600 to-teal-600 px-7 py-3 font-display text-sm font-bold text-white shadow-md transition-all hover:brightness-105"
            >
              <Eye className="h-4 w-4" />
              <span>TINJAU JAWABAN &amp; PEMBAHASAN</span>
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>ULANGI TRY OUT</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
