export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface IRTParams {
  /** Daya pembeda (discrimination) */
  a: number;
  /** Tingkat kesulitan (difficulty) dalam skala logit -2.5 s.d. +2.5 */
  b: number;
  /** Peluang tebakan semu (pseudo-guessing) */
  c: number;
}

export interface OptionItem {
  key: OptionKey;
  label: string;
}

export interface DiscussionContent {
  correctExplanation: string;
  keyInfo: string[];
  concept: string;
  formalSteps: string[];
  whyCorrect: string;
  distractorAnalysis: { option: OptionKey; reason: string }[];
  quickTrick: string;
  gacorTips: string;
}

export interface TableRowItem {
  id: string;
  statement: string;
  correctValue: 'Mungkin' | 'Tidak Mungkin';
}

export interface QuestionItem {
  id: number; // 1..20
  groupId: string;
  topic: string;
  difficultyLabel: 'Sedang-HOTS' | 'Sulit-HOTS' | 'Sangat Sulit-HOTS';
  type: 'single-choice' | 'matrix-choice';
  prompt: string;
  /** Optional individual stimulus diagram ID (e.g., Q16 wheel diagram) */
  subDiagramId?: 'wheel-positions';
  /** Optional spoken description for sub-diagram */
  subDiagramSpeech?: string;
  /** Optional table matrix for complex MC (Q20) */
  matrixConfig?: {
    instruction: string;
    columns: ['Mungkin', 'Tidak Mungkin'];
    rows: TableRowItem[];
    /** Mapping of option key A..E to the exact 3-tuple of choices */
    optionMapping: Record<OptionKey, ('Mungkin' | 'Tidak Mungkin')[]>;
  };
  options: OptionItem[];
  correctAnswer: OptionKey;
  irt: IRTParams;
  discussion: DiscussionContent;
}

export interface StimulusGroup {
  id: string;
  code: string; // "TEKS 1" .. "TEKS 5"
  title: string;
  topic: string;
  questionIds: number[];
  stimulusType: string;
  paragraphs: string[];
  diagramId?: 'optics-shadow' | 'city-grid-map' | 'locomotive-wheels';
  diagramCaption?: string;
  /** Rich description read aloud by the Narrator for non-text stimulus (tables/diagrams) */
  stimulusSpeechDescription: string;
  headerMotivation: string;
  footerMotivation: string;
}

export interface UserProgressState {
  answers: Record<number, OptionKey | undefined>;
  /** Stores manual row selections for matrix question (Q20) */
  matrixSelections: Record<number, Record<string, 'Mungkin' | 'Tidak Mungkin' | undefined>>;
  flagged: Record<number, boolean>;
  currentGroupIndex: number;
  hasStarted: boolean;
  isSubmitted: boolean;
  submittedAt?: string;
}

export interface TopicBreakdown {
  topic: string;
  correct: number;
  wrong: number;
  unanswered: number;
  total: number;
  accuracy: number;
  avgDifficulty: number;
}

export interface IRTResultSummary {
  score: number; // 200..800
  theta: number; // estimated latent ability
  se: number; // standard error of theta
  estimationMethod: 'MLE' | 'EAP';
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracy: number; // 0..100
  category: string;
  categorySummary: string;
  topicBreakdowns: TopicBreakdown[];
  recommendations: string[];
}

export type AppView = 'cover' | 'exam' | 'results';
