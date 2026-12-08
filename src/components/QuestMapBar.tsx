import React from 'react';
import { Rocket, Star } from 'lucide-react';
import { CURRICULUM_DOMAINS } from '../data/curriculumMap';
import type { QuestQuestion, QuestRecord } from '../types/assessment';

type QuestMapBarProps = {
  deck: QuestQuestion[];
  currentIndex: number;
  records: QuestRecord[];
};

export const QuestMapBar: React.FC<QuestMapBarProps> = ({ deck, currentIndex, records }) => {
  const currentQ = deck[currentIndex];
  const domainMeta = CURRICULUM_DOMAINS[currentQ.domain];
  const progressPct = deck.length > 1 ? (currentIndex / (deck.length - 1)) * 100 : 0;

  return (
    <div className="w-full rounded-2xl border border-[#28407A] bg-[#101C3F]/90 backdrop-blur-md px-5 py-4 md:px-7 md:py-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#071026] shrink-0 font-bold"
            style={{ backgroundColor: domainMeta.accentHex }}
          >
            <Rocket className="w-5 h-5" />
          </span>
          <p className="font-bold text-[#F8FBFF] text-base md:text-lg truncate">
            {domainMeta.islandName}
            <span className="font-medium text-[#B6C8E8] ml-2.5 text-sm md:text-base">
              {domainMeta.nameKo}
            </span>
          </p>
        </div>
        <span className="font-display font-bold tabular-nums text-sm md:text-base text-[#FBBF24] shrink-0">
          {currentIndex + 1} / {deck.length} 관문
        </span>
      </div>

      {/* Starlight Orbit Path with Flying Rocket */}
      <div className="relative flex items-center justify-between gap-1 py-1">
        <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-1 bg-[#22366B] rounded-full" />
        <div
          className="absolute left-3 top-1/2 -translate-y-1/2 h-1 rounded-full transition-[width] duration-300 ease-out"
          style={{
            width: deck.length > 1 ? `calc(${progressPct}% - 12px)` : '0%',
            background: 'linear-gradient(90deg, #38BDF8 0%, #FBBF24 100%)',
          }}
        />
        {deck.map((q, idx) => {
          const rec = records[idx];
          const isCurrent = idx === currentIndex;
          const isDone = Boolean(rec);
          const meta = CURRICULUM_DOMAINS[q.domain];
          return (
            <div
              key={q.id}
              title={`${idx + 1}관문: ${meta.islandName}`}
              className={`relative z-10 flex items-center justify-center rounded-full font-display font-bold tabular-nums transition-transform duration-200 ${
                isCurrent
                  ? 'w-10 h-10 md:w-11 md:h-11 text-[#071026] shadow-md scale-110 ring-4 ring-[#FBBF24]/35'
                  : isDone
                    ? 'w-8 h-8 text-[#071026]'
                    : 'w-7 h-7 md:w-8 md:h-8 bg-[#172857] text-[#9BB2DB] border border-[#2E498C]'
              }`}
              style={
                isCurrent
                  ? { backgroundColor: '#FBBF24' }
                  : isDone
                    ? { backgroundColor: rec.passed ? '#34D399' : '#64748B' }
                    : undefined
              }
            >
              {isCurrent ? (
                <Rocket className="w-4 h-4" />
              ) : isDone && rec.passed ? (
                <Star className="w-3.5 h-3.5 fill-current" />
              ) : (
                <span className="text-[12px]">{idx + 1}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
