import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { QUESTIONS, STIMULUS_GROUPS } from './data/questions';
import type { AppView, OptionKey, QuestionItem, UserProgressState } from './types/cbt';
import { calculateIRTResult } from './utils/irt';
import { CoverPage } from './components/CoverPage';
import {
  CityGridMapDiagram,
  LocomotiveWheelsDiagram,
  OpticsShadowDiagram,
} from './components/StimulusDiagrams';
import { NarratorBar } from './components/NarratorBar';
import { QuestionCard } from './components/QuestionCard';
import { DiscussionPanel } from './components/DiscussionPanel';
import { ConfirmModal } from './components/ConfirmModal';
import { ResultsPage } from './components/ResultsPage';

const STORAGE_KEY = 'pm_gacor_jonas3_progress_v1';

const EMPTY_PROGRESS: UserProgressState = {
  answers: {},
  matrixSelections: {},
  flagged: {},
  currentGroupIndex: 0,
  hasStarted: false,
  isSubmitted: false,
};

function loadInitialProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      matrixSelections:
        parsed.matrixSelections && typeof parsed.matrixSelections === 'object'
          ? parsed.matrixSelections
          : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      currentGroupIndex:
        typeof parsed.currentGroupIndex === 'number' &&
        parsed.currentGroupIndex >= 0 &&
        parsed.currentGroupIndex < STIMULUS_GROUPS.length
          ? parsed.currentGroupIndex
          : 0,
      hasStarted: Boolean(parsed.hasStarted),
      isSubmitted: Boolean(parsed.isSubmitted),
      submittedAt: parsed.submittedAt,
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function buildGroupSpeech(groupIdx: number, groupQuestions: QuestionItem[]): string {
  const group = STIMULUS_GROUPS[groupIdx];
  const parts: string[] = [
    `${group.code}. ${group.title}.`,
    ...group.paragraphs,
    group.stimulusSpeechDescription,
  ];

  for (const q of groupQuestions) {
    parts.push(`Soal nomor ${q.id}. ${q.prompt}`);
    if (q.subDiagramSpeech) parts.push(q.subDiagramSpeech);
    if (q.matrixConfig) {
      q.matrixConfig.rows.forEach((r, idx) => {
        parts.push(`Pernyataan ${idx + 1}: ${r.statement}.`);
      });
    }
    const optsText = q.options.map((o) => `Pilihan ${o.key}: ${o.label}`).join('. ');
    parts.push(optsText);
  }
  return parts.join(' ');
}

export default function App() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadInitialProgress());
  const [view, setView] = useState<AppView>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return 'exam';
    const initial = loadInitialProgress();
    if (initial.isSubmitted) return 'results';
    return 'cover';
  });
  const [isReviewMode, setIsReviewMode] = useState<boolean>(false);
  const [openDiscussions, setOpenDiscussions] = useState<Record<string, boolean>>({});
  const [showFinishModal, setShowFinishModal] = useState<boolean>(false);
  const [showResetModal, setShowResetModal] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Auto-save progress to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress]);

  // Keep Fullscreen state synchronized with browser Esc key
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Browser/iframe policy may block fullscreen silently
    }
  }, []);

  const currentGroup = STIMULUS_GROUPS[progress.currentGroupIndex];
  const groupQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.groupId === currentGroup.id),
    [currentGroup.id]
  );

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => progress.answers[q.id] !== undefined).length,
    [progress.answers]
  );
  const flaggedCount = useMemo(
    () => QUESTIONS.filter((q) => Boolean(progress.flagged[q.id])).length,
    [progress.flagged]
  );
  const unansweredCount = QUESTIONS.length - answeredCount;
  const hasSavedProgress =
    progress.hasStarted || answeredCount > 0 || flaggedCount > 0 || progress.isSubmitted;

  const irtResult = useMemo(
    () => calculateIRTResult(QUESTIONS, progress.answers),
    [progress.answers]
  );

  const handleStart = () => {
    setProgress((prev) => ({ ...prev, hasStarted: true }));
    setIsReviewMode(progress.isSubmitted);
    setView(progress.isSubmitted ? 'results' : 'exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (questionId: number, key: OptionKey) => {
    const q = QUESTIONS.find((item) => item.id === questionId);
    setProgress((prev) => {
      const nextMatrix = { ...prev.matrixSelections };
      // Keep Q20 table synced when user clicks option A..E
      if (q?.matrixConfig) {
        const tuple = q.matrixConfig.optionMapping[key];
        const rowMap: Record<string, 'Mungkin' | 'Tidak Mungkin'> = {};
        q.matrixConfig.rows.forEach((row, idx) => {
          rowMap[row.id] = tuple[idx];
        });
        nextMatrix[questionId] = rowMap;
      }
      return {
        ...prev,
        hasStarted: true,
        answers: { ...prev.answers, [questionId]: key },
        matrixSelections: nextMatrix,
      };
    });
  };

  const handleMatrixRowSelect = (
    questionId: number,
    rowId: string,
    value: 'Mungkin' | 'Tidak Mungkin'
  ) => {
    const q = QUESTIONS.find((item) => item.id === questionId);
    if (!q?.matrixConfig) return;

    setProgress((prev) => {
      const currentRows = { ...(prev.matrixSelections[questionId] ?? {}), [rowId]: value };
      const tuple = q.matrixConfig!.rows.map((r) => currentRows[r.id]);
      let matchedKey: OptionKey | undefined = prev.answers[questionId];

      // Auto-select matching A-E option when all 3 rows are chosen
      if (tuple.every((v) => v !== undefined)) {
        const entry = (Object.entries(q.matrixConfig!.optionMapping) as [
          OptionKey,
          ('Mungkin' | 'Tidak Mungkin')[],
        ][]).find(([, mapTuple]) => mapTuple.every((val, i) => val === tuple[i]));
        matchedKey = entry ? entry[0] : undefined;
      }

      return {
        ...prev,
        hasStarted: true,
        matrixSelections: { ...prev.matrixSelections, [questionId]: currentRows },
        answers: { ...prev.answers, [questionId]: matchedKey },
      };
    });
  };

  const handleToggleFlag = (questionId: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [questionId]: !prev.flagged[questionId] },
    }));
  };

  const goToGroup = (idx: number, scrollToQuestionId?: number) => {
    if (idx < 0 || idx >= STIMULUS_GROUPS.length) return;
    // Cancel any active speech before switching slide
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setProgress((prev) => ({ ...prev, currentGroupIndex: idx }));

    if (scrollToQuestionId) {
      window.setTimeout(() => {
        const el = document.querySelector(`[data-testid="question-card-${scrollToQuestionId}"]`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmFinish = () => {
    setShowFinishModal(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setProgress((prev) => ({
      ...prev,
      isSubmitted: true,
      submittedAt: new Date().toISOString(),
    }));
    setIsReviewMode(true);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewFromResults = () => {
    // Open all discussion panels automatically in review mode
    const allOpen: Record<string, boolean> = {};
    STIMULUS_GROUPS.forEach((g) => {
      allOpen[g.id] = true;
    });
    setOpenDiscussions(allOpen);
    setIsReviewMode(true);
    setProgress((prev) => ({ ...prev, currentGroupIndex: 0 }));
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    setShowResetModal(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setProgress({ ...EMPTY_PROGRESS, hasStarted: view === 'exam' });
    setOpenDiscussions({});
    setIsReviewMode(false);
    if (view === 'results') {
      setView('exam');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGroupDiscussion = (groupId: string) => {
    setOpenDiscussions((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const groupSpeechScript = useMemo(
    () => buildGroupSpeech(progress.currentGroupIndex, groupQuestions),
    [progress.currentGroupIndex, groupQuestions]
  );

  // ==================== COVER VIEW ====================
  if (view === 'cover') {
    return (
      <>
        <CoverPage
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          totalQuestions={QUESTIONS.length}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          onStart={handleStart}
          onReset={() => setShowResetModal(true)}
        />
        <ConfirmModal
          isOpen={showResetModal}
          title="Konfirmasi Reset Progres"
          message="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
          confirmLabel="Ya, Reset Progres"
          danger
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  // ==================== RESULTS VIEW ====================
  if (view === 'results') {
    return (
      <>
        <ResultsPage
          result={irtResult}
          onReview={handleReviewFromResults}
          onRetry={() => setShowResetModal(true)}
        />
        <ConfirmModal
          isOpen={showResetModal}
          title="Konfirmasi Reset Progres"
          message="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
          confirmLabel="Ya, Ulangi dari Awal"
          danger
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  // ==================== CBT EXAM WORKSPACE ====================
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FC] text-[#0B1D33]">
      {/* Sticky Top Control Bar (compact for mobile <=15% height) */}
      <header className="sticky top-0 z-30 border-b border-sky-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Left: Brand & Back to Cover */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setView('cover')}
              aria-label="Kembali ke halaman cover"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-sky-900 transition-colors hover:bg-sky-100"
            >
              <Home className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-xs font-extrabold tracking-tight text-[#0B1D33] sm:text-sm">
                GACOR MISTER JONAS 3
              </p>
              <p className="hidden text-[11px] font-medium text-teal-700 sm:block tabular-nums">
                Terjawab {answeredCount}/{QUESTIONS.length}
                {flaggedCount > 0 ? ` · Ditandai ${flaggedCount}` : ''}
                {isReviewMode ? ' · Mode Tinjau' : ''}
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-800"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              aria-label="Reset progres"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset Progres</span>
            </button>

            {isReviewMode ? (
              <button
                type="button"
                onClick={() => setView('results')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-700 to-teal-600 px-3.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105 whitespace-nowrap"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Lihat Skor</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowFinishModal(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-700 to-teal-600 px-3.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105 whitespace-nowrap"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Selesai</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Motivational Header Banner (unique per slide!) */}
      <div className="border-b border-sky-200/70 bg-gradient-to-r from-[#0B1D33] via-[#0C3559] to-[#0E5A64] px-4 py-2.5 text-center text-white">
        <p className="mx-auto max-w-4xl text-xs font-medium italic tracking-wide sm:text-sm">
          &ldquo;{currentGroup.headerMotivation}&rdquo;
        </p>
      </div>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-6">
        {/* Stimulus Group Tabs + Compact 20-Number Navigator */}
        <section
          aria-label="Navigasi Kelompok dan Nomor Soal"
          className="mb-6 rounded-2xl border border-sky-200/90 bg-white p-4 shadow-sm"
        >
          {/* Group slide selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {STIMULUS_GROUPS.map((g, idx) => {
                const isActive = idx === progress.currentGroupIndex;
                const grpAnswered = g.questionIds.filter(
                  (id) => progress.answers[id] !== undefined
                ).length;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => goToGroup(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap tabular-nums ${
                      isActive
                        ? 'bg-[#0B1D33] text-white shadow-sm'
                        : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
                    }`}
                  >
                    {g.code} ({grpAnswered}/{g.questionIds.length})
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-semibold text-slate-600 tabular-nums">
              Progres: <span className="text-teal-700">{answeredCount} dijawab</span> ·{' '}
              <span className="text-slate-500">{unansweredCount} kosong</span>
              {flaggedCount > 0 && (
                <>
                  {' '}
                  · <span className="text-amber-700">{flaggedCount} ditandai</span>
                </>
              )}
            </p>
          </div>

          {/* 20 Question Number Buttons */}
          <div className="slim-scroll mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {QUESTIONS.map((q) => {
              const gIdx = STIMULUS_GROUPS.findIndex((g) => g.id === q.groupId);
              const isInActiveGroup = gIdx === progress.currentGroupIndex;
              const isAnswered = progress.answers[q.id] !== undefined;
              const isFlag = Boolean(progress.flagged[q.id]);
              const isRight = isReviewMode && isAnswered && q.correctAnswer === progress.answers[q.id];
              const isWrong = isReviewMode && isAnswered && q.correctAnswer !== progress.answers[q.id];

              let btnClass = 'border-slate-200 bg-white text-slate-700 hover:border-sky-400';
              if (isReviewMode) {
                if (isRight) btnClass = 'border-emerald-500 bg-emerald-600 text-white';
                else if (isWrong) btnClass = 'border-rose-500 bg-rose-600 text-white';
              } else if (isFlag) {
                btnClass = 'border-amber-500 bg-amber-100 text-amber-950';
              } else if (isAnswered) {
                btnClass = 'border-teal-600 bg-teal-600 text-white';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goToGroup(gIdx, q.id)}
                  aria-label={`Ke soal nomor ${q.id}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${isFlag ? ', ditandai' : ''}`}
                  className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-all tabular-nums ${btnClass} ${
                    isInActiveGroup ? 'ring-2 ring-sky-500/70 ring-offset-1' : ''
                  }`}
                >
                  {q.id}
                  {isFlag && !isReviewMode && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-amber-500"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Narrator Control Bar for Current Stimulus Group */}
        <div className="mb-6">
          <NarratorBar
            textToRead={groupSpeechScript}
            slideKey={currentGroup.id}
            label={`Narator ${currentGroup.code} (Stimulus & Soal ${currentGroup.questionIds[0]}–${currentGroup.questionIds[currentGroup.questionIds.length - 1]})`}
          />
        </div>

        {/* Two-Column Split: Sticky Stimulus + Dependent Questions */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Stimulus Panel */}
          <aside className="rounded-2xl border border-sky-200 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-[76px] lg:col-span-5 lg:max-h-[calc(100vh-92px)] lg:overflow-y-auto slim-scroll">
            <div className="border-b border-sky-100 pb-3">
              <p className="text-xs font-bold tracking-wider text-teal-700">
                {currentGroup.code} · {currentGroup.stimulusType}
              </p>
              <h1 className="mt-1 font-display text-xl font-extrabold leading-snug text-[#0B1D33] sm:text-2xl">
                {currentGroup.title}
              </h1>
              <p className="mt-1 text-xs font-medium text-slate-500">{currentGroup.topic}</p>
            </div>

            <div className="mt-4 space-y-3.5 text-[15px] leading-[1.72] text-slate-800 sm:text-base">
              {currentGroup.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Authentic Visual Stimulus Diagrams matching PDF */}
            {currentGroup.diagramId && (
              <figure className="mt-5">
                {currentGroup.diagramId === 'optics-shadow' && <OpticsShadowDiagram />}
                {currentGroup.diagramId === 'city-grid-map' && <CityGridMapDiagram />}
                {currentGroup.diagramId === 'locomotive-wheels' && <LocomotiveWheelsDiagram />}
                {currentGroup.diagramCaption && (
                  <figcaption className="mt-2.5 text-center text-xs leading-relaxed text-slate-600">
                    {currentGroup.diagramCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </aside>

          {/* Right: Dependent Questions inside Mechanical Glowing Outline Boxes */}
          <section className="space-y-6 lg:col-span-7" aria-label={`Daftar soal ${currentGroup.code}`}>
            {groupQuestions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                selectedAnswer={progress.answers[q.id]}
                matrixSelection={progress.matrixSelections[q.id] ?? {}}
                isFlagged={Boolean(progress.flagged[q.id])}
                isReviewMode={isReviewMode}
                onSelectAnswer={handleSelectAnswer}
                onMatrixRowSelect={handleMatrixRowSelect}
                onToggleFlag={handleToggleFlag}
              />
            ))}
          </section>
        </div>

        {/* Bottom Prev / Next Group Navigation */}
        <nav
          aria-label="Navigasi slide stimulus"
          className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white p-4 shadow-sm"
        >
          <button
            type="button"
            disabled={progress.currentGroupIndex === 0}
            onClick={() => goToGroup(progress.currentGroupIndex - 1)}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Sebelumnya</span>
          </button>

          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Slide {progress.currentGroupIndex + 1} dari {STIMULUS_GROUPS.length} ·{' '}
            {currentGroup.code}
          </span>

          {progress.currentGroupIndex < STIMULUS_GROUPS.length - 1 ? (
            <button
              type="button"
              onClick={() => goToGroup(progress.currentGroupIndex + 1)}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0B1D33] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sky-900 whitespace-nowrap"
            >
              <span>Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => (isReviewMode ? setView('results') : setShowFinishModal(true))}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-teal-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:brightness-105 whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isReviewMode ? 'Lihat Hasil Skor' : 'Selesai Try Out'}</span>
            </button>
          )}
        </nav>

        {/* Expandable Discussion Panel right at bottom of every slide */}
        <DiscussionPanel
          questions={groupQuestions}
          answers={progress.answers}
          isOpen={Boolean(openDiscussions[currentGroup.id])}
          onToggle={() => toggleGroupDiscussion(currentGroup.id)}
          slideKey={currentGroup.id}
        />
      </main>

      {/* Motivational Footer Banner (unique per slide!) */}
      <footer className="mt-8 border-t border-sky-200/80 bg-white px-4 py-4 text-center">
        <p className="mx-auto max-w-4xl text-xs font-semibold text-sky-900 sm:text-sm">
          &ldquo;{currentGroup.footerMotivation}&rdquo;
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          PENALARAN MATEMATIKA GACOR MISTER JONAS 3 · Try Out SNBT 2027 HOTS
        </p>
      </footer>

      {/* Finish Try Out Confirmation Modal */}
      <ConfirmModal
        isOpen={showFinishModal}
        title="Akhiri Try Out & Hitung Skor IRT?"
        message="Pastikan Anda sudah meninjau seluruh jawaban sebelum mengakhiri simulasi ini."
        details={
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-center tabular-nums">
            <div>
              <p className="text-[11px] font-semibold text-teal-800">Dijawab</p>
              <p className="font-display text-xl font-extrabold text-teal-950">{answeredCount}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-600">Kosong</p>
              <p className="font-display text-xl font-extrabold text-slate-900">{unansweredCount}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-amber-800">Ditandai</p>
              <p className="font-display text-xl font-extrabold text-amber-950">{flaggedCount}</p>
            </div>
          </div>
        }
        confirmLabel="Ya, Akhiri & Lihat Skor"
        onConfirm={handleConfirmFinish}
        onCancel={() => setShowFinishModal(false)}
      />

      {/* Reset Progress Confirmation Modal */}
      <ConfirmModal
        isOpen={showResetModal}
        title="Konfirmasi Reset Progres"
        message="Apakah Anda yakin ingin menghapus seluruh progres dan mengulang try out dari awal?"
        confirmLabel="Ya, Reset Progres"
        danger
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
