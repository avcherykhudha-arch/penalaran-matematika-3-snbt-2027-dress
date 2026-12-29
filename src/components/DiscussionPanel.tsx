import React from 'react';
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Sparkles, Zap } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/cbt';
import { NarratorBar } from './NarratorBar';

interface DiscussionPanelProps {
  questions: QuestionItem[];
  answers: Record<number, OptionKey | undefined>;
  isOpen: boolean;
  onToggle: () => void;
  slideKey: string;
}

function buildDiscussionSpeech(q: QuestionItem): string {
  return [
    `Pembahasan Soal nomor ${q.id}.`,
    `Kunci jawaban yang benar adalah ${q.correctAnswer}. ${q.discussion.correctExplanation}`,
    `Informasi penting: ${q.discussion.keyInfo.join('. ')}.`,
    `Konsep matematika: ${q.discussion.concept}.`,
    `Penyelesaian formal: ${q.discussion.formalSteps.join('. ')}.`,
    `Mengapa benar: ${q.discussion.whyCorrect}`,
    `Trik cepat: ${q.discussion.quickTrick}`,
    `Tips gacor: ${q.discussion.gacorTips}`,
  ].join(' ');
}

export const DiscussionPanel: React.FC<DiscussionPanelProps> = ({
  questions,
  answers,
  isOpen,
  onToggle,
  slideKey,
}) => {
  return (
    <section className="mt-8" aria-label="Pembahasan Kelompok Soal">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-700 via-blue-700 to-teal-700 px-7 py-3 font-display text-sm font-bold tracking-wide text-white shadow-md shadow-sky-900/20 transition-all hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <BookOpen className="h-4.5 w-4.5" />
          <span>{isOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
          {isOpen ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
        </button>
      </div>

      {isOpen && (
        <div className="mt-6 space-y-6">
          {questions.map((q) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            const correctOption = q.options.find((o) => o.key === q.correctAnswer);

            return (
              <article
                key={`disc-${q.id}`}
                className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 bg-gradient-to-r from-sky-50 to-teal-50/70 px-5 py-3.5 sm:px-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-base font-bold text-[#0B1D33]">
                      Pembahasan Soal {q.id}
                    </h3>
                    <span className="text-xs font-medium text-slate-500">·</span>
                    <span className="text-xs font-semibold text-sky-800">{q.difficultyLabel}</span>
                    <span className="text-xs font-medium text-slate-500">·</span>
                    <span className="text-xs font-semibold text-teal-800 tabular-nums">
                      Parameter b = {q.irt.b.toFixed(2)}
                    </span>
                  </div>

                  <div className="text-xs font-bold">
                    {userAnswer === undefined ? (
                      <span className="text-slate-600">Status: Belum dijawab</span>
                    ) : isCorrect ? (
                      <span className="text-emerald-700">✓ Jawaban Anda Benar ({userAnswer})</span>
                    ) : (
                      <span className="text-rose-700">
                        ✗ Jawaban Anda: {userAnswer} (Kunci: {q.correctAnswer})
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  {/* Audio narrator for this discussion */}
                  <NarratorBar
                    textToRead={buildDiscussionSpeech(q)}
                    slideKey={`${slideKey}-disc-${q.id}`}
                    label={`Narator Pembahasan Soal ${q.id}`}
                    compact
                  />

                  {/* 1. Kunci Jawaban */}
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3.5">
                    <p className="text-xs font-bold tracking-wide text-emerald-800">
                      1. Kunci Jawaban Benar
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold text-emerald-950">
                      {q.correctAnswer}. {correctOption?.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                      {q.discussion.correctExplanation}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* 2. Informasi Penting */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <p className="text-xs font-bold tracking-wide text-sky-900">
                        2. Informasi Penting dari Stimulus
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-700">
                        {q.discussion.keyInfo.map((info, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="font-bold text-sky-600">•</span>
                            <span>{info}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* 3. Konsep Matematika */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <p className="text-xs font-bold tracking-wide text-sky-900">
                        3. Konsep Matematika yang Digunakan
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {q.discussion.concept}
                      </p>
                    </div>
                  </div>

                  {/* 4. Penyelesaian Formal */}
                  <div className="rounded-xl border border-sky-200/80 bg-[#F8FBFF] p-4 sm:p-5">
                    <p className="text-xs font-bold tracking-wide text-sky-900">
                      4. Penyelesaian Formal &amp; Bertahap
                    </p>
                    <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
                      {q.discussion.formalSteps.map((step, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span className="font-mono text-xs font-bold text-sky-700 mt-0.5 tabular-nums shrink-0">
                            {idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* 5. Alasan Benar */}
                  <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 p-4">
                    <p className="text-xs font-bold tracking-wide text-teal-900">
                      5. Mengapa Jawaban Tersebut Benar?
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                      {q.discussion.whyCorrect}
                    </p>
                  </div>

                  {/* 6. Analisis Pengecoh */}
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-bold tracking-wide text-slate-800">
                      6. Analisis Kesalahan Pilihan Jawaban Lainnya
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.discussion.distractorAnalysis.map((d) => (
                        <div
                          key={d.option}
                          className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                        >
                          <span className="font-bold text-rose-700">Opsi {d.option}:</span>{' '}
                          {d.reason}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 7. Trik Cepat & 8. Tips Gacor */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-900">
                        <Zap className="h-4 w-4 text-amber-600" />
                        <span>7. TRIK CEPAT</span>
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
                        {q.discussion.quickTrick}
                      </p>
                    </div>

                    <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-blue-900">
                        <Sparkles className="h-4 w-4 text-blue-600" />
                        <span>8. TIPS GACOR</span>
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-blue-950">
                        {q.discussion.gacorTips}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          <div className="flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-center text-xs font-medium text-sky-900">
            <Lightbulb className="h-4 w-4 text-teal-600 shrink-0" />
            <span>
              Tip belajar: pahami alasan mengapa opsi pengecoh salah agar kebal terhadap jebakan
              pola soal HOTS SNBT 2027.
            </span>
          </div>
        </div>
      )}
    </section>
  );
};
