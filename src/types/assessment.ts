export type GradeLevel = 1 | 2 | 3 | 4;

export type GradeMode = 'grade1' | 'grade2' | 'grade3' | 'grade4' | 'all';

export type GradeBand = '1-2' | '3-4';

export type DomainId =
  | 'number-operations'
  | 'change-relationships'
  | 'geometry-measurement'
  | 'data-probability';

export type QuestionFormat = 'choice' | 'input' | 'compare';

export type CountingItem = 'apple' | 'star' | 'acorn' | 'shell';

export type ShapeKind =
  | 'triangle'
  | 'square'
  | 'rectangle'
  | 'circle'
  | 'pentagon'
  | 'hexagon'
  | 'right-triangle'
  | 'isosceles'
  | 'equilateral'
  | 'trapezoid'
  | 'parallelogram';

export type PatternItem = {
  shape: 'circle' | 'square' | 'triangle' | 'diamond';
  color: string;
  label?: string;
};

export type VisualSpec =
  | {
      kind: 'counting';
      item: CountingItem;
      count: number;
      groupSize?: number;
    }
  | {
      kind: 'clock';
      hours: number;
      minutes: number;
    }
  | {
      kind: 'shape';
      shapeType: ShapeKind;
      highlight?: 'vertices' | 'sides' | 'right-angle';
    }
  | {
      kind: 'pattern';
      items: PatternItem[];
      missingIndex: number;
    }
  | {
      kind: 'fraction';
      numerator: number;
      denominator: number;
      numerator2?: number;
      style: 'bar' | 'pie';
    }
  | {
      kind: 'angle';
      degrees: number;
    }
  | {
      kind: 'bar-chart';
      title: string;
      unit: string;
      bars: Array<{ label: string; value: number; color: string }>;
    }
  | {
      kind: 'ruler';
      objectName: string;
      lengthCm: number;
      maxCm: number;
    }
  | {
      kind: 'balance';
      leftText: string;
      rightText: string;
    };

export type QuestQuestion = {
  id: string;
  grade: GradeLevel;
  gradeBand: GradeBand;
  domain: DomainId;
  standardCode: string;
  clusterId: string;
  subtopic: string;
  format: QuestionFormat;
  prompt: string;
  subPrompt?: string;
  visual?: VisualSpec;
  choices?: string[];
  answer: string;
  hint: string;
  explanation: string;
};

export type QuestRecord = {
  question: QuestQuestion;
  passed: boolean;
  attemptsUsed: number;
  starsEarned: number;
  usedHint: boolean;
  userAnswer: string;
};

export type DomainMeta = {
  id: DomainId;
  nameKo: string;
  islandName: string;
  shortDesc: string;
  accentHex: string;
  surfaceHex: string;
  borderHex: string;
};

export type GradeModeOption = {
  id: GradeMode;
  label: string;
  shortLabel: string;
  questCount: number;
  estimatedMinutes: string;
  summary: string;
};

export type MasteryTier = 'master' | 'good' | 'practice';

export type DomainSummary = {
  domain: DomainId;
  total: number;
  passed: number;
  stars: number;
  maxStars: number;
  rate: number;
  tier: MasteryTier;
  standardCodes: string[];
  studyTip: string;
};
