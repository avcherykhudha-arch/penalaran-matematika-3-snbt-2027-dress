import type {
  IRTParams,
  IRTResultSummary,
  OptionKey,
  QuestionItem,
  TopicBreakdown,
} from '../types/cbt';

const D_CONST = 1.702; // Scaling constant so logistic closely matches normal ogive

/**
 * 3PL IRT probability of a correct response given latent ability theta.
 * P(theta) = c + (1 - c) / (1 + exp(-D * a * (theta - b)))
 */
export function prob3PL(theta: number, params: IRTParams): number {
  const { a, b, c } = params;
  const z = D_CONST * a * (theta - b);
  // Numerically stable sigmoid
  const pStar = z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z));
  return c + (1 - c) * pStar;
}

/**
 * First and second derivatives of the 3PL log-likelihood w.r.t. theta
 * for Newton-Raphson Maximum Likelihood Estimation.
 */
function logLikDerivatives(
  theta: number,
  items: { params: IRTParams; u: 0 | 1 }[]
): { first: number; second: number; fisherInfo: number } {
  let first = 0;
  let second = 0;
  let fisherInfo = 0;

  for (const { params, u } of items) {
    const { a, c } = params;
    const P = Math.min(Math.max(prob3PL(theta, params), 1e-9), 1 - 1e-9);
    const Q = 1 - P;
    const pStar = Math.min(Math.max((P - c) / (1 - c), 1e-9), 1 - 1e-9);
    const qStar = 1 - pStar;
    const Da = D_CONST * a;

    // dP/dtheta = D * a * (1 - c) * pStar * qStar = D * a * (P - c) * Q / (1 - c)
    const dP = Da * (1 - c) * pStar * qStar;

    // Score contribution
    first += ((u - P) / (P * Q)) * dP;

    // Fisher information I_i(theta) = (dP)^2 / (P * Q)
    const infoI = (dP * dP) / (P * Q);
    fisherInfo += infoI;

    // Exact second derivative of log-likelihood for 3PL
    const d2P = Da * Da * (1 - c) * pStar * qStar * (1 - 2 * pStar);
    const term1 = ((u - P) / (P * Q)) * d2P;
    const term2 = -dP * dP * (u / (P * P) + (1 - u) / (Q * Q));
    second += term1 + term2;
  }

  return { first, second, fisherInfo };
}

/**
 * Bayesian Expected A Posteriori (EAP) estimation using numerical quadrature
 * over [-4, 4] with standard normal prior N(0, 1).
 * Always well-defined, including extreme response patterns (all 0 or all 1).
 */
export function estimateThetaEAP(items: { params: IRTParams; u: 0 | 1 }[]): {
  theta: number;
  se: number;
} {
  const numPoints = 161;
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const step = (maxTheta - minTheta) / (numPoints - 1);

  const logPosts: number[] = [];
  const thetas: number[] = [];

  for (let i = 0; i < numPoints; i++) {
    const t = minTheta + i * step;
    thetas.push(t);

    // Log standard normal prior (up to additive constant)
    let lp = -0.5 * t * t;
    for (const { params, u } of items) {
      const p = Math.min(Math.max(prob3PL(t, params), 1e-12), 1 - 1e-12);
      lp += u === 1 ? Math.log(p) : Math.log(1 - p);
    }
    logPosts.push(lp);
  }

  // Log-sum-exp stabilization
  const maxLP = Math.max(...logPosts);
  let sumW = 0;
  let sumWT = 0;
  let sumWT2 = 0;

  for (let i = 0; i < numPoints; i++) {
    const w = Math.exp(logPosts[i] - maxLP);
    sumW += w;
    sumWT += w * thetas[i];
    sumWT2 += w * thetas[i] * thetas[i];
  }

  const mean = sumWT / sumW;
  const variance = Math.max(sumWT2 / sumW - mean * mean, 1e-6);

  return {
    theta: Math.max(-3.5, Math.min(3.5, mean)),
    se: Math.sqrt(variance),
  };
}

/**
 * Maximum Likelihood Estimation (MLE) via damped Newton-Raphson.
 * Falls back cleanly to EAP for extreme response patterns (all right / all wrong)
 * or non-convergent likelihoods.
 */
export function estimateAbility3PL(items: { params: IRTParams; u: 0 | 1 }[]): {
  theta: number;
  se: number;
  method: 'MLE' | 'EAP';
} {
  if (items.length === 0) {
    return { theta: -3.0, se: 1.0, method: 'EAP' };
  }

  const correctTotal = items.reduce<number>((acc, item) => acc + item.u, 0);
  // Extreme patterns have unbounded MLE -> must use Bayesian EAP
  if (correctTotal === 0 || correctTotal === items.length) {
    const eap = estimateThetaEAP(items);
    return { theta: eap.theta, se: eap.se, method: 'EAP' };
  }

  let theta = 0.0;
  let converged = false;

  for (let iter = 0; iter < 40; iter++) {
    const { first, second, fisherInfo } = logLikDerivatives(theta, items);
    // Prefer observed negative Hessian when strictly positive; else Fisher scoring
    const denom = -second > 1e-4 ? -second : Math.max(fisherInfo, 1e-4);
    const rawStep = first / denom;
    // Clamp step size to prevent oscillation
    const step = Math.max(-0.8, Math.min(0.8, rawStep));
    theta = Math.max(-3.5, Math.min(3.5, theta + step));

    if (Math.abs(step) < 1e-4) {
      converged = true;
      break;
    }
  }

  if (!converged || Math.abs(theta) >= 3.49) {
    const eap = estimateThetaEAP(items);
    return { theta: eap.theta, se: eap.se, method: 'EAP' };
  }

  const { fisherInfo } = logLikDerivatives(theta, items);
  const se = fisherInfo > 1e-4 ? 1 / Math.sqrt(fisherInfo) : 1.0;
  return { theta, se, method: 'MLE' };
}

/**
 * Converts latent ability theta to the 200..800 simulated IRT score scale.
 * Linear anchor: theta = 0 -> 500, SD = 100 (bounded smoothly within [200, 800]).
 */
export function thetaToScore200to800(theta: number): number {
  const scaled = Math.round(500 + theta * 100);
  return Math.max(200, Math.min(800, scaled));
}

export function classifyPerformance(score: number): {
  category: string;
  summary: string;
} {
  if (score >= 700) {
    return {
      category: 'Sangat Unggul (Siap PTN Top)',
      summary:
        'Penalaran kuantitatif, pemodelan aljabar, dan analisis geometri tingkat tinggi sangat matang dan konsisten pada soal-soal HOTS tersulit.',
    };
  }
  if (score >= 600) {
    return {
      category: 'Unggul (Kompetitif SNBT)',
      summary:
        'Penguasaan konsep inti kuat dan mampu menaklukkan mayoritas soal penalaran kompleks. Sedikit peningkatan ketelitian akan mendorong skor menembus 700+.',
    };
  }
  if (score >= 500) {
    return {
      category: 'Baik (Di Atas Rata-Rata Simulasi)',
      summary:
        'Dasar pemecahan masalah sudah terbentuk dengan baik, namun masih terdapat jebakan pada soal multi-tahap atau kasus batas (edge cases).',
    };
  }
  if (score >= 400) {
    return {
      category: 'Cukup (Perlu Penguatan Konsep)',
      summary:
        'Sudah mampu menyelesaikan soal berstruktur langsung, tetapi perlu memperkuat strategi translasi stimulus ke model matematika formal.',
    };
  }
  return {
    category: 'Perlu Pendampingan Intensif',
    summary:
      'Fokuskan belajar pada pemahaman makna teks stimulus, aritmetika dasar presisi, serta konsep perbandingan dan geometri bidang sebelum mengejar kecepatan.',
  };
}

export function calculateIRTResult(
  questions: QuestionItem[],
  answers: Record<number, OptionKey | undefined>
): IRTResultSummary {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const responseItems: { params: IRTParams; u: 0 | 1 }[] = [];
  const topicMap = new Map<
    string,
    { correct: number; wrong: number; unanswered: number; total: number; bSum: number }
  >();

  for (const q of questions) {
    const userAns = answers[q.id];
    const isAnswered = userAns !== undefined;
    const isCorrect = isAnswered && userAns === q.correctAnswer;

    if (!isAnswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }

    // In IRT try-out scoring, unanswered items are coded as 0 (incorrect)
    responseItems.push({ params: q.irt, u: isCorrect ? 1 : 0 });

    const existing = topicMap.get(q.topic) ?? {
      correct: 0,
      wrong: 0,
      unanswered: 0,
      total: 0,
      bSum: 0,
    };
    existing.total += 1;
    existing.bSum += q.irt.b;
    if (!isAnswered) existing.unanswered += 1;
    else if (isCorrect) existing.correct += 1;
    else existing.wrong += 1;
    topicMap.set(q.topic, existing);
  }

  const estimation = estimateAbility3PL(responseItems);
  // If every single question is unanswered, anchor at minimum score 200
  const score =
    unansweredCount === questions.length ? 200 : thetaToScore200to800(estimation.theta);

  const accuracy =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 1000) / 10 : 0;

  const { category, summary } = classifyPerformance(score);

  const topicBreakdowns: TopicBreakdown[] = Array.from(topicMap.entries()).map(
    ([topic, data]) => ({
      topic,
      correct: data.correct,
      wrong: data.wrong,
      unanswered: data.unanswered,
      total: data.total,
      accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
      avgDifficulty: Math.round((data.bSum / data.total) * 100) / 100,
    })
  );

  // Build targeted study recommendations based on weakest topics
  const sortedWeak = [...topicBreakdowns].sort((a, b) => a.accuracy - b.accuracy);
  const recommendations: string[] = [];

  for (const tb of sortedWeak) {
    if (tb.accuracy < 75 && recommendations.length < 3) {
      if (tb.topic.includes('Valuta')) {
        recommendations.push(
          `Perdalam "${tb.topic}" (${tb.accuracy}%): latih urutan pemotongan biaya tetap vs persentase serta efek komposisi fungsi g(f(x)) pada transaksi terpisah.`
        );
      } else if (tb.topic.includes('Optik') || tb.topic.includes('Kesebangunan')) {
        recommendations.push(
          `Perkuat "${tb.topic}" (${tb.accuracy}%): biasakan membuat sketsa koordinat titik lampu, objek, dan bayangan agar perbandingan segitiga sebangun tidak tertukar.`
        );
      } else if (tb.topic.includes('Peta') || tb.topic.includes('Grid')) {
        recommendations.push(
          `Asah "${tb.topic}" (${tb.accuracy}%): latih rumus jarak Euclidean, keliling setengah lingkaran, luas poligon metode tali sepatu (shoelace), dan verifikasi rute terpendek.`
        );
      } else if (tb.topic.includes('Roda') || tb.topic.includes('Mekanisme')) {
        recommendations.push(
          `Tingkatkan "${tb.topic}" (${tb.accuracy}%): kuasai perbandingan berbalik nilai jari-jari terhadap putaran, konsep KPK sinkronisasi, dan arah putar saat benda bergerak ke kanan.`
        );
      } else {
        recommendations.push(
          `Optimalkan "${tb.topic}" (${tb.accuracy}%): bedakan luas sisa vs optimasi pemotongan fisik ubin, pembulatan ke atas kemasan dus, serta syarat keterbagian FPB.`
        );
      }
    }
  }

  if (unansweredCount > 0) {
    recommendations.push(
      `Masih terdapat ${unansweredCount} soal yang belum dijawab. Pada ujian SNBT sesungguhnya tidak ada penalti minus, sehingga manajemen waktu dan menuntaskan seluruh soal sangat krusial.`
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Seluruh domain materi dikuasai di atas 75%. Pertahankan ketelitian, uji ulang soal dengan tingkat kesulitan tinggi (b ≥ 1,2), dan tingkatkan efisiensi waktu di bawah 40 menit.'
    );
  }

  return {
    score,
    theta: Math.round(estimation.theta * 100) / 100,
    se: Math.round(estimation.se * 100) / 100,
    estimationMethod: estimation.method,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions: questions.length,
    accuracy,
    category,
    categorySummary: summary,
    topicBreakdowns,
    recommendations,
  };
}
