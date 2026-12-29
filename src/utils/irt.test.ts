import test from 'node:test';
import assert from 'node:assert/strict';
import {
  prob3PL,
  estimateAbility3PL,
  calculateIRTResult,
  thetaToScore200to800,
} from './irt';
import { QUESTIONS } from '../data/questions';
import type { OptionKey } from '../types/cbt';

test('prob3PL returns value bounded strictly between c and 1 and increases with theta', () => {
  const params = { a: 1.5, b: 0.5, c: 0.2 };
  const pLow = prob3PL(-3, params);
  const pMid = prob3PL(0.5, params);
  const pHigh = prob3PL(3, params);

  assert.ok(pLow > 0.2 && pLow < 0.25);
  assert.ok(Math.abs(pMid - 0.6) < 0.01); // at theta=b, P = c + 0.5*(1-c) = 0.6
  assert.ok(pHigh > 0.95 && pHigh < 1.0);
  assert.ok(pLow < pMid && pMid < pHigh);
});

test('all-correct and all-wrong extreme patterns cleanly fall back to EAP', () => {
  const allCorrect: Record<number, OptionKey> = {};
  const allWrong: Record<number, OptionKey> = {};
  const wrongKey = (k: OptionKey): OptionKey => (k === 'A' ? 'B' : 'A');

  for (const q of QUESTIONS) {
    allCorrect[q.id] = q.correctAnswer;
    allWrong[q.id] = wrongKey(q.correctAnswer);
  }

  const resCorrect = calculateIRTResult(QUESTIONS, allCorrect);
  const resWrong = calculateIRTResult(QUESTIONS, allWrong);

  assert.equal(resCorrect.estimationMethod, 'EAP');
  assert.equal(resWrong.estimationMethod, 'EAP');
  assert.ok(resCorrect.score >= 650 && resCorrect.score <= 800, `Expected high score, got ${resCorrect.score}`);
  assert.ok(resWrong.score >= 200 && resWrong.score <= 400, `Expected low score, got ${resWrong.score}`);
  assert.ok(resCorrect.theta > 1.5 && resWrong.theta < -1.0);
});

test('3PL IRT distinguishes response patterns with equal raw count (genuine non-linear guessing discount)', () => {
  const sortedByB = [...QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const wrongKey = (k: OptionKey): OptionKey => (k === 'A' ? 'B' : 'A');

  const easyOnly: Record<number, OptionKey> = {};
  const hardOnly: Record<number, OptionKey> = {};

  sortedByB.forEach((q, idx) => {
    easyOnly[q.id] = idx < 10 ? q.correctAnswer : wrongKey(q.correctAnswer);
    hardOnly[q.id] = idx >= 10 ? q.correctAnswer : wrongKey(q.correctAnswer);
  });

  const resEasy = calculateIRTResult(QUESTIONS, easyOnly);
  const resHard = calculateIRTResult(QUESTIONS, hardOnly);

  assert.equal(resEasy.correctCount, 10);
  assert.equal(resHard.correctCount, 10);
  // Genuine 3PL model penalizes missing easy items while discounting hard hits via pseudo-guessing c
  assert.notEqual(resEasy.score, resHard.score);
  assert.ok(
    resEasy.score > resHard.score,
    `In 3PL IRT, coherent easy-right pattern (${resEasy.score}) exceeds lucky hard-only pattern (${resHard.score})`
  );

  // Also verify flipping an additional item from wrong -> right strictly increases theta
  const plusOne = { ...easyOnly, [sortedByB[10].id]: sortedByB[10].correctAnswer };
  const resPlusOne = calculateIRTResult(QUESTIONS, plusOne);
  assert.ok(resPlusOne.theta > resEasy.theta);
});

test('all-unanswered returns minimum score 200 and accurate counts', () => {
  const res = calculateIRTResult(QUESTIONS, {});
  assert.equal(res.score, 200);
  assert.equal(res.unansweredCount, 20);
  assert.equal(res.correctCount, 0);
  assert.equal(res.wrongCount, 0);
});

test('thetaToScore200to800 clamps strictly within 200..800', () => {
  assert.equal(thetaToScore200to800(-10), 200);
  assert.equal(thetaToScore200to800(0), 500);
  assert.equal(thetaToScore200to800(10), 800);
  const mixed = estimateAbility3PL(
    QUESTIONS.map((q, i) => ({ params: q.irt, u: i % 2 === 0 ? 1 : 0 }))
  );
  const s = thetaToScore200to800(mixed.theta);
  assert.ok(s >= 200 && s <= 800);
});
