import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Delete,
  Flame,
  Heart,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Star,
} from 'lucide-react';
import { CURRICULUM_DOMAINS } from '../data/curriculumMap';
import { isAnswerCorrect } from '../engine/questionGenerator';
import { soundFx } from '../engine/soundEffects';
import type { QuestQuestion, QuestRecord } from '../types/assessment';
import { QuestMapBar } from './QuestMapBar';
import { QuestionVisual } from './QuestionVisual';

type GameStageProps = {
  deck: QuestQuestion[];
  currentIndex: number;
  records: QuestRecord[];
  combo: number;
  xp: number;
  onCompleteQuest: (record: QuestRecord) => void;
  onExit: () => void;
};

type StagePhase = 'answering' | 'retry' | 'correct' | 'revealed';

export const GameStage: React.FC<GameStageProps> = ({
  deck,
  currentIndex,
  records,
  combo,
  xp,
  onCompleteQuest,
  onExit,
}) => {
  const question = deck[currentIndex];
  const domainMeta = CURRICULUM_DOMAINS[question.domain];

  const [inputValue, setInputValue] = useState('');
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [phase, setPhase] = useState<StagePhase>('answering');
  const [lastStars, setLastStars] = useState(0);
  const [lastXpGain, setLastXpGain] = useState(0);
  const [submittedValue, setSubmittedValue] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    clearPendingTimer();
    setInputValue('');
    setAttemptsUsed(0);
    setShowHint(false);
    setPhase('answering');
    setLastStars(0);
    setLastXpGain(0);
    setSubmittedValue('');
  }, [question.id]);

  useEffect(() => {
    if (phase === 'answering' && question.format === 'input') {
      inputRef.current?.focus();
    }
  }, [phase, question.format, question.id]);

  useEffect(() => {
    return () => clearPendingTimer();
  }, []);

  const submitAnswer = (rawVal: string) => {
    if (phase !== 'answering') return;
    const trimmed = rawVal.trim();
    if (!trimmed) return;

    const nextAttempts = attemptsUsed + 1;
    setAttemptsUsed(nextAttempts);
    setSubmittedValue(trimmed);

    if (isAnswerCorrect(trimmed, question.answer)) {
      const stars = nextAttempts === 1 ? (showHint ? 2 : 3) : 1;
      const gain = stars * 20 + Math.min(combo, 4) * 5;
      setLastStars(stars);
      setLastXpGain(gain);
      setPhase('correct');
      soundFx.playCorrect(combo + 1);

      timerRef.current = window.setTimeout(() => {
        onCompleteQuest({
          question,
          passed: true,
          attemptsUsed: nextAttempts,
          starsEarned: stars,
          usedHint: showHint,
          userAnswer: trimmed,
        });
      }, 1150);
      return;
    }

    soundFx.playRetry();
    if (nextAttempts === 1) {
      setShowHint(true);
      setPhase('retry');
      timerRef.current = window.setTimeout(() => {
        setInputValue('');
        setPhase('answering');
      }, 1100);
    } else {
      setLastStars(0);
      setLastXpGain(10);
      setPhase('revealed');
      timerRef.current = window.setTimeout(() => {
        onCompleteQuest({
          question,
          passed: false,
          attemptsUsed: nextAttempts,
          starsEarned: 0,
          usedHint: showHint,
          userAnswer: trimmed,
        });
      }, 2100);
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (phase !== 'answering') return;
      if (question.format === 'choice' && question.choices) {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx !== -1 && question.choices[idx]) {
          e.preventDefault();
          submitAnswer(question.choices[idx]);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAnswer(inputValue);
  };

  const appendKeypad = (char: string) => {
    if (phase !== 'answering') return;
    soundFx.playClick();
    if (char === 'DEL') {
      setInputValue((prev) => prev.slice(0, -1));
      return;
    }
    if (char === '.' && inputValue.includes('.')) return;
    if (inputValue.length >= 8) return;
    setInputValue((prev) => prev + char);
  };

  const heartsLeft = Math.max(0, 2 - attemptsUsed);

  return (
    <div className="w-full lg:w-[70vw] max-w-[1360px] mx-auto space-y-5">
      {/* Spaceship Cockpit HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1.5" aria-label={`남은 방어막 ${heartsLeft}개`}>
            {[0, 1].map((idx) => (
              <Heart
                key={idx}
                className={`w-5 h-5 md:w-6 md:h-6 transition-transform duration-200 ${
                  idx < heartsLeft
                    ? 'text-[#FB7185] fill-[#FB7185]'
                    : 'text-[#334B80] fill-[#1B2C59]'
                }`}
              />
            ))}
            <span className="text-sm md:text-base font-medium text-[#B6C8E8] ml-1">
              방어막 {heartsLeft}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-sm md:text-base font-bold tabular-nums text-[#FBBF24]">
            <Flame className={`w-5 h-5 md:w-6 md:h-6 ${combo > 0 ? 'fill-[#FBBF24] text-[#F59E0B]' : 'text-[#4B6399]'}`} />
            <span>{combo}연속 부스트</span>
          </div>

          <div className="flex items-center gap-1.5 text-sm md:text-base font-display font-bold tabular-nums text-[#38BDF8]">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
            <span>{xp} 별빛 XP</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="text-sm md:text-base font-medium text-[#B6C8E8] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />
          기지로 돌아가기
        </button>
      </div>

      {/* Live Rocket Star-Map Progress */}
      <QuestMapBar deck={deck} currentIndex={currentIndex} records={records} />

      {/* Illuminated Mission Console Screen (High-Contrast White Surface inside Space Hull) */}
      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white text-[#121B33] rounded-3xl border-2 border-[#38BDF8]/40 p-6 md:p-10 lg:p-12 shadow-2xl overflow-hidden"
      >
        {/* Feedback Overlay */}
        <AnimatePresence>
          {phase === 'correct' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 bg-[#0B1533]/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-[#F8FBFF]"
            >
              <motion.div
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5 mb-3"
              >
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-9 h-9 ${
                      n <= lastStars
                        ? 'text-[#FBBF24] fill-[#FBBF24]'
                        : 'text-[#334B80] fill-[#1B2C59]'
                    }`}
                  />
                ))}
              </motion.div>
              <h2 className="font-display font-extrabold text-2xl text-[#34D399]">
                워프 관문 통과!
              </h2>
              <p className="mt-1.5 text-scale-body text-[#C8D7F2]">
                {question.explanation}
              </p>
              <p className="mt-3 font-display font-bold tabular-nums text-scale-sm text-[#FBBF24]">
                +{lastXpGain} 별빛 XP 획득
              </p>
            </motion.div>
          )}

          {phase === 'retry' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 bg-[#0B1533]/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-[#F8FBFF]"
            >
              <Heart className="w-12 h-12 text-[#FB7185] mb-3" />
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                방어막이 막아냈어요!
              </h2>
              <p className="mt-2.5 text-base md:text-lg text-[#D2E0F7]">
                항해 AI가 힌트를 열었어요. 천천히 한 번 더 도전해 볼까요?
              </p>
            </motion.div>
          )}

          {phase === 'revealed' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 bg-[#0B1533]/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-[#F8FBFF]"
            >
              <CheckCircle2 className="w-12 h-12 text-[#38BDF8] mb-3" />
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                정답은 <span className="text-[#FBBF24]">{question.answer}</span>입니다
              </h2>
              <p className="mt-2.5 text-base md:text-lg text-[#D2E0F7]">
                {question.explanation}
              </p>
              <p className="mt-3 text-sm md:text-base text-[#CBD9F2]">
                탐험 보너스 +10 XP를 받고 다음 행성으로 비행합니다.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stage & Planet Header (Zero grade labels, uses 단계!) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6EDF7]">
          <p className="text-sm md:text-base font-medium text-[#465675]">
            <span className="font-bold text-[#1D4ED8]">
              {question.grade}단계 {domainMeta.islandName}
            </span>
            <span className="ml-2.5 text-[#465675]">{question.subtopic}</span>
          </p>
          <span className="text-sm md:text-base font-display font-semibold tabular-nums text-[#465675]">
            {question.standardCode}
          </span>
        </div>

        {/* Question Prompt */}
        <div className="mt-7 space-y-2.5">
          <h2 className="font-display font-extrabold text-[1.5rem] md:text-[2rem] lg:text-[2.25rem] text-[#121B33] leading-snug tracking-[-0.02em]">
            {question.prompt}
          </h2>
          {question.subPrompt && (
            <p className="text-base md:text-xl font-medium text-[#465675] tabular-nums">
              {question.subPrompt}
            </p>
          )}
        </div>

        {/* Custom SVG Visual */}
        {question.visual && (
          <div className="mt-7">
            <QuestionVisual visual={question.visual} />
          </div>
        )}

        {/* Hint AI Drawer */}
        <div className="mt-6">
          {showHint ? (
            <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-5 py-3.5 text-sm md:text-base text-[#78350F]">
              <span className="font-bold mr-1.5">항해 AI 힌트:</span>
              {question.hint}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setShowHint(true);
              }}
              className="inline-flex items-center gap-2 text-sm md:text-base font-medium text-[#465675] hover:text-[#1D4ED8] cursor-pointer"
            >
              <HelpCircle className="w-5 h-5" />
              항해 AI 힌트 보기
            </button>
          )}
        </div>

        {/* Interactive Answer Area */}
        <div className="mt-7">
          {question.format === 'choice' && question.choices && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {question.choices.map((choice, idx) => {
                const isSelected = submittedValue === choice && phase !== 'answering';
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={phase !== 'answering'}
                    onClick={() => submitAnswer(choice)}
                    className={`btn-tactile flex items-center gap-4 text-left px-6 py-5 md:py-6 rounded-2xl border-2 font-bold text-lg md:text-2xl tabular-nums cursor-pointer ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#D7E1EF] bg-white hover:border-[#2563EB] hover:bg-[#F5F9FF] text-[#121B33]'
                    }`}
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#EAF0F8] text-[#465675] font-display font-bold text-base md:text-lg flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{choice}</span>
                  </button>
                );
              })}
            </div>
          )}

          {question.format === 'compare' && question.choices && (
            <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto">
              {question.choices.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  disabled={phase !== 'answering'}
                  onClick={() => submitAnswer(sym)}
                  className="btn-tactile py-6 rounded-2xl border-2 border-[#D7E1EF] bg-white hover:border-[#2563EB] hover:bg-[#EFF6FF] font-display font-extrabold text-4xl md:text-5xl text-[#121B33] cursor-pointer"
                >
                  {sym}
                </button>
              ))}
            </div>
          )}

          {question.format === 'input' && (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3.5">
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="decimal"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={phase !== 'answering'}
                  placeholder="정답 숫자를 입력하세요"
                  autoComplete="off"
                  className="flex-1 px-6 py-5 rounded-2xl bg-[#F4F7FB] border-2 border-[#D7E1EF] focus:border-[#2563EB] focus:bg-white focus:outline-none font-display font-bold text-xl md:text-3xl tabular-nums text-[#121B33]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || phase !== 'answering'}
                  className="btn-tactile inline-flex items-center justify-center gap-2.5 px-8 py-5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#CBD5E1] text-white font-bold text-lg md:text-xl cursor-pointer disabled:cursor-not-allowed"
                >
                  발사 확인
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2.5 pt-1">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', 'DEL'].map((key) => (
                  <button
                    key={key}
                    type="button"
                    disabled={phase !== 'answering'}
                    onClick={() => appendKeypad(key)}
                    aria-label={key === 'DEL' ? '지우기' : key}
                    className="btn-tactile py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-[#E2EAF5] border border-[#D7E1EF] font-display font-bold text-lg md:text-xl tabular-nums text-[#121B33] flex items-center justify-center cursor-pointer"
                  >
                    {key === 'DEL' ? <Delete className="w-5 h-5" /> : key}
                  </button>
                ))}
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
