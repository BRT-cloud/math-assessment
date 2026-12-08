import React from 'react';
import { Rocket } from 'lucide-react';
import { CURRICULUM_DOMAINS, DOMAIN_ORDER, GRADE_MODE_OPTIONS } from '../data/curriculumMap';
import type { DomainId, GradeMode } from '../types/assessment';

type IntroHubProps = {
  selectedMode: GradeMode;
  onSelectMode: (mode: GradeMode) => void;
  onStart: () => void;
};

const renderPlanetSvg = (id: DomainId) => {
  switch (id) {
    case 'number-operations':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id="p-num" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#p-num)" />
          <ellipse cx="26" cy="24" rx="6" ry="3.5" fill="#E0F2FE" opacity="0.55" transform="rotate(-20 26 24)" />
          <circle cx="40" cy="38" r="4" fill="#0284C7" opacity="0.6" />
        </svg>
      );
    case 'change-relationships':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id="p-chg" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#DDD6FE" />
              <stop offset="100%" stopColor="#6D28D9" />
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="34" rx="28" ry="8" fill="none" stroke="#C4B5FD" strokeWidth="3.5" transform="rotate(-18 32 34)" />
          <circle cx="32" cy="32" r="18" fill="url(#p-chg)" />
          <path d="M 8 41 A 28 8 -18 0 0 56 26" fill="none" stroke="#EDE9FE" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'geometry-measurement':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id="p-geo" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#047857" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#p-geo)" />
          <polygon points="32,18 44,40 20,40" fill="none" stroke="#ECFDF5" strokeWidth="2.5" strokeLinejoin="round" opacity="0.85" />
        </svg>
      );
    case 'data-probability':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id="p-dat" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#p-dat)" />
          <rect x="21" y="32" width="5" height="10" rx="1.5" fill="#FFFBEB" opacity="0.9" />
          <rect x="29.5" y="25" width="5" height="17" rx="1.5" fill="#FFFBEB" opacity="0.9" />
          <rect x="38" y="20" width="5" height="22" rx="1.5" fill="#FFFBEB" opacity="0.9" />
        </svg>
      );
  }
};

export const IntroHub: React.FC<IntroHubProps> = ({
  selectedMode,
  onSelectMode,
  onStart,
}) => {
  const activeOption =
    GRADE_MODE_OPTIONS.find((o) => o.id === selectedMode) ?? GRADE_MODE_OPTIONS[0];

  return (
    <div className="w-full lg:w-[70vw] max-w-[1360px] mx-auto space-y-7">
      {/* Space Launchpad Hero Stage */}
      <section className="relative rounded-3xl border border-[#28407A] bg-[#101C3F]/85 backdrop-blur-md p-6 md:p-10 shadow-2xl overflow-hidden">
        {/* Illustrated Constellation Flight Path across the top */}
        <div className="mb-6">
          <svg
            viewBox="0 0 720 118"
            className="w-full h-24 md:h-28"
            role="img"
            aria-label="4개의 우주 행성을 잇는 별빛 항로"
          >
            <path
              d="M 55 82 Q 190 18, 330 62 T 665 36"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              strokeDasharray="6 7"
              opacity="0.7"
            />
            {/* Launch Rocket */}
            <g transform="translate(34, 58) rotate(-28)">
              <path d="M 16 2 C 25 10, 27 22, 24 32 L 8 32 C 5 22, 7 10, 16 2 Z" fill="#F8FBFF" />
              <circle cx="16" cy="17" r="4.5" fill="#38BDF8" />
              <path d="M 8 24 L 2 34 L 9 32 Z" fill="#FB7185" />
              <path d="M 24 24 L 30 34 L 23 32 Z" fill="#FB7185" />
              <path d="M 12 33 L 16 44 L 20 33 Z" fill="#FBBF24" />
            </g>
            {/* 4 Orbit Waypoints */}
            <g>
              <circle cx="195" cy="46" r="14" fill="#38BDF8" />
              <circle cx="191" cy="42" r="4" fill="#E0F2FE" opacity="0.6" />
              <text x="195" y="79" textAnchor="middle" fill="#B6C8E8" fontSize="13" fontWeight="700">
                숫자 행성
              </text>
            </g>
            <g>
              <ellipse cx="350" cy="64" rx="22" ry="6" fill="none" stroke="#C4B5FD" strokeWidth="2.5" transform="rotate(-15 350 64)" />
              <circle cx="350" cy="64" r="13" fill="#8B5CF6" />
              <text x="350" y="96" textAnchor="middle" fill="#B6C8E8" fontSize="13" fontWeight="700">
                규칙 성운
              </text>
            </g>
            <g>
              <circle cx="505" cy="54" r="14" fill="#10B981" />
              <polygon points="505,46 512,59 498,59" fill="none" stroke="#ECFDF5" strokeWidth="1.8" />
              <text x="505" y="87" textAnchor="middle" fill="#B6C8E8" fontSize="13" fontWeight="700">
                도형 위성
              </text>
            </g>
            <g>
              <circle cx="655" cy="38" r="16" fill="#F59E0B" />
              <polygon
                points="655,27 658,34 665,35 660,40 661,47 655,43 649,47 650,40 645,35 652,34"
                fill="#FFFBEB"
              />
              <text x="655" y="72" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="700">
                보물 기지
              </text>
            </g>
          </svg>
        </div>

        <div className="w-full">
          <h1 className="font-display font-extrabold text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] leading-[1.2] tracking-[-0.025em] text-[#F8FBFF]">
            우주선을 타고 떠나는 별빛 수학 대모험
          </h1>
          <p className="mt-3 text-base md:text-lg text-[#D2E0F7] leading-relaxed">
            4개의 신비한 행성을 탐험하며 3~5분 안에 나의 수학 실력을 재미있게 확인해 보세요.
          </p>
        </div>

        {/* Connected Segmented Stage Selector (1단계 ~ 4단계, 전체 탐험) */}
        <div className="mt-8">
          <p className="text-scale-sm font-bold text-[#F8FBFF] mb-3">
            도전할 탐험 단계를 선택하세요
          </p>
          <div
            role="radiogroup"
            aria-label="탐험 단계 선택"
            className="grid grid-cols-2 sm:grid-cols-5 p-1.5 rounded-2xl bg-[#09122B] border border-[#24396E] gap-1"
          >
            {GRADE_MODE_OPTIONS.map((opt) => {
              const active = opt.id === selectedMode;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectMode(opt.id)}
                  className={`py-2.5 px-3 rounded-xl font-bold text-scale-sm btn-tactile cursor-pointer ${
                    active
                      ? 'bg-[#38BDF8] text-[#071026] shadow-sm'
                      : 'text-[#B6C8E8] hover:text-white hover:bg-[#152552]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Launch Bar */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#22366B]">
            <div className="min-w-0">
              <p className="font-bold text-[#F8FBFF] text-base md:text-lg">
                {activeOption.label} 항로
                <span className="ml-2.5 font-display font-bold tabular-nums text-[#FBBF24]">
                  {activeOption.questCount}관문
                </span>
                <span className="ml-2.5 font-normal text-[#CBD9F2] text-sm md:text-base">
                  {activeOption.estimatedMinutes}
                </span>
              </p>
              <p className="text-sm md:text-base text-[#CBD9F2] mt-1">
                {activeOption.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={onStart}
              className="btn-tactile shrink-0 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#FBBF24] hover:bg-[#F59E0B] text-[#09122B] font-extrabold text-scale-body shadow-lg cursor-pointer"
            >
              <Rocket className="w-5 h-5" />
              우주선 발사하기
            </button>
          </div>
        </div>
      </section>

      {/* 4 Explorable Planets Overview */}
      <section aria-label="탐험할 4개의 우주 행성">
        <h2 className="font-display font-bold text-scale-heading text-[#F8FBFF] mb-4 px-1">
          탐험하게 될 4개의 우주 행성
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {DOMAIN_ORDER.map((id) => {
            const meta = CURRICULUM_DOMAINS[id];
            return (
              <div
                key={id}
                className="rounded-2xl p-5 border backdrop-blur-sm flex flex-col justify-between gap-3"
                style={{
                  backgroundColor: `${meta.surfaceHex}CC`,
                  borderColor: meta.borderHex,
                }}
              >
                <div className="flex items-center gap-3">
                  {renderPlanetSvg(id)}
                  <div>
                    <h3 className="font-bold text-[#F8FBFF] text-scale-body">
                      {meta.islandName}
                    </h3>
                    <p className="text-scale-sm font-semibold" style={{ color: meta.accentHex }}>
                      {meta.nameKo}
                    </p>
                  </div>
                </div>
                <p className="text-scale-sm text-[#C8D7F2]">
                  {meta.shortDesc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
