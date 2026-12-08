import React from 'react';
import type { CountingItem, PatternItem, ShapeKind, VisualSpec } from '../types/assessment';

const renderCountingIcon = (item: CountingItem, key: number) => {
  switch (item) {
    case 'apple':
      return (
        <svg key={key} viewBox="0 0 36 36" className="w-11 h-11 md:w-14 md:h-14" aria-hidden="true">
          <path d="M18 10 C18 6, 22 4, 24 5" stroke="#059669" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="22" cy="8" rx="4" ry="2.2" fill="#10B981" transform="rotate(-20 22 8)" />
          <path
            d="M18 12 C13 9, 7 13, 8 20 C9 27, 14 31, 18 29 C22 31, 27 27, 28 20 C29 13, 23 9, 18 12 Z"
            fill="#F43F5E"
          />
          <ellipse cx="13.5" cy="17" rx="2" ry="3.2" fill="#FDA4AF" opacity="0.65" />
        </svg>
      );
    case 'star':
      return (
        <svg key={key} viewBox="0 0 36 36" className="w-11 h-11 md:w-14 md:h-14" aria-hidden="true">
          <polygon
            points="18,4 22.3,13 32,14.2 24.8,21 26.6,30.8 18,26 9.4,30.8 11.2,21 4,14.2 13.7,13"
            fill="#F59E0B"
            stroke="#D97706"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'acorn':
      return (
        <svg key={key} viewBox="0 0 36 36" className="w-11 h-11 md:w-14 md:h-14" aria-hidden="true">
          <path d="M18 5 L18 10" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M9 15 C9 10, 27 10, 27 15 Z" fill="#92400E" />
          <path d="M11 15 L25 15 C25 24, 21 29, 18 31 C15 29, 11 24, 11 15 Z" fill="#D97706" />
        </svg>
      );
    case 'shell':
      return (
        <svg key={key} viewBox="0 0 36 36" className="w-11 h-11 md:w-14 md:h-14" aria-hidden="true">
          <path
            d="M18 29 L8 18 C7 12, 12 8, 18 8 C24 8, 29 12, 28 18 Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M18 8 L18 28 M13 10 L17 28 M23 10 L19 28" stroke="#E0F2FE" strokeWidth="1.3" />
        </svg>
      );
  }
};

const renderPatternTile = (item: PatternItem) => {
  switch (item.shape) {
    case 'circle':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
          <circle cx="20" cy="20" r="14" fill={item.color} />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
          <rect x="7" y="7" width="26" height="26" rx="4" fill={item.color} />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
          <polygon points="20,6 34,32 6,32" fill={item.color} strokeLinejoin="round" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
          <polygon points="20,5 35,20 20,35 5,20" fill={item.color} />
        </svg>
      );
  }
};

const renderShapeSvg = (shapeType: ShapeKind, highlight?: 'vertices' | 'sides' | 'right-angle') => {
  const verticesMap: Record<ShapeKind, Array<[number, number]>> = {
    triangle: [
      [110, 26],
      [182, 146],
      [38, 146],
    ],
    equilateral: [
      [110, 24],
      [180, 145],
      [40, 145],
    ],
    isosceles: [
      [110, 20],
      [162, 148],
      [58, 148],
    ],
    'right-triangle': [
      [52, 28],
      [52, 144],
      [176, 144],
    ],
    square: [
      [52, 30],
      [168, 30],
      [168, 146],
      [52, 146],
    ],
    rectangle: [
      [34, 42],
      [186, 42],
      [186, 134],
      [34, 134],
    ],
    pentagon: [
      [110, 22],
      [174, 68],
      [150, 144],
      [70, 144],
      [46, 68],
    ],
    hexagon: [
      [110, 22],
      [168, 55],
      [168, 121],
      [110, 154],
      [52, 121],
      [52, 55],
    ],
    trapezoid: [
      [72, 38],
      [148, 38],
      [182, 140],
      [38, 140],
    ],
    parallelogram: [
      [68, 38],
      [180, 38],
      [152, 140],
      [40, 140],
    ],
    circle: [],
  };

  if (shapeType === 'circle') {
    return (
      <svg viewBox="0 0 220 170" className="w-52 h-40 mx-auto" role="img" aria-label="원 도형">
        <circle cx="110" cy="85" r="58" fill="#EFF6FF" stroke="#2563EB" strokeWidth="4" />
      </svg>
    );
  }

  const pts = verticesMap[shapeType];
  const polyPoints = pts.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <svg viewBox="0 0 220 170" className="w-64 h-48 md:w-72 md:h-56 mx-auto" role="img" aria-label="도형 그림">
      <polygon
        points={polyPoints}
        fill="#ECFDF5"
        stroke="#059669"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {highlight === 'right-angle' && shapeType === 'right-triangle' && (
        <path d="M52 122 L74 122 L74 144" fill="none" stroke="#E11D48" strokeWidth="3.2" />
      )}
      {shapeType === 'equilateral' && (
        <>
          <line x1="69" y1="81" x2="81" y2="88" stroke="#047857" strokeWidth="3" />
          <line x1="151" y1="81" x2="139" y2="88" stroke="#047857" strokeWidth="3" />
          <line x1="110" y1="138" x2="110" y2="152" stroke="#047857" strokeWidth="3" />
        </>
      )}
      {shapeType === 'isosceles' && (
        <>
          <line x1="78" y1="80" x2="90" y2="86" stroke="#047857" strokeWidth="3" />
          <line x1="142" y1="80" x2="130" y2="86" stroke="#047857" strokeWidth="3" />
        </>
      )}
      {highlight === 'vertices' &&
        pts.map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="6.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
        ))}
    </svg>
  );
};

export const QuestionVisual: React.FC<{ visual: VisualSpec }> = ({ visual }) => {
  switch (visual.kind) {
    case 'counting': {
      const groupSize = visual.groupSize ?? 5;
      const groups: number[][] = [];
      for (let i = 0; i < visual.count; i += groupSize) {
        groups.push(
          Array.from({ length: Math.min(groupSize, visual.count - i) }, (_, idx) => i + idx),
        );
      }
      return (
        <div className="flex flex-wrap items-center justify-center gap-4 py-5 px-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          {groups.map((grp, gIdx) => (
            <div
              key={gIdx}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#E2EAF5]"
            >
              {grp.map((idx) => renderCountingIcon(visual.item, idx))}
            </div>
          ))}
        </div>
      );
    }

    case 'clock': {
      const minAngle = visual.minutes * 6;
      const hourAngle = (visual.hours % 12) * 30 + visual.minutes * 0.5;
      const nums = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      return (
        <svg viewBox="0 0 200 200" className="w-52 h-52 md:w-60 md:h-60 mx-auto" role="img" aria-label="아날로그 시계">
          <circle cx="100" cy="100" r="88" fill="#FFFFFF" stroke="#2563EB" strokeWidth="6" />
          <circle cx="100" cy="100" r="80" fill="none" stroke="#E2EAF5" strokeWidth="2" />
          {nums.map((n, i) => {
            const rad = ((i * 30 - 90) * Math.PI) / 180;
            const x = 100 + Math.cos(rad) * 65;
            const y = 100 + Math.sin(rad) * 65 + 5;
            return (
              <text
                key={n}
                x={x}
                y={y}
                textAnchor="middle"
                className="font-display font-bold fill-[#131C31]"
                fontSize="14"
              >
                {n}
              </text>
            );
          })}
          {/* Hour hand */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="56"
            stroke="#131C31"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 100 100)`}
          />
          {/* Minute hand */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="34"
            stroke="#2563EB"
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${minAngle} 100 100)`}
          />
          <circle cx="100" cy="100" r="5.5" fill="#F43F5E" />
        </svg>
      );
    }

    case 'shape':
      return (
        <div className="py-2 px-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          {renderShapeSvg(visual.shapeType, visual.highlight)}
        </div>
      );

    case 'pattern':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3.5 py-5 px-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          {visual.items.map((item, idx) => (
            <div
              key={idx}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center border-2 ${
                idx === visual.missingIndex
                  ? 'border-dashed border-[#7C3AED] bg-[#F5F3FF] text-[#7C3AED] font-display font-extrabold text-2xl'
                  : 'border-[#DCE6F5] bg-white'
              }`}
            >
              {idx === visual.missingIndex ? '?' : renderPatternTile(item)}
            </div>
          ))}
        </div>
      );

    case 'fraction': {
      if (visual.style === 'pie') {
        const slices = Array.from({ length: visual.denominator }, (_, i) => {
          const startAngle = (i * 360) / visual.denominator - 90;
          const endAngle = ((i + 1) * 360) / visual.denominator - 90;
          const r = 64;
          const cx = 80;
          const cy = 80;
          const x1 = cx + r * Math.cos((startAngle * Math.PI) / 180);
          const y1 = cy + r * Math.sin((startAngle * Math.PI) / 180);
          const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180);
          const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180);
          const largeArc = 360 / visual.denominator > 180 ? 1 : 0;
          const filled = i < visual.numerator;
          return (
            <path
              key={i}
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`}
              fill={filled ? '#2563EB' : '#EFF6FF'}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
          );
        });
        return (
          <svg viewBox="0 0 160 160" className="w-48 h-48 md:w-56 md:h-56 mx-auto" role="img" aria-label="분수 원형 그림">
            {slices}
            <circle cx="80" cy="80" r="64" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          </svg>
        );
      }

      const n2 = visual.numerator2 ?? 0;
      return (
        <div className="py-5 px-6 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          <div className="w-full max-w-xl mx-auto grid gap-1.5" style={{ gridTemplateColumns: `repeat(${visual.denominator}, minmax(0, 1fr))` }}>
            {Array.from({ length: visual.denominator }, (_, idx) => {
              let bg = 'bg-white';
              if (idx < visual.numerator) bg = 'bg-[#2563EB]';
              else if (idx < visual.numerator + n2) bg = 'bg-[#10B981]';
              return (
                <div
                  key={idx}
                  className={`h-14 md:h-16 rounded-lg border border-[#CBD5E1] ${bg}`}
                />
              );
            })}
          </div>
          {n2 > 0 && (
            <div className="flex items-center justify-center gap-5 mt-3 text-scale-sm text-[#4A5975]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#2563EB] inline-block" />
                {visual.numerator}/{visual.denominator}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-[#10B981] inline-block" />
                {n2}/{visual.denominator}
              </span>
            </div>
          )}
        </div>
      );
    }

    case 'angle': {
      const cx = 110;
      const cy = 128;
      const len = 82;
      const rad = (visual.degrees * Math.PI) / 180;
      const x2 = cx + len * Math.cos(rad);
      const y2 = cy - len * Math.sin(rad);
      const arcR = 32;
      const ax2 = cx + arcR * Math.cos(rad);
      const ay2 = cy - arcR * Math.sin(rad);
      const isRight = visual.degrees === 90;
      return (
        <div className="py-3 px-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          <svg viewBox="0 0 220 155" className="w-64 h-48 md:w-72 md:h-52 mx-auto" role="img" aria-label={`${visual.degrees}도 각도`}>
            <line x1={cx} y1={cy} x2={cx + len} y2={cy} stroke="#131C31" strokeWidth="4" strokeLinecap="round" />
            <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
            {isRight ? (
              <path d={`M ${cx + 20} ${cy} L ${cx + 20} ${cy - 20} L ${cx} ${cy - 20}`} fill="none" stroke="#E11D48" strokeWidth="3" />
            ) : (
              <path
                d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax2} ${ay2}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3.5"
              />
            )}
            <circle cx={cx} cy={cy} r="4.5" fill="#131C31" />
            <text
              x={cx + 38}
              y={cy - 18}
              className="font-display font-bold fill-[#2563EB]"
              fontSize="15"
            >
              {visual.degrees}°
            </text>
          </svg>
        </div>
      );
    }

    case 'bar-chart': {
      const maxVal = Math.max(...visual.bars.map((b) => b.value), 1);
      return (
        <div className="py-5 px-6 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          <p className="text-center font-bold text-[#131C31] text-base md:text-lg mb-5">
            {visual.title} ({visual.unit})
          </p>
          <div className="grid grid-cols-4 gap-4 items-end h-44 md:h-52 max-w-xl mx-auto pt-4">
            {visual.bars.map((bar) => {
              const pct = Math.max(16, Math.round((bar.value / maxVal) * 100));
              return (
                <div key={bar.label} className="flex flex-col items-center h-full justify-end">
                  <span className="font-display font-bold text-base md:text-lg tabular-nums text-[#131C31] mb-1.5">
                    {bar.value}
                  </span>
                  <div
                    className="w-12 md:w-16 rounded-t-xl"
                    style={{ height: `${pct}%`, backgroundColor: bar.color }}
                  />
                  <span className="mt-2.5 text-sm md:text-base font-medium text-[#4A5975]">
                    {bar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 'ruler': {
      const ticks = Array.from({ length: visual.maxCm + 1 }, (_, i) => i);
      const pctWidth = (visual.lengthCm / visual.maxCm) * 100;
      return (
        <div className="py-6 px-6 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          <div className="max-w-xl mx-auto space-y-3.5">
            <div className="relative h-11 flex items-center">
              <div
                className="h-9 rounded-r-full rounded-l-md bg-[#F59E0B] border-2 border-[#D97706] flex items-center px-4 text-white font-bold text-base shadow-xs"
                style={{ width: `${pctWidth}%` }}
              >
                <span className="truncate">{visual.objectName}</span>
              </div>
            </div>
            <div className="bg-[#FEF9C3] border border-[#EAB308] rounded-lg px-0 pt-1 pb-2">
              <div className="flex justify-between">
                {ticks.map((t) => (
                  <div key={t} className="flex flex-col items-center w-0">
                    <div className="w-0.5 h-3 bg-[#713F12]" />
                    <span className="text-[12px] font-display font-bold tabular-nums text-[#713F12] mt-1">
                      {t}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-right text-scale-sm text-[#4A5975]">단위: cm</p>
          </div>
        </div>
      );
    }

    case 'balance':
      return (
        <div className="py-5 px-6 rounded-2xl bg-[#F8FAFD] border border-[#DCE6F5]">
          <div className="max-w-xl mx-auto flex flex-col items-center">
            <div className="w-full flex items-center justify-between gap-4">
              <div className="flex-1 py-4 px-5 rounded-xl bg-white border-2 border-[#2563EB] text-center font-display font-bold text-2xl md:text-3xl tabular-nums text-[#131C31]">
                {visual.leftText}
              </div>
              <div className="w-12 h-12 rounded-full bg-[#2563EB] text-white font-display font-extrabold text-2xl flex items-center justify-center shrink-0">
                =
              </div>
              <div className="flex-1 py-4 px-5 rounded-xl bg-white border-2 border-[#7C3AED] text-center font-display font-bold text-2xl md:text-3xl tabular-nums text-[#131C31]">
                {visual.rightText}
              </div>
            </div>
            <div className="w-3/4 h-2 bg-[#CBD5E1] rounded-full mt-3" />
            <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-b-[16px] border-b-[#64748B] mt-0.5" />
          </div>
        </div>
      );
  }
};
