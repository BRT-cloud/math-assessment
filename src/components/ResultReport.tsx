import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Printer,
  RefreshCcw,
  Rocket,
  Sparkles,
  Star,
  XCircle,
} from 'lucide-react';
import { CURRICULUM_DOMAINS, GRADE_MODE_OPTIONS } from '../data/curriculumMap';
import { evaluateAchievement, getTierLabel } from '../engine/achievementEvaluator';
import type { GradeMode, MasteryTier, QuestRecord } from '../types/assessment';

type ResultReportProps = {
  mode: GradeMode;
  records: QuestRecord[];
  xp: number;
  bestCombo: number;
  onReplay: () => void;
  onChangeMode: () => void;
};

const tierStyle = (tier: MasteryTier) => {
  switch (tier) {
    case 'master':
      return { text: 'text-[#34D399] print:text-[#047857]', bar: '#10B981' };
    case 'good':
      return { text: 'text-[#38BDF8] print:text-[#1D4ED8]', bar: '#2563EB' };
    case 'practice':
      return { text: 'text-[#FB7185] print:text-[#BE123C]', bar: '#E11D48' };
  }
};

export const ResultReport: React.FC<ResultReportProps> = ({
  mode,
  records,
  xp,
  bestCombo,
  onReplay,
  onChangeMode,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const report = evaluateAchievement(records);
  const modeMeta = GRADE_MODE_OPTIONS.find((m) => m.id === mode);
  const printedDate = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full lg:w-[70vw] max-w-[1360px] mx-auto space-y-6 print:w-full print:max-w-none print:space-y-4"
    >
      {/* Print-Only Formal Header */}
      <div className="print-only pb-3 border-b-2 border-[#0F172A]">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-display font-extrabold text-2xl text-[#0F172A]">
            별빛 수학 탐험대 성취도 진단 결과표
          </h1>
          <span className="text-sm text-[#475569]">진단일: {printedDate}</span>
        </div>
      </div>

      {/* Golden Treasure Planet Landing Summary */}
      <section className="print-card rounded-3xl border border-[#28407A] bg-[#101C3F]/90 backdrop-blur-md p-6 md:p-9 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 flex-1 min-w-0">
            <p className="text-sm md:text-base font-bold text-[#FBBF24] print:text-[#1D4ED8]">
              {modeMeta?.label ?? '우주 수학'} 보물 기지 착륙 완료
            </p>
            <h1 className="print-ink font-display font-extrabold text-[1.9rem] md:text-[2.5rem] leading-tight tracking-[-0.025em] text-[#F8FBFF]">
              {report.rank.title}
            </h1>
            <p className="print-muted text-base md:text-lg text-[#D2E0F7] leading-relaxed">
              {report.rank.summary}
            </p>
          </div>

          {/* Rewards Panel */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="print-subcard rounded-2xl bg-[#09122B] border border-[#24396E] px-4 py-3.5 text-center">
              <Star className="w-5 h-5 text-[#FBBF24] fill-[#FBBF24] mx-auto mb-1" />
              <p className="print-ink font-display font-extrabold text-scale-heading tabular-nums text-[#F8FBFF]">
                {report.totalStars}
              </p>
              <p className="print-muted text-scale-sm text-[#B6C8E8]">모은 별</p>
            </div>
            <div className="print-subcard rounded-2xl bg-[#09122B] border border-[#24396E] px-4 py-3.5 text-center">
              <Award className="w-5 h-5 text-[#34D399] print:text-[#059669] mx-auto mb-1" />
              <p className="print-ink font-display font-extrabold text-scale-heading tabular-nums text-[#F8FBFF]">
                {report.passed}/{report.total}
              </p>
              <p className="print-muted text-scale-sm text-[#B6C8E8]">통과 관문</p>
            </div>
            <div className="print-subcard rounded-2xl bg-[#09122B] border border-[#24396E] px-4 py-3.5 text-center">
              <Sparkles className="w-5 h-5 text-[#38BDF8] print:text-[#2563EB] mx-auto mb-1" />
              <p className="print-ink font-display font-extrabold text-scale-heading tabular-nums text-[#F8FBFF]">
                {xp}
              </p>
              <p className="print-muted text-scale-sm text-[#B6C8E8]">최고 {bestCombo}연속</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Planet Achievement Report */}
      <section className="print-card rounded-3xl border border-[#28407A] bg-[#101C3F]/90 backdrop-blur-md p-6 md:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <h2 className="print-ink font-display font-bold text-scale-heading text-[#F8FBFF]">
            행성별 탐사 성취도 한눈에 보기
          </h2>
          <p className="print-muted text-scale-sm text-[#B6C8E8]">
            2022 개정 수학 교육과정 성취기준 연동
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {report.domainSummaries.map((item) => {
            const meta = CURRICULUM_DOMAINS[item.domain];
            const style = tierStyle(item.tier);
            const pct = Math.round(item.rate * 100);
            return (
              <div
                key={item.domain}
                className="print-subcard rounded-2xl bg-[#0A1430] border border-[#24396E] p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="print-ink font-bold text-scale-body text-[#F8FBFF]">
                    {meta.islandName}
                    <span className="print-muted ml-2 font-normal text-scale-sm text-[#B6C8E8]">
                      {meta.nameKo}
                    </span>
                  </h3>
                  <span className={`font-bold text-scale-sm ${style.text}`}>
                    {getTierLabel(item.tier)}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="w-full h-2.5 rounded-full bg-[#192A56] print:bg-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-500 ease-out"
                      style={{ width: `${Math.max(8, pct)}%`, backgroundColor: style.bar }}
                    />
                  </div>
                  <div className="print-muted flex items-center justify-between text-scale-sm text-[#B6C8E8] tabular-nums">
                    <span>
                      {item.passed} / {item.total} 관문 통과
                    </span>
                    <span className="font-display font-semibold">
                      {item.standardCodes.join(', ')}
                    </span>
                  </div>
                </div>

                <p className="print-muted text-scale-sm text-[#C8D7F2]">
                  {item.studyTip}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Log Drawer (Always expanded in Print Mode) */}
      <section className="print-card rounded-3xl border border-[#28407A] bg-[#101C3F]/90 backdrop-blur-md overflow-hidden">
        <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-scale-body text-[#F8FBFF] print-ink hover:bg-[#172857] cursor-pointer"
        >
          <span>탐사 일지 자세히 보기 ({records.length}관문)</span>
          <span className="no-print">
            {showDetails ? (
              <ChevronUp className="w-5 h-5 text-[#B6C8E8]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#B6C8E8]" />
            )}
          </span>
        </button>

        <div
          className={`border-t border-[#22366B] print:border-[#CBD5E1] divide-y divide-[#1D3061] print:divide-[#E2E8F0] ${
            showDetails ? 'block' : 'hidden print:block'
          }`}
        >
          {records.map((rec, idx) => (
            <div key={rec.question.id} className="px-6 py-3.5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                {rec.passed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#34D399] print:text-[#059669] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#FB7185] print:text-[#E11D48] shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="print-ink text-scale-sm font-bold text-[#F8FBFF]">
                    {idx + 1}. {rec.question.prompt}
                  </p>
                  <p className="print-muted text-scale-sm text-[#B6C8E8] mt-0.5">
                    정답: {rec.question.answer}
                    <span className="ml-3">내 답: {rec.userAnswer}</span>
                    <span className="ml-3 font-display">{rec.question.standardCode}</span>
                  </p>
                </div>
              </div>
              <span className="text-scale-sm font-display font-bold tabular-nums text-[#FBBF24] print:text-[#B45309] shrink-0">
                ★ {rec.starsEarned}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Actions (Hidden in Print Mode) */}
      <div className="no-print flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={handlePrint}
          className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#071026] font-extrabold text-scale-body shadow-md cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          결과 인쇄하기
        </button>
        <button
          type="button"
          onClick={onReplay}
          className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#FBBF24] hover:bg-[#F59E0B] text-[#09122B] font-extrabold text-scale-body shadow-md cursor-pointer"
        >
          <RefreshCcw className="w-4 h-4" />
          새 미션으로 다시 탐험하기
        </button>
        <button
          type="button"
          onClick={onChangeMode}
          className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#13224A] hover:bg-[#1B2F63] border border-[#2E498C] text-[#F8FBFF] font-bold text-scale-body cursor-pointer"
        >
          <Rocket className="w-4 h-4 text-[#38BDF8]" />
          다른 단계 선택하기
        </button>
      </div>
    </motion.div>
  );
};
