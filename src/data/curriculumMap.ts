import type { DomainId, DomainMeta, GradeBand, GradeModeOption } from '../types/assessment';

/**
 * Curriculum structure grounded directly in
 * korean-elementary-learning-map-mcp/data/kr/clusters.json and curriculum-standards.json.
 * Presented to learners as 4 Space Adventure Planets and Stage Tiers (1단계~4단계).
 */
export const CURRICULUM_DOMAINS: Record<DomainId, DomainMeta> = {
  'number-operations': {
    id: 'number-operations',
    nameKo: '수와 연산',
    islandName: '아쿠아 숫자 행성',
    shortDesc: '수 세기, 사칙연산, 분수와 소수 에너지 충전',
    accentHex: '#38BDF8',
    surfaceHex: '#0F254A',
    borderHex: '#1E4A8A',
  },
  'change-relationships': {
    id: 'change-relationships',
    nameKo: '변화와 관계',
    islandName: '보라 규칙 성운',
    shortDesc: '별빛 무늬 규칙, 수 배열, 암호 해독',
    accentHex: '#A78BFA',
    surfaceHex: '#21184A',
    borderHex: '#4C3399',
  },
  'geometry-measurement': {
    id: 'geometry-measurement',
    nameKo: '도형과 측정',
    islandName: '에메랄드 도형 위성',
    shortDesc: '우주 시계, 도형 탐사, 길이와 각도 측정',
    accentHex: '#34D399',
    surfaceHex: '#0C2E2B',
    borderHex: '#156B5E',
  },
  'data-probability': {
    id: 'data-probability',
    nameKo: '자료와 가능성',
    islandName: '황금 관측 기지',
    shortDesc: '우주 레이더 그래프 읽기, 탐사 자료 비교',
    accentHex: '#FBBF24',
    surfaceHex: '#33230C',
    borderHex: '#855814',
  },
};

export const DOMAIN_ORDER: DomainId[] = [
  'number-operations',
  'change-relationships',
  'geometry-measurement',
  'data-probability',
];

export const CLUSTER_IDS: Record<GradeBand, Record<DomainId, string>> = {
  '1-2': {
    'number-operations': 'kr.cluster.math.number-operations.g1-2',
    'change-relationships': 'kr.cluster.math.change-relationships.g1-2',
    'geometry-measurement': 'kr.cluster.math.geometry-measurement.g1-2',
    'data-probability': 'kr.cluster.math.data-probability.g1-2',
  },
  '3-4': {
    'number-operations': 'kr.cluster.math.number-operations.g3-4',
    'change-relationships': 'kr.cluster.math.change-relationships.g3-4',
    'geometry-measurement': 'kr.cluster.math.geometry-measurement.g3-4',
    'data-probability': 'kr.cluster.math.data-probability.g3-4',
  },
};

export const GRADE_MODE_OPTIONS: GradeModeOption[] = [
  {
    id: 'grade1',
    label: '1단계',
    shortLabel: '1단계',
    questCount: 8,
    estimatedMinutes: '약 3분',
    summary: '별빛 출발 코스: 수 세기, 한 자리 덧셈과 뺄셈, 시계 보기, 규칙 찾기',
  },
  {
    id: 'grade2',
    label: '2단계',
    shortLabel: '2단계',
    questCount: 8,
    estimatedMinutes: '약 3분',
    summary: '은하 도약 코스: 두 자리 덧셈과 뺄셈, 곱셈구구, 길이 재기, 그래프 비교',
  },
  {
    id: 'grade3',
    label: '3단계',
    shortLabel: '3단계',
    questCount: 8,
    estimatedMinutes: '약 4분',
    summary: '행성 항해 코스: 세 자리 연산, 나눗셈, 분수 기초, 직각삼각형과 거리',
  },
  {
    id: 'grade4',
    label: '4단계',
    shortLabel: '4단계',
    questCount: 8,
    estimatedMinutes: '약 4분',
    summary: '우주 마스터 코스: 큰 수 비교, 분수와 소수 연산, 각도, 다단계 그래프',
  },
  {
    id: 'all',
    label: '전체 탐험',
    shortLabel: '1~4단계',
    questCount: 12,
    estimatedMinutes: '약 5분',
    summary: '은하수 횡단 코스: 1단계부터 4단계까지 4개 행성을 한 번에 탐험',
  },
];

export const DOMAIN_STUDY_TIPS: Record<DomainId, Record<'good' | 'practice', string>> = {
  'number-operations': {
    good: '연산 엔진이 안정적입니다. 분수나 받아올림 미션만 조금 더 다지면 완벽합니다.',
    practice: '수 모형이나 그림으로 자릿값과 계산 원리를 차근차근 확인해 보세요.',
  },
  'change-relationships': {
    good: '규칙을 찾는 레이더 감각이 좋습니다. 수의 변화 폭을 식으로 적어 보는 연습을 이어가세요.',
    practice: '앞뒤 수의 차이를 손으로 적어 보며 반복되는 암호 규칙을 찾아보세요.',
  },
  'geometry-measurement': {
    good: '도형과 측정 센서가 정확합니다. 단위 변환과 각도 어림하기를 가볍게 복습해 보세요.',
    practice: '시계 바늘, 자 눈금, 도형의 꼭짓점과 변의 개수를 직접 세며 익혀보세요.',
  },
  'data-probability': {
    good: '관측 그래프를 잘 읽고 있습니다. 두 항목의 차이를 구하는 미션을 더 풀어보세요.',
    practice: '그래프 눈금 한 칸이 몇을 뜻하는지 먼저 확인하는 습관을 길러보세요.',
  },
};
