import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';

interface NarratorBarProps {
  /** Combined plain-text script of current slide (stimulus + questions + optional descriptions) */
  textToRead: string;
  /** Key that changes on slide switch so speech stops cleanly with zero overlap */
  slideKey: string;
  label?: string;
  compact?: boolean;
}

function detectLanguage(sample: string): 'id-ID' | 'en-US' {
  const lower = sample.toLowerCase();
  const enHits = ['the ', 'which ', 'what ', 'calculate ', 'between ', 'following '].filter((w) =>
    lower.includes(w)
  ).length;
  const idHits = ['yang ', 'adalah', 'dalam ', 'dengan ', 'berapa', 'jika ', 'dan ', 'pada '].filter(
    (w) => lower.includes(w)
  ).length;
  return enHits > idHits + 1 ? 'en-US' : 'id-ID';
}

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/−/g, ' dikurangi ')
    .replace(/×/g, ' kali ')
    .replace(/÷/g, ' dibagi ')
    .replace(/√/g, ' akar ')
    .replace(/π/g, ' pi ')
    .replace(/²/g, ' kuadrat')
    .replace(/³/g, ' pangkat tiga')
    .replace(/½/g, ' setengah ')
    .replace(/⅓/g, ' sepertiga ')
    .replace(/⅙/g, ' seperenam ')
    .replace(/⅚/g, ' lima per enam ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/⌈|⌉/g, '')
    .replace(/⌊|⌋/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const NarratorBar: React.FC<NarratorBarProps> = ({
  textToRead,
  slideKey,
  label = 'Narator Soal & Stimulus',
  compact = false,
}) => {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState<number>(1.0);
  const [supported, setSupported] = useState<boolean>(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
  }, []);

  // Cancel speech cleanly when switching slides or unmounting so audio never overlaps
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setStatus('idle');
    };
  }, [slideKey]);

  const stopSpeech = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setStatus('idle');
  };

  const pickVoice = (lang: 'id-ID' | 'en-US') => {
    const voices = window.speechSynthesis.getVoices();
    const prefix = lang.slice(0, 2).toLowerCase();
    return (
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  };

  const playSpeech = () => {
    if (!supported) return;
    window.speechSynthesis.cancel();

    const cleaned = cleanTextForSpeech(textToRead);
    const lang = detectLanguage(textToRead);
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = lang;
    utter.rate = rate;
    const voice = pickVoice(lang);
    if (voice) utter.voice = voice;

    utter.onend = () => setStatus('idle');
    utter.onerror = () => setStatus('idle');

    utteranceRef.current = utter;
    window.speechSynthesis.speak(utter);
    setStatus('playing');
  };

  const pauseSpeech = () => {
    if (!supported || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const resumeSpeech = () => {
    if (!supported || status !== 'paused') return;
    window.speechSynthesis.resume();
    setStatus('playing');
  };

  const handleRateChange = (nextRate: number) => {
    setRate(nextRate);
    // Apply immediately if currently active by restarting at new rate
    if (status === 'playing') {
      window.speechSynthesis.cancel();
      const cleaned = cleanTextForSpeech(textToRead);
      const lang = detectLanguage(textToRead);
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = lang;
      utter.rate = nextRate;
      const voice = pickVoice(lang);
      if (voice) utter.voice = voice;
      utter.onend = () => setStatus('idle');
      utter.onerror = () => setStatus('idle');
      utteranceRef.current = utter;
      window.speechSynthesis.speak(utter);
    }
  };

  if (!supported) {
    return (
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
        Browser ini belum mendukung fitur Web Speech API untuk narator audio.
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-sky-200/80 bg-sky-50/70 ${
        compact ? 'px-3 py-2' : 'px-4 py-2.5'
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-sky-950">
        <Volume2 className="h-4 w-4 text-sky-600 shrink-0" />
        <span>{label}</span>
        <span className="hidden text-slate-500 sm:inline">
          ({detectLanguage(textToRead) === 'id-ID' ? 'Bahasa Indonesia' : 'English'})
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {status === 'idle' && (
          <button
            type="button"
            onClick={playSpeech}
            aria-label={`Play ${label}`}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Play</span>
          </button>
        )}

        {status === 'playing' && (
          <button
            type="button"
            onClick={pauseSpeech}
            aria-label={`Pause ${label}`}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-600 whitespace-nowrap"
          >
            <Pause className="h-3.5 w-3.5 fill-current" />
            <span>Pause</span>
          </button>
        )}

        {status === 'paused' && (
          <button
            type="button"
            onClick={resumeSpeech}
            aria-label={`Resume ${label}`}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Resume</span>
          </button>
        )}

        <button
          type="button"
          onClick={stopSpeech}
          disabled={status === 'idle'}
          aria-label={`Stop ${label}`}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
        >
          <Square className="h-3 w-3 fill-current" />
          <span>Stop</span>
        </button>

        <label className="ml-1 flex items-center gap-1 text-xs font-medium text-slate-700">
          <span className="sr-only">Kecepatan membaca</span>
          <select
            aria-label="Kecepatan narator"
            value={rate}
            onChange={(e) => handleRateChange(Number(e.target.value))}
            className="min-h-[34px] rounded-lg border border-sky-200 bg-white px-2 py-1 text-xs font-semibold text-sky-950 focus:outline-2 focus:outline-sky-500 tabular-nums"
          >
            <option value={0.8}>0.8×</option>
            <option value={1.0}>1.0×</option>
            <option value={1.25}>1.25×</option>
            <option value={1.5}>1.5×</option>
          </select>
        </label>
      </div>
    </div>
  );
};
