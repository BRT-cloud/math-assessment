import { DOMAIN_ORDER, DOMAIN_STUDY_TIPS } from '../data/curriculumMap';
import type { DomainSummary, MasteryTier, QuestRecord } from '../types/assessment';

export const getMasteryTier = (rate: number): MasteryTier => {
  if (rate >= 0.85) return 'master';
  if (rate >= 0.55) return 'good';
  return 'practice';
};

export const getTierLabel = (tier: MasteryTier): string => {
  switch (tier) {
    case 'master':
      return '매우 잘함';
    case 'good':
      return '잘함';
    case 'practice':
      return '연습 필요';
  }
};

export const getExplorerRank = (passRate: number) => {
  if (passRate >= 0.9) {
    return {
      title: '은하수 황금 사령관',
      summary: '4개 우주 행성의 미션을 모두 훌륭하게 완수했습니다. 다음 단계 우주 탐험에도 자신 있게 출발해 보세요.',
    };
  }
  if (passRate >= 0.7) {
    return {
      title: '별빛 항해 대장',
      summary: '핵심 항해 실력이 탄탄합니다. 별이 적은 행성만 가볍게 재탐사하면 완벽한 마스터가 됩니다.',
    };
  }
  if (passRate >= 0.5) {
    return {
      title: '호기심 우주 탐험가',
      summary: '우주 항해 감각이 자라고 있습니다. 힌트 요정과 그림을 떠올리며 한 번 더 도전해 보세요.',
    };
  }
  return {
    title: '새싹 우주 비행사',
    summary: '첫 우주 탐험을 끝까지 완주했습니다. 한 단계 낮은 코스부터 가볍게 출발하면 빠르게 자신감이 붙어요.',
  };
};

export const evaluateAchievement = (records: QuestRecord[]) => {
  const total = records.length;
  const passed = records.filter((r) => r.passed).length;
  const totalStars = records.reduce((acc, r) => acc + r.starsEarned, 0);
  const maxStars = total * 3;
  const passRate = total > 0 ? passed / total : 0;

  const domainSummaries: DomainSummary[] = DOMAIN_ORDER.map((domain) => {
    const items = records.filter((r) => r.question.domain === domain);
    const dTotal = items.length;
    const dPassed = items.filter((r) => r.passed).length;
    const dStars = items.reduce((acc, r) => acc + r.starsEarned, 0);
    const dRate = dTotal > 0 ? dPassed / dTotal : 1;
    const tier = getMasteryTier(dRate);
    const codes = Array.from(new Set(items.map((i) => i.question.standardCode)));

    const studyTip =
      tier === 'master'
        ? '이 행성의 핵심 미션을 안정적으로 완수했습니다.'
        : DOMAIN_STUDY_TIPS[domain][tier === 'good' ? 'good' : 'practice'];

    return {
      domain,
      total: dTotal,
      passed: dPassed,
      stars: dStars,
      maxStars: dTotal * 3,
      rate: dRate,
      tier,
      standardCodes: codes,
      studyTip,
    };
  }).filter((d) => d.total > 0);

  return {
    total,
    passed,
    totalStars,
    maxStars,
    passRate,
    overallTier: getMasteryTier(passRate),
    rank: getExplorerRank(passRate),
    domainSummaries,
  };
};
