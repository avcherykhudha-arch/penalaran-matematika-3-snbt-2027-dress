import React from 'react';
import { Check, Flag, X } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/cbt';
import { WheelPositionsDiagram } from './StimulusDiagrams';

interface QuestionCardProps {
  question: QuestionItem;
  selectedAnswer: OptionKey | undefined;
  matrixSelection: Record<string, 'Mungkin' | 'Tidak Mungkin' | undefined>;
  isFlagged: boolean;
  isReviewMode: boolean;
  onSelectAnswer: (questionId: number, key: OptionKey) => void;
  onMatrixRowSelect: (
    questionId: number,
    rowId: string,
    value: 'Mungkin' | 'Tidak Mungkin'
  ) => void;
  onToggleFlag: (questionId: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  matrixSelection,
  isFlagged,
  isReviewMode,
  onSelectAnswer,
  onMatrixRowSelect,
  onToggleFlag,
}) => {
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = isAnswered && selectedAnswer === question.correctAnswer;

  let outlineVariant = 'default';
  if (isReviewMode && isAnswered) {
    outlineVariant = isCorrect ? 'correct' : 'wrong';
  } else if (isFlagged) {
    outlineVariant = 'flagged';
  } else if (isAnswered) {
    outlineVariant = 'answered';
  }

  return (
    <div
      className="question-beam-box"
      data-variant={outlineVariant}
      data-testid={`question-card-${question.id}`}
    >
      <div className="question-beam-inner p-5 sm:p-6">
        {/* Card header */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg bg-[#0B1D33] px-2.5 font-display text-sm font-bold text-white tabular-nums">
              {question.id}
            </span>
            <span className="text-xs font-semibold text-sky-900">{question.difficultyLabel}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-xs font-medium text-slate-600">
              {question.type === 'matrix-choice'
                ? 'Tabel Klasifikasi + Pilihan Ganda'
                : 'Pilihan Ganda'}
            </span>
            {isReviewMode && (
              <>
                <span aria-hidden="true" className="text-slate-300">·</span>
                {isAnswered ? (
                  isCorrect ? (
                    <span className="text-xs font-bold text-emerald-700">✓ Benar</span>
                  ) : (
                    <span className="text-xs font-bold text-rose-700">
                      ✗ Salah (Kunci {question.correctAnswer})
                    </span>
                  )
                ) : (
                  <span className="text-xs font-bold text-slate-600">
                    Belum dijawab (Kunci {question.correctAnswer})
                  </span>
                )}
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(question.id)}
            aria-pressed={isFlagged}
            aria-label={
              isFlagged
                ? `Hapus tanda tinjau soal ${question.id}`
                : `Tandai soal ${question.id} untuk ditinjau`
            }
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isFlagged
                ? 'border-amber-400 bg-amber-50 text-amber-900'
                : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:bg-amber-50/50 hover:text-amber-800'
            }`}
          >
            <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
            <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <p className="text-base font-medium leading-[1.7] text-[#0B1D33] sm:text-[17px]">
          {question.prompt}
        </p>

        {/* Individual Sub-Diagram (e.g., Q16 Wheel III 12-sector diagram) */}
        {question.subDiagramId === 'wheel-positions' && <WheelPositionsDiagram />}

        {/* Interactive Classification Table (Q20 matching PDF!) */}
        {question.matrixConfig && (
          <div className="my-5 overflow-hidden rounded-xl border border-sky-200 bg-white">
            <p className="border-b border-sky-100 bg-sky-50/70 px-4 py-2.5 text-xs font-semibold text-sky-900">
              {question.matrixConfig.instruction}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[340px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                    <th className="px-4 py-3">Pernyataan</th>
                    {question.matrixConfig.columns.map((col) => (
                      <th key={col} className="w-[116px] px-3 py-3 text-center whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {question.matrixConfig.rows.map((row) => {
                    const rowVal = matrixSelection[row.id];
                    return (
                      <tr
                        key={row.id}
                        className="border-b border-slate-100 last:border-b-0 hover:bg-sky-50/30"
                      >
                        <td className="px-4 py-3 font-medium text-slate-800">{row.statement}</td>
                        {question.matrixConfig!.columns.map((col) => {
                          const isSelectedCell = rowVal === col;
                          return (
                            <td key={col} className="px-3 py-2.5 text-center">
                              <button
                                type="button"
                                onClick={() => onMatrixRowSelect(question.id, row.id, col)}
                                aria-label={`${row.statement}: ${col}`}
                                aria-pressed={isSelectedCell}
                                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-all ${
                                  isSelectedCell
                                    ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                                    : 'border-slate-300 bg-white text-transparent hover:border-sky-400'
                                }`}
                              >
                                <Check className="h-4.5 w-4.5" strokeWidth={3} />
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Answer Options A - E */}
        <div
          className="mt-5 grid grid-cols-1 gap-2.5"
          role="radiogroup"
          aria-label={`Pilihan jawaban soal ${question.id}`}
        >
          {question.options.map((opt) => {
            const isSelected = selectedAnswer === opt.key;
            const isRightOpt = opt.key === question.correctAnswer;

            let optionStyles =
              'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/60';
            let badgeStyles = 'bg-slate-100 text-slate-700 border-slate-200';

            if (isReviewMode) {
              if (isRightOpt) {
                optionStyles = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                badgeStyles = 'bg-emerald-600 text-white border-emerald-600';
              } else if (isSelected && !isRightOpt) {
                optionStyles = 'border-rose-400 bg-rose-50 text-rose-950';
                badgeStyles = 'bg-rose-600 text-white border-rose-600';
              }
            } else if (isSelected) {
              optionStyles =
                'border-sky-600 bg-gradient-to-r from-sky-50 to-teal-50 text-[#0B1D33] font-semibold ring-1 ring-sky-500/40';
              badgeStyles = 'bg-sky-600 text-white border-sky-600';
            }

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectAnswer(question.id, opt.key)}
                className={`flex min-h-[48px] w-full items-center gap-3.5 rounded-xl border px-4 py-2.5 text-left text-[15px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-base ${optionStyles}`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-display text-sm font-bold transition-colors ${badgeStyles}`}
                >
                  {opt.key}
                </span>
                <span className="flex-1 leading-snug">{opt.label}</span>
                {isReviewMode && isRightOpt && (
                  <Check className="h-5 w-5 shrink-0 text-emerald-600" />
                )}
                {isReviewMode && isSelected && !isRightOpt && (
                  <X className="h-5 w-5 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
