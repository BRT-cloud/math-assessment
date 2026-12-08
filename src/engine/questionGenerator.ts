import { CLUSTER_IDS } from '../data/curriculumMap';
import type {
  CountingItem,
  DomainId,
  GradeBand,
  GradeLevel,
  GradeMode,
  PatternItem,
  QuestQuestion,
} from '../types/assessment';

const rand = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pick = <T,>(items: readonly T[]): T => items[rand(0, items.length - 1)];

const shuffle = <T,>(items: T[]): T[] => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = rand(0, i);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

let uidCounter = 0;
const nextId = (prefix: string): string => {
  uidCounter += 1;
  return `${prefix}-${Date.now()}-${uidCounter}`;
};

const gradeBandOf = (grade: GradeLevel): GradeBand => (grade <= 2 ? '1-2' : '3-4');

const buildUniqueNumberChoices = (
  correct: number,
  minVal: number,
  maxVal: number,
  formatter: (n: number) => string = (n) => String(n),
): string[] => {
  const set = new Set<number>([correct]);
  let guard = 0;
  while (set.size < 4 && guard < 60) {
    guard += 1;
    const offset = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 10, -10]);
    const candidate = correct + offset;
    if (candidate >= minVal && candidate <= maxVal) {
      set.add(candidate);
    }
  }
  while (set.size < 4) {
    set.add(Math.max(minVal, correct + set.size));
  }
  return shuffle(Array.from(set).map(formatter));
};

export const normalizeAnswer = (raw: string): string => {
  const trimmed = raw.trim().replace(/,/g, '').replace(/\s+/g, ' ');
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    const parsed = Number(trimmed);
    if (!Number.isNaN(parsed)) {
      return String(parsed);
    }
  }
  return trimmed;
};

export const isAnswerCorrect = (userInput: string, expectedAnswer: string): boolean =>
  normalizeAnswer(userInput) === normalizeAnswer(expectedAnswer);

const makeMeta = (grade: GradeLevel, domain: DomainId, standardCode: string, subtopic: string) => {
  const gradeBand = gradeBandOf(grade);
  return {
    id: nextId(`g${grade}-${domain}`),
    grade,
    gradeBand,
    domain,
    standardCode,
    clusterId: CLUSTER_IDS[gradeBand][domain],
    subtopic,
  };
};

// ---------------- GRADE 1 ----------------

const genG1Number = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const items: Array<{ key: CountingItem; name: string }> = [
      { key: 'apple', name: '사과' },
      { key: 'star', name: '별' },
      { key: 'acorn', name: '도토리' },
      { key: 'shell', name: '조개' },
    ];
    const chosen = pick(items);
    const count = rand(6, 14);
    return {
      ...makeMeta(1, 'number-operations', '[2수01-01]', '네 자리 이하의 수'),
      format: 'choice',
      prompt: `그림에 ${chosen.name}가 모두 몇 개 있나요?`,
      subPrompt: '차근차근 세어 알맞은 숫자를 골라 보세요.',
      visual: { kind: 'counting', item: chosen.key, count, groupSize: 5 },
      choices: buildUniqueNumberChoices(count, 3, 20),
      answer: String(count),
      hint: '5개씩 묶어서 세면 훨씬 빠르고 정확하게 셀 수 있어요.',
      explanation: `${chosen.name}는 모두 ${count}개입니다.`,
    };
  }

  const isAdd = Math.random() > 0.4;
  if (isAdd) {
    const a = rand(3, 9);
    const b = rand(2, 9);
    const sum = a + b;
    const names = ['민수', '서연', '지호', '하은'];
    const name = pick(names);
    return {
      ...makeMeta(1, 'number-operations', '[2수01-05]', '한 자리 수 덧셈'),
      format: 'input',
      prompt: `${name}가 구슬을 ${a}개 가지고 있었는데, 친구에게 ${b}개를 더 받았습니다.`,
      subPrompt: `지금 ${name}가 가진 구슬은 모두 몇 개인가요?`,
      answer: String(sum),
      hint: `${a}에서 ${b}만큼 이어 세거나 10을 만들어 더해 보세요.`,
      explanation: `${a} + ${b} = ${sum}이므로 모두 ${sum}개입니다.`,
    };
  }

  const a = rand(11, 17);
  const b = rand(3, 8);
  const diff = a - b;
  return {
    ...makeMeta(1, 'number-operations', '[2수01-05]', '한 자리 수 뺄셈'),
    format: 'input',
    prompt: `${a} - ${b} = ?`,
    subPrompt: '알맞은 수를 입력해 보세요.',
    answer: String(diff),
    hint: `${a}에서 먼저 ${a - 10}을 빼서 10을 만든 뒤 나머지를 빼 보세요.`,
    explanation: `${a} - ${b} = ${diff}입니다.`,
  };
};

const genG1Change = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const palette: PatternItem[] = [
      { shape: 'circle', color: '#2563EB', label: '파랑 동그라미' },
      { shape: 'triangle', color: '#F59E0B', label: '노랑 세모' },
      { shape: 'square', color: '#10B981', label: '초록 네모' },
    ];
    const [first, second, third] = shuffle(palette);
    const items: PatternItem[] = [first, second, first, second, first, second];
    const missingIndex = 5;
    return {
      ...makeMeta(1, 'change-relationships', '[2수02-01]', '규칙 찾기'),
      format: 'choice',
      prompt: '규칙에 따라 물음표(?) 자리에 들어갈 모양은 무엇인가요?',
      visual: { kind: 'pattern', items, missingIndex },
      choices: shuffle([first.label!, second.label!, third.label!, '빨강 마름모']),
      answer: second.label!,
      hint: '앞에서부터 두 가지 모양이 번갈아 나오고 있어요.',
      explanation: `${first.label} 다음에는 ${second.label}가 오는 규칙입니다.`,
    };
  }

  const step = pick([2, 3, 5]);
  const start = rand(1, 6);
  const seq = [start, start + step, start + step * 2, start + step * 3];
  const answer = start + step * 4;
  return {
    ...makeMeta(1, 'change-relationships', '[2수02-02]', '수 배열 규칙'),
    format: 'choice',
    prompt: `수 배열의 규칙을 찾아 빈칸에 알맞은 수를 고르세요.`,
    subPrompt: `${seq.join('  →  ')}  →  ?`,
    choices: buildUniqueNumberChoices(answer, 2, 40),
    answer: String(answer),
    hint: `옆으로 갈 때마다 숫자가 ${step}씩 커지고 있어요.`,
    explanation: `${step}씩 커지는 규칙이므로 ${seq[3]} + ${step} = ${answer}입니다.`,
  };
};

const genG1Geometry = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const hours = rand(1, 12);
    const minutes = pick([0, 30]);
    const label = minutes === 0 ? `${hours}시` : `${hours}시 30분`;
    const otherHour1 = (hours % 12) + 1;
    const otherHour2 = ((hours + 1) % 12) + 1;
    const altMin = minutes === 0 ? 30 : 0;
    const choices = shuffle([
      label,
      altMin === 0 ? `${hours}시` : `${hours}시 30분`,
      minutes === 0 ? `${otherHour1}시` : `${otherHour1}시 30분`,
      `${otherHour2}시 ${altMin === 0 ? '30분' : '정각'}`.replace(' 정각', ''),
    ]);
    return {
      ...makeMeta(1, 'geometry-measurement', '[2수03-07]', '시각과 시간'),
      format: 'choice',
      prompt: '시계가 가리키는 시각은 몇 시 몇 분인가요?',
      visual: { kind: 'clock', hours, minutes },
      choices: Array.from(new Set(choices)).length === 4 ? choices : shuffle([label, `${otherHour1}시`, `${otherHour1}시 30분`, `${otherHour2}시`]),
      answer: label,
      hint: '짧은 바늘은 시를, 긴 바늘이 12에 있으면 정각, 6에 있으면 30분이에요.',
      explanation: `짧은 바늘이 ${hours}을(를), 긴 바늘이 ${minutes === 0 ? '12' : '6'}을 가리키므로 ${label}입니다.`,
    };
  }

  const shapeOptions = [
    { type: 'triangle' as const, name: '삼각형', sides: 3 },
    { type: 'square' as const, name: '사각형', sides: 4 },
    { type: 'pentagon' as const, name: '오각형', sides: 5 },
  ];
  const chosen = pick(shapeOptions);
  return {
    ...makeMeta(1, 'geometry-measurement', '[2수03-03]', '평면도형과 그 구성 요소'),
    format: 'choice',
    prompt: `이 도형(${chosen.name})의 꼭짓점은 모두 몇 개인가요?`,
    visual: { kind: 'shape', shapeType: chosen.type, highlight: 'vertices' },
    choices: shuffle(['2개', '3개', '4개', '5개']),
    answer: `${chosen.sides}개`,
    hint: '뾰족하게 모인 점(꼭짓점)을 하나씩 세어 보세요.',
    explanation: `${chosen.name}의 꼭짓점은 모두 ${chosen.sides}개입니다.`,
  };
};

const genG1Data = (): QuestQuestion => {
  const bars = [
    { label: '딸기', value: rand(2, 6), color: '#F43F5E' },
    { label: '포도', value: rand(2, 6), color: '#8B5CF6' },
    { label: '바나나', value: rand(2, 6), color: '#F59E0B' },
    { label: '사과', value: rand(2, 6), color: '#10B981' },
  ];
  // Guarantee a unique maximum
  const maxIdx = rand(0, 3);
  bars[maxIdx].value = Math.max(...bars.map((b) => b.value)) + 2;
  const winner = bars[maxIdx];

  return {
    ...makeMeta(1, 'data-probability', '[2수04-01]', '자료의 정리'),
    format: 'choice',
    prompt: '우리 반 친구들이 가장 좋아하는 과일은 무엇인가요?',
    visual: { kind: 'bar-chart', title: '좋아하는 과일 조사', unit: '명', bars },
    choices: shuffle(bars.map((b) => b.label)),
    answer: winner.label,
    hint: '막대가 가장 높게 올라간 과일을 찾아보세요.',
    explanation: `${winner.label}이(가) ${winner.value}명으로 가장 많습니다.`,
  };
};

// ---------------- GRADE 2 ----------------

const genG2Number = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const isAdd = Math.random() > 0.45;
    if (isAdd) {
      const a = rand(18, 59);
      const b = rand(14, 39);
      return {
        ...makeMeta(2, 'number-operations', '[2수01-06]', '두 자리 수 범위의 덧셈과 뺄셈'),
        format: 'input',
        prompt: `${a} + ${b} = ?`,
        subPrompt: '받아올림에 주의하며 계산해 보세요.',
        answer: String(a + b),
        hint: '일의 자리끼리 먼저 더하고, 10이 넘으면 십의 자리로 1을 올려 주세요.',
        explanation: `${a} + ${b} = ${a + b}입니다.`,
      };
    }
    const a = rand(42, 85);
    const b = rand(15, 38);
    return {
      ...makeMeta(2, 'number-operations', '[2수01-06]', '두 자리 수 범위의 덧셈과 뺄셈'),
      format: 'input',
      prompt: `${a} - ${b} = ?`,
      subPrompt: '자릿값을 맞추어 계산해 보세요.',
      answer: String(a - b),
      hint: '일의 자리에서 뺄 수 없으면 십의 자리에서 10을 빌려오세요.',
      explanation: `${a} - ${b} = ${a - b}입니다.`,
    };
  }

  const a = rand(3, 9);
  const b = rand(3, 9);
  return {
    ...makeMeta(2, 'number-operations', '[2수01-10]', '한 자리 수의 곱셈'),
    format: 'input',
    prompt: `접시 한 개에 귤이 ${a}개씩 담겨 있습니다. 접시가 ${b}개 있다면 귤은 모두 몇 개인가요?`,
    subPrompt: '곱셈구구를 떠올려 답을 입력해 보세요.',
    answer: String(a * b),
    hint: `${a} × ${b}을 계산하면 됩니다.`,
    explanation: `${a} × ${b} = ${a * b}이므로 귤은 모두 ${a * b}개입니다.`,
  };
};

const genG2Change = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const step = pick([4, 6, 7, 10]);
    const start = rand(10, 25);
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const ans = start + step * 4;
    return {
      ...makeMeta(2, 'change-relationships', '[2수02-02]', '규칙 찾기'),
      format: 'input',
      prompt: '규칙에 따라 빈칸에 들어갈 수를 구해 보세요.',
      subPrompt: `${seq.join('  →  ')}  →  ?`,
      answer: String(ans),
      hint: `${seq[1]} - ${seq[0]} = ${step}만큼씩 일정하게 커지고 있어요.`,
      explanation: `${step}씩 커지므로 ${seq[3]} + ${step} = ${ans}입니다.`,
    };
  }

  const x = rand(8, 24);
  const b = rand(11, 25);
  const total = x + b;
  return {
    ...makeMeta(2, 'change-relationships', '[2수01-08]', '덧셈과 뺄셈의 관계'),
    format: 'input',
    prompt: `□ + ${b} = ${total}`,
    subPrompt: '□ 안에 들어갈 알맞은 수는 무엇인가요?',
    answer: String(x),
    hint: `덧셈과 뺄셈은 서로 반대 관계예요. ${total} - ${b}을 계산해 보세요.`,
    explanation: `${total} - ${b} = ${x}이므로 □는 ${x}입니다.`,
  };
};

const genG2Geometry = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const lengthCm = rand(4, 11);
    const obj = pick(['연필', '크레파스', '지우개 막대', '색종이 띠']);
    return {
      ...makeMeta(2, 'geometry-measurement', '[2수03-10]', '길이 재기'),
      format: 'choice',
      prompt: `자로 잰 ${obj}의 길이는 몇 cm인가요?`,
      visual: { kind: 'ruler', objectName: obj, lengthCm, maxCm: 12 },
      choices: buildUniqueNumberChoices(lengthCm, 2, 12, (n) => `${n} cm`),
      answer: `${lengthCm} cm`,
      hint: '눈금 0에서 시작해서 물체의 끝이 닿은 숫자를 읽어 보세요.',
      explanation: `0에서 시작해 ${lengthCm}에 닿아 있으므로 ${lengthCm} cm입니다.`,
    };
  }

  const hours = rand(1, 11);
  const minutes = pick([10, 15, 20, 25, 40, 45, 50]);
  const label = `${hours}시 ${minutes}분`;
  const wrong1 = `${hours}시 ${(minutes + 5) % 60 || 55}분`;
  const wrong2 = `${(hours % 12) + 1}시 ${minutes}분`;
  const wrong3 = `${hours}시 ${Math.max(5, minutes - 10)}분`;
  return {
    ...makeMeta(2, 'geometry-measurement', '[2수03-08]', '시각과 시간'),
    format: 'choice',
    prompt: '시계가 나타내는 시각을 알맞게 고르세요.',
    visual: { kind: 'clock', hours, minutes },
    choices: shuffle(Array.from(new Set([label, wrong1, wrong2, wrong3]))),
    answer: label,
    hint: '긴 바늘의 숫자 한 칸은 5분이에요. 5씩 뛰어 세어 보세요.',
    explanation: `짧은 바늘은 ${hours}을 지났고, 긴 바늘은 ${minutes / 5}을 가리키므로 ${label}입니다.`,
  };
};

const genG2Data = (): QuestQuestion => {
  const v1 = rand(5, 9);
  const v2 = rand(2, 4);
  const v3 = rand(4, 7);
  const v4 = rand(3, 6);
  const bars = [
    { label: '강아지', value: v1, color: '#2563EB' },
    { label: '고양이', value: v2, color: '#F59E0B' },
    { label: '토끼', value: v3, color: '#10B981' },
    { label: '햄스터', value: v4, color: '#EC4899' },
  ];
  const diff = v1 - v2;
  return {
    ...makeMeta(2, 'data-probability', '[2수04-02]', '자료의 정리'),
    format: 'choice',
    prompt: '강아지를 좋아하는 친구는 고양이를 좋아하는 친구보다 몇 명 더 많나요?',
    visual: { kind: 'bar-chart', title: '좋아하는 동물 조사', unit: '명', bars },
    choices: buildUniqueNumberChoices(diff, 1, 10, (n) => `${n}명`),
    answer: `${diff}명`,
    hint: `강아지(${v1}명)에서 고양이(${v2}명)의 수를 빼 보세요.`,
    explanation: `${v1} - ${v2} = ${diff}이므로 ${diff}명 더 많습니다.`,
  };
};

// ---------------- GRADE 3 ----------------

const genG3Number = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const den = pick([4, 5, 6, 8]);
    const num = rand(1, den - 1);
    const ans = `${num}/${den}`;
    const choices = shuffle(
      Array.from(
        new Set([
          ans,
          `${den - num === num ? Math.max(1, num - 1) : den - num}/${den}`,
          `${num}/${den + 1}`,
          `${Math.min(den, num + 1)}/${den}`,
        ]),
      ),
    );
    return {
      ...makeMeta(3, 'number-operations', '[4수01-09]', '분수'),
      format: 'choice',
      prompt: '색칠한 부분은 전체의 얼마인지 분수로 나타내세요.',
      visual: { kind: 'fraction', numerator: num, denominator: den, style: 'pie' },
      choices: choices.length === 4 ? choices : shuffle([ans, `1/${den}`, `${den - 1}/${den}`, `${num}/${den + 2}`]),
      answer: ans,
      hint: '전체를 똑같이 나눈 조각 수가 분모(아래), 색칠된 조각 수가 분자(위)예요.',
      explanation: `전체를 ${den}등분한 것 중 ${num}칸이 색칠되어 ${ans}입니다.`,
    };
  }

  const isDiv = Math.random() > 0.45;
  if (isDiv) {
    const divisor = rand(3, 9);
    const quotient = rand(4, 12);
    const dividend = divisor * quotient;
    return {
      ...makeMeta(3, 'number-operations', '[4수01-05]', '나눗셈'),
      format: 'input',
      prompt: `사탕 ${dividend}개를 ${divisor}명에게 똑같이 나누어 주려고 합니다.`,
      subPrompt: '한 사람이 받는 사탕은 몇 개인가요?',
      answer: String(quotient),
      hint: `${divisor} × □ = ${dividend}이 되는 수를 찾아보세요.`,
      explanation: `${dividend} ÷ ${divisor} = ${quotient}이므로 한 사람이 ${quotient}개씩 받습니다.`,
    };
  }

  const a = rand(215, 640);
  const b = rand(120, 340);
  return {
    ...makeMeta(3, 'number-operations', '[4수01-03]', '세 자리 수의 덧셈과 뺄셈'),
    format: 'input',
    prompt: `${a} + ${b} = ?`,
    subPrompt: '세 자리 수 덧셈을 정확히 계산해 보세요.',
    answer: String(a + b),
    hint: '일의 자리, 십의 자리, 백의 자리 순서대로 받아올림을 확인하며 더하세요.',
    explanation: `${a} + ${b} = ${a + b}입니다.`,
  };
};

const genG3Change = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const a = rand(12, 24);
    const b = rand(6, 15);
    const c = rand(5, 11);
    const x = a + b - c;
    return {
      ...makeMeta(3, 'change-relationships', '[4수02-03]', '등호와 동치 관계'),
      format: 'input',
      prompt: '양팔저울이 수평을 이루려면 □ 안에 어떤 수가 들어가야 하나요?',
      visual: { kind: 'balance', leftText: `${a} + ${b}`, rightText: `□ + ${c}` },
      answer: String(x),
      hint: `왼쪽의 합은 ${a + b}예요. 오른쪽도 ${a + b}가 되도록 □를 구해 보세요.`,
      explanation: `${a} + ${b} = ${a + b}이고, ${x} + ${c} = ${a + b}이므로 □는 ${x}입니다.`,
    };
  }

  const mult = pick([2, 3]);
  const start = rand(2, 4);
  const seq = [start, start * mult, start * mult * mult];
  const ans = start * mult * mult * mult;
  return {
    ...makeMeta(3, 'change-relationships', '[4수02-01]', '규칙을 수나 식으로 나타내기'),
    format: 'choice',
    prompt: '수의 배열 규칙을 보고 물음표(?)에 알맞은 수를 고르세요.',
    subPrompt: `${seq.join('  →  ')}  →  ?`,
    choices: buildUniqueNumberChoices(ans, 4, 200),
    answer: String(ans),
    hint: `앞의 수에 ${mult}을(를) 곱하면 다음 수가 나와요.`,
    explanation: `앞 수의 ${mult}배씩 커지므로 ${seq[2]} × ${mult} = ${ans}입니다.`,
  };
};

const genG3Geometry = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    return {
      ...makeMeta(3, 'geometry-measurement', '[4수03-02]', '도형의 기초'),
      format: 'choice',
      prompt: '그림과 같이 한 각이 직각(90°)인 삼각형을 무엇이라고 부르나요?',
      visual: { kind: 'shape', shapeType: 'right-triangle', highlight: 'right-angle' },
      choices: shuffle(['직각삼각형', '정삼각형', '둔각삼각형', '사다리꼴']),
      answer: '직각삼각형',
      hint: '삼각형 안에 ㄱ자 모양의 직각 표시가 들어 있어요.',
      explanation: '한 각이 직각인 삼각형을 직각삼각형이라고 합니다.',
    };
  }

  const km = rand(1, 3);
  const m = pick([200, 350, 500, 750]);
  const totalM = km * 1000 + m;
  return {
    ...makeMeta(3, 'geometry-measurement', '[4수03-15]', '길이'),
    format: 'choice',
    prompt: `${km} km ${m} m는 모두 몇 m인가요?`,
    subPrompt: '1 km = 1000 m인 것을 떠올려 보세요.',
    choices: shuffle([`${totalM} m`, `${km * 100 + m} m`, `${totalM + 100} m`, `${totalM - 100} m`]),
    answer: `${totalM} m`,
    hint: `${km} km는 ${km * 1000} m와 같아요.`,
    explanation: `${km * 1000} m + ${m} m = ${totalM} m입니다.`,
  };
};

const genG3Data = (): QuestQuestion => {
  const step = 2;
  const v1 = rand(3, 6) * step;
  const v2 = rand(2, 5) * step;
  const v3 = rand(4, 7) * step;
  const v4 = rand(2, 4) * step;
  const bars = [
    { label: '월', value: v1, color: '#2563EB' },
    { label: '화', value: v2, color: '#0EA5E9' },
    { label: '수', value: v3, color: '#10B981' },
    { label: '목', value: v4, color: '#F59E0B' },
  ];
  const total = v1 + v3;
  return {
    ...makeMeta(3, 'data-probability', '[4수04-01]', '자료의 수집과 정리'),
    format: 'input',
    prompt: '월요일과 수요일에 읽은 책은 모두 몇 권인가요?',
    visual: { kind: 'bar-chart', title: '요일별 도서관 대출 권수', unit: '권', bars },
    answer: String(total),
    hint: `월요일(${v1}권)과 수요일(${v3}권)의 막대 값을 더해 보세요.`,
    explanation: `${v1} + ${v3} = ${total}권입니다.`,
  };
};

// ---------------- GRADE 4 ----------------

const genG4Number = (variant: number): QuestQuestion => {
  if (variant % 3 === 0) {
    const den = pick([5, 6, 7, 8, 9]);
    const n1 = rand(1, Math.floor(den / 2));
    const n2 = rand(1, den - n1);
    const sumNum = n1 + n2;
    return {
      ...makeMeta(4, 'number-operations', '[4수01-15]', '분수의 덧셈과 뺄셈'),
      format: 'choice',
      prompt: `${n1}/${den} + ${n2}/${den} 의 계산 결과는 얼마인가요?`,
      visual: { kind: 'fraction', numerator: n1, numerator2: n2, denominator: den, style: 'bar' },
      choices: shuffle(
        Array.from(
          new Set([
            `${sumNum}/${den}`,
            `${sumNum}/${den * 2}`,
            `${Math.max(1, sumNum - 1)}/${den}`,
            `${Math.min(den + 1, sumNum + 1)}/${den}`,
          ]),
        ),
      ),
      answer: `${sumNum}/${den}`,
      hint: '분모가 같은 분수의 덧셈은 분모는 그대로 두고 분자끼리만 더해요.',
      explanation: `분자끼리 더하면 ${n1} + ${n2} = ${sumNum}이므로 ${sumNum}/${den}입니다.`,
    };
  }

  if (variant % 3 === 1) {
    // Exact integer-tenths arithmetic to prevent floating-point drift
    const aTenths = rand(12, 48);
    const bTenths = rand(11, 39);
    const sumTenths = aTenths + bTenths;
    const aStr = (aTenths / 10).toFixed(1);
    const bStr = (bTenths / 10).toFixed(1);
    const ansStr = sumTenths % 10 === 0 ? String(sumTenths / 10) : (sumTenths / 10).toFixed(1);
    return {
      ...makeMeta(4, 'number-operations', '[4수01-16]', '소수의 덧셈과 뺄셈'),
      format: 'input',
      prompt: `${aStr} + ${bStr} = ?`,
      subPrompt: '소수점의 자리를 맞추어 계산해 보세요.',
      answer: ansStr,
      hint: '소수 첫째 자리끼리 더하고 10이 되면 일의 자리로 받아올림해요.',
      explanation: `${aStr} + ${bStr} = ${ansStr}입니다.`,
    };
  }

  // Compare large numbers [4수01-01]
  const a = rand(2, 9) * 10000 + rand(1, 9) * 1000;
  const offset = pick([-2000, -1000, 0, 1000, 3000]);
  const b = a + offset;
  const symbol = a > b ? '>' : a < b ? '<' : '=';
  return {
    ...makeMeta(4, 'number-operations', '[4수01-01]', '다섯 자리 이상의 수'),
    format: 'compare',
    prompt: '두 큰 수의 크기를 비교해 알맞은 기호를 고르세요.',
    subPrompt: `${a.toLocaleString('ko-KR')}  ○  ${b.toLocaleString('ko-KR')}`,
    choices: ['>', '=', '<'],
    answer: symbol,
    hint: '가장 높은 자리(만의 자리)부터 차례대로 숫자를 비교해 보세요.',
    explanation: `${a.toLocaleString('ko-KR')} ${symbol} ${b.toLocaleString('ko-KR')}입니다.`,
  };
};

const genG4Change = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const a = rand(4, 9);
    const b = rand(2, 6);
    const product = a * b;
    // Choose a divisor of product different from a
    const divisors = [2, 3, 4, 6, 8, 9].filter((d) => product % d === 0 && d !== a);
    const c = divisors.length > 0 ? pick(divisors) : b;
    const x = product / c;
    return {
      ...makeMeta(4, 'change-relationships', '[4수02-03]', '등호와 동치 관계'),
      format: 'input',
      prompt: '양쪽 식의 값이 같아지도록 □ 안에 알맞은 수를 넣으세요.',
      visual: { kind: 'balance', leftText: `${a} × ${b}`, rightText: `□ × ${c}` },
      answer: String(x),
      hint: `왼쪽은 ${a} × ${b} = ${product}이에요. ${product} ÷ ${c}을 구해 보세요.`,
      explanation: `${a} × ${b} = ${product}이고, ${x} × ${c} = ${product}이므로 □는 ${x}입니다.`,
    };
  }

  const diff = rand(5, 12);
  const input = rand(15, 30);
  const output = input + diff;
  return {
    ...makeMeta(4, 'change-relationships', '[4수02-02]', '규칙을 수나 식으로 나타내기'),
    format: 'input',
    prompt: `어떤 수에 ${diff}을(를) 더하는 규칙 마법 상자가 있습니다.`,
    subPrompt: `상자에 ${input}을(를) 넣으면 어떤 수가 나올까요?`,
    answer: String(output),
    hint: `입력한 수 ${input}에 규칙(+${diff})을 적용해 보세요.`,
    explanation: `${input} + ${diff} = ${output}이 나옵니다.`,
  };
};

const genG4Geometry = (variant: number): QuestQuestion => {
  if (variant % 2 === 0) {
    const angleCases = [
      { deg: 45, kind: '예각' },
      { deg: 60, kind: '예각' },
      { deg: 90, kind: '직각' },
      { deg: 120, kind: '둔각' },
      { deg: 140, kind: '둔각' },
    ];
    const chosen = pick(angleCases);
    return {
      ...makeMeta(4, 'geometry-measurement', '[4수03-24]', '각도'),
      format: 'choice',
      prompt: `그림의 각(${chosen.deg}°)은 어떤 각인가요?`,
      visual: { kind: 'angle', degrees: chosen.deg },
      choices: shuffle(['예각', '직각', '둔각', '평각']),
      answer: chosen.kind,
      hint: '90°보다 작으면 예각, 90°는 직각, 90°보다 크고 180°보다 작으면 둔각이에요.',
      explanation: `${chosen.deg}°는 ${chosen.kind}입니다.`,
    };
  }

  const shapes = [
    {
      type: 'equilateral' as const,
      prompt: '세 변의 길이가 모두 같은 이 삼각형을 무엇이라고 하나요?',
      answer: '정삼각형',
      hint: '세 변과 세 각이 모두 똑같은 삼각형이에요.',
    },
    {
      type: 'isosceles' as const,
      prompt: '두 변의 길이가 같은 이 삼각형을 무엇이라고 하나요?',
      answer: '이등변삼각형',
      hint: '두 변의 길이가 같다는 뜻이 이름에 들어 있어요.',
    },
    {
      type: 'trapezoid' as const,
      prompt: '평행한 변이 한 쌍이라도 있는 이 사각형을 무엇이라고 하나요?',
      answer: '사다리꼴',
      hint: '사다리 모양을 닮은 사각형이에요.',
    },
  ];
  const chosen = pick(shapes);
  return {
    ...makeMeta(4, 'geometry-measurement', '[4수03-08]', '여러 가지 삼각형과 사각형'),
    format: 'choice',
    prompt: chosen.prompt,
    visual: { kind: 'shape', shapeType: chosen.type },
    choices: shuffle(['정삼각형', '이등변삼각형', '사다리꼴', '평행사변형']),
    answer: chosen.answer,
    hint: chosen.hint,
    explanation: `정답은 ${chosen.answer}입니다.`,
  };
};

const genG4Data = (): QuestQuestion => {
  const step = 5;
  const v1 = rand(4, 8) * step;
  const v2 = rand(2, 5) * step;
  const v3 = rand(5, 9) * step;
  const v4 = rand(3, 6) * step;
  const bars = [
    { label: '축구', value: v1, color: '#2563EB' },
    { label: '농구', value: v2, color: '#F59E0B' },
    { label: '배드민턴', value: v3, color: '#10B981' },
    { label: '수영', value: v4, color: '#0EA5E9' },
  ];
  const sorted = [...bars].sort((x, y) => y.value - x.value);
  const diff = sorted[0].value - sorted[sorted.length - 1].value;
  return {
    ...makeMeta(4, 'data-probability', '[4수04-02]', '자료의 수집과 정리'),
    format: 'input',
    prompt: '가장 인기 있는 운동과 가장 적은 인원이 선택한 운동의 학생 수 차이는 몇 명인가요?',
    visual: { kind: 'bar-chart', title: '방과후 인기 운동 조사', unit: '명', bars },
    answer: String(diff),
    hint: `가장 큰 값(${sorted[0].value}명)에서 가장 작은 값(${sorted[sorted.length - 1].value}명)을 빼 보세요.`,
    explanation: `${sorted[0].value} - ${sorted[sorted.length - 1].value} = ${diff}명 차이입니다.`,
  };
};

// ---------------- PUBLIC DISPATCHER ----------------

export const generateQuestionFor = (
  grade: GradeLevel,
  domain: DomainId,
  variant = 0,
): QuestQuestion => {
  if (grade === 1) {
    switch (domain) {
      case 'number-operations':
        return genG1Number(variant);
      case 'change-relationships':
        return genG1Change(variant);
      case 'geometry-measurement':
        return genG1Geometry(variant);
      case 'data-probability':
        return genG1Data();
    }
  }
  if (grade === 2) {
    switch (domain) {
      case 'number-operations':
        return genG2Number(variant);
      case 'change-relationships':
        return genG2Change(variant);
      case 'geometry-measurement':
        return genG2Geometry(variant);
      case 'data-probability':
        return genG2Data();
    }
  }
  if (grade === 3) {
    switch (domain) {
      case 'number-operations':
        return genG3Number(variant);
      case 'change-relationships':
        return genG3Change(variant);
      case 'geometry-measurement':
        return genG3Geometry(variant);
      case 'data-probability':
        return genG3Data();
    }
  }
  // Grade 4
  switch (domain) {
    case 'number-operations':
      return genG4Number(variant);
    case 'change-relationships':
      return genG4Change(variant);
    case 'geometry-measurement':
      return genG4Geometry(variant);
    case 'data-probability':
      return genG4Data();
  }
};

export const generateAssessmentDeck = (mode: GradeMode): QuestQuestion[] => {
  if (mode === 'all') {
    // 12 concise quests spanning Grade 1 -> 4, balanced 3 quests per each of the 4 domains
    const blueprint: Array<{ grade: GradeLevel; domain: DomainId; variant: number }> = [
      { grade: 1, domain: 'number-operations', variant: 0 },
      { grade: 1, domain: 'change-relationships', variant: 0 },
      { grade: 1, domain: 'geometry-measurement', variant: 0 },
      { grade: 2, domain: 'number-operations', variant: 1 },
      { grade: 2, domain: 'geometry-measurement', variant: 0 },
      { grade: 2, domain: 'data-probability', variant: 0 },
      { grade: 3, domain: 'number-operations', variant: 0 },
      { grade: 3, domain: 'change-relationships', variant: 0 },
      { grade: 3, domain: 'data-probability', variant: 0 },
      { grade: 4, domain: 'number-operations', variant: 1 },
      { grade: 4, domain: 'change-relationships', variant: 0 },
      { grade: 4, domain: 'geometry-measurement', variant: 0 },
    ];
    return blueprint.map((b) => generateQuestionFor(b.grade, b.domain, b.variant));
  }

  const gradeMap: Record<Exclude<GradeMode, 'all'>, GradeLevel> = {
    grade1: 1,
    grade2: 2,
    grade3: 3,
    grade4: 4,
  };
  const grade = gradeMap[mode];

  // 8 concise quests (2 per each of the 4 domains)
  return [
    generateQuestionFor(grade, 'number-operations', 0),
    generateQuestionFor(grade, 'number-operations', 1),
    generateQuestionFor(grade, 'change-relationships', 0),
    generateQuestionFor(grade, 'change-relationships', 1),
    generateQuestionFor(grade, 'geometry-measurement', 0),
    generateQuestionFor(grade, 'geometry-measurement', 1),
    generateQuestionFor(grade, 'data-probability', 0),
    generateQuestionFor(grade, 'number-operations', 2),
  ];
};
