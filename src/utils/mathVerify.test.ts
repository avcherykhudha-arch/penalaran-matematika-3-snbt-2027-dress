import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS } from '../data/questions';

test('dataset matches PDF structure: 5 stimulus groups and 20 sequential questions', () => {
  assert.equal(STIMULUS_GROUPS.length, 5);
  assert.equal(QUESTIONS.length, 20);
  QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.equal(q.options.length, 5);
    assert.ok(q.options.some((o) => o.key === q.correctAnswer));
    assert.ok(q.discussion.formalSteps.length >= 3);
    assert.ok(q.discussion.distractorAnalysis.length === 4);
    assert.ok(q.discussion.quickTrick.length > 10);
    assert.ok(q.discussion.gacorTips.length > 10);
  });
});

test('TEKS 1 (Q1-Q4) currency conversion arithmetic is exact', () => {
  const f = (x: number) => 1.5 * (0.96 * x - 6);
  const g = (y: number) => 0.98 * 12500 * (y - 8);

  // Q1: 1.44x - 9
  assert.equal(f(100), 1.44 * 100 - 9);
  assert.equal(f(500), 711);

  // Q2: 12250y - 98000
  assert.equal(g(100), 12250 * 100 - 98000);

  // Q3: 2 separate stage-2 transactions
  const q3 = (x: number) => 2 * g(f(x) / 2);
  assert.equal(q3(1000), 17640 * 1000 - 306250);
  assert.equal(q3(250), 17640 * 250 - 306250);

  // Q4: 2 separate stage-1 @ 500 EUR, spend 422 SGD, 1 stage-2
  const sgd = 2 * f(500) - 422;
  assert.equal(sgd, 1000);
  assert.equal(g(sgd), 12152000);
});

test('TEKS 2 (Q5-Q8) optics & shadow geometry is exact', () => {
  const H = 12;
  const t0 = 2;
  const hB = 6;
  const hA = 9;
  assert.equal(hA - hB, 3); // AB = 3 m
  assert.equal((H * t0) / (H - hB), 4); // OB' = 4 m
  assert.equal((H * t0) / (H - hA), 8); // OA' = 8 m

  // Q6: shifted t = 4 m
  const t1 = 4;
  const ob1 = (H * t1) / (H - hB);
  const oa1 = (H * t1) / (H - hA);
  assert.equal(oa1 - ob1, 8);

  // Q7: rotated 90 deg CW around B(2,6) -> A_new(5,6)
  const oaRot = (H * 5) / (H - 6);
  assert.equal(oaRot - 4, 6);

  // Q8: lamp lowered to 10 m, A at (2,9)
  const oaLow = (10 * 2) / (10 - 9);
  assert.equal(oaLow, 20);
  assert.ok(Math.abs(Math.hypot(10, oaLow) - 10 * Math.sqrt(5)) < 1e-9);
});

test('TEKS 3 (Q9-Q12) coordinate map geometry & shortest path is exact', () => {
  const scale = 20;
  const P = [4, 6] as const;
  const Q = [2, 2] as const;
  const R = [3, 0] as const;
  const S = [5, 3] as const;
  const T = [7, 5] as const;
  const U = [7, 0] as const;

  const dist = (a: readonly [number, number], b: readonly [number, number]) =>
    Math.hypot(a[0] - b[0], a[1] - b[1]);

  // RU = 80 km
  assert.equal(dist(R, U) * scale, 80);

  // Q9: RS = 20*sqrt(13)
  assert.ok(Math.abs(dist(R, S) * scale - 20 * Math.sqrt(13)) < 1e-9);

  // Q10: semicircular tolls PQ + PS
  const totalToll = 0.5 * Math.PI * (dist(P, Q) + dist(P, S)) * scale;
  assert.ok(
    Math.abs(totalToll - 10 * Math.PI * (2 * Math.sqrt(5) + Math.sqrt(10))) < 1e-9
  );

  // Q11: area RSTU via shoelace
  const pts = [R, U, T, S];
  let sum1 = 0;
  let sum2 = 0;
  for (let i = 0; i < pts.length; i++) {
    const next = pts[(i + 1) % pts.length];
    sum1 += pts[i][0] * next[1];
    sum2 += pts[i][1] * next[0];
  }
  const areaUnits = 0.5 * Math.abs(sum1 - sum2);
  assert.equal(areaUnits, 11);
  assert.equal(areaUnits * scale * scale, 4400);

  // Q12: compare Q->R->S->T vs Q->R->U->T vs Q->tol P->tol S->T
  const r1 = (dist(Q, R) + dist(R, S) + dist(S, T)) * scale;
  const r2 = (dist(Q, R) + dist(R, U) + dist(U, T)) * scale;
  const r3 =
    (0.5 * Math.PI * dist(Q, P) + 0.5 * Math.PI * dist(P, S) + dist(S, T)) * scale;
  assert.ok(r1 < r2 && r2 < r3);
  assert.ok(
    Math.abs(r1 - 20 * (Math.sqrt(5) + Math.sqrt(13) + 2 * Math.sqrt(2))) < 1e-9
  );
});

test('TEKS 4 (Q13-Q16) locomotive wheels & rotation math is exact', () => {
  // Q13: R1:R3 = 5:3, n3 - n1 = 12
  assert.equal(5 * 18, 3 * 30);
  assert.equal(30 - 18, 12);

  // Q15: LCM(12, 8, 9) = 72 -> n1=6, n3=9, n4=8
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
  const L = lcm(lcm(12, 8), 9);
  assert.equal(L, 72);
  assert.equal(L / 12, 6);
  assert.equal(L / 8, 9);
  assert.equal(L / 9, 8);

  // Q16: R1:R3=5:3, n1=5 -> n3=25/3 -> fraction 1/3 CW of clock 6 = clock 10 (Titik 2)
  const fracSectors = (((5 / 3) * 5) % 1) * 12;
  assert.ok(Math.abs(fracSectors - 4) < 1e-9);
  const endClock = (6 + Math.round(fracSectors)) % 12;
  assert.equal(endClock, 10);
});

test('TEKS 5 (Q17-Q20) floor tiling, cutting stock, time, and GCD matrix are exact', () => {
  const W = 840;
  const H = 720;
  const tile = 50;
  const wholeX = Math.floor(W / tile); // 16
  const wholeY = Math.floor(H / tile); // 14
  assert.equal(wholeX, 16);
  assert.equal(wholeY, 14);

  // Q17
  const totalArea = (W * H) / 10000;
  const wholeArea = (wholeX * wholeY * tile * tile) / 10000;
  assert.ok(Math.abs(totalArea - wholeArea - 4.48) < 1e-9);

  // Q18: physical cutting vs naive area
  const totalPhysical = wholeX * wholeY + 14 + 8 + 1;
  assert.equal(totalPhysical, 247);
  const boxes = Math.ceil(totalPhysical / 6);
  assert.equal(boxes, 42);
  assert.equal(boxes * 240000, 10080000);
  // Confirm naive area gives 41 boxes (insufficient!)
  assert.equal(Math.ceil(Math.ceil(totalArea / 0.25) / 6), 41);

  // Q19: installation time
  const totalTime = (wholeArea / 4) * 10 + (14 + 16 + 1) * 2;
  assert.equal(totalTime, 202);

  // Q20: GCD matrix
  const q20 = QUESTIONS[19];
  assert.equal(q20.matrixConfig?.rows.length, 3);
  assert.equal(W % 24 === 0 && H % 24 === 0, true);
  assert.equal(W % 45 === 0 && H % 45 === 0, false);
  assert.equal(W % 60 === 0 && H % 60 === 0, true);
  assert.deepEqual(q20.matrixConfig?.optionMapping[q20.correctAnswer], [
    'Mungkin',
    'Tidak Mungkin',
    'Mungkin',
  ]);
});

test('answer keys are evenly distributed across A-E (4 each)', () => {
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of QUESTIONS) counts[q.correctAnswer] += 1;
  assert.deepEqual(counts, { A: 4, B: 4, C: 4, D: 4, E: 4 });
});
