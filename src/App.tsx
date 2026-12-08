import React, { useState } from 'react';
import { Rocket, Volume2, VolumeX } from 'lucide-react';
import { GameStage } from './components/GameStage';
import { IntroHub } from './components/IntroHub';
import { ResultReport } from './components/ResultReport';
import { SpaceBackdrop } from './components/SpaceBackdrop';
import { generateAssessmentDeck } from './engine/questionGenerator';
import { soundFx } from './engine/soundEffects';
import type { GradeMode, QuestQuestion, QuestRecord } from './types/assessment';

type AppScreen = 'intro' | 'playing' | 'result';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('intro');
  const [selectedMode, setSelectedMode] = useState<GradeMode>('all');
  const [deck, setDeck] = useState<QuestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [records, setRecords] = useState<QuestRecord[]>([]);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [xp, setXp] = useState(0);
  const [muted, setMuted] = useState(false);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFx.setMuted(next);
  };

  const startAdventure = (mode: GradeMode = selectedMode) => {
    soundFx.playClick();
    const freshDeck = generateAssessmentDeck(mode);
    setDeck(freshDeck);
    setCurrentIndex(0);
    setRecords([]);
    setCombo(0);
    setBestCombo(0);
    setXp(0);
    setScreen('playing');
  };

  const handleCompleteQuest = (record: QuestRecord) => {
    const nextRecords = [...records, record];
    const nextCombo = record.passed ? combo + 1 : 0;
    const nextBest = Math.max(bestCombo, nextCombo);
    const earnedXp = record.passed
      ? record.starsEarned * 20 + Math.min(combo, 4) * 5
      : 10;

    setRecords(nextRecords);
    setCombo(nextCombo);
    setBestCombo(nextBest);
    setXp((prev) => prev + earnedXp);

    if (currentIndex + 1 >= deck.length) {
      soundFx.playVictory();
      setScreen('result');
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#070D1F] text-[#F8FBFF] flex flex-col print-sheet">
      <div className="no-print">
        <SpaceBackdrop />
      </div>

      {/* Single-line Clean Space Command Header */}
      <header className="no-print sticky top-0 z-30 bg-[#070D1F]/80 backdrop-blur-md border-b border-[#1D3061]">
        <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 h-16 md:h-18 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setScreen('intro')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-xl bg-[#FBBF24] text-[#09122B] flex items-center justify-center shadow-sm">
              <Rocket className="w-5 h-5" />
            </span>
            <span className="font-display font-extrabold text-lg tracking-[-0.02em] text-[#F8FBFF]">
              별빛 수학 탐험대
            </span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? '효과음 켜기' : '효과음 끄기'}
            className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#101C3F] border border-[#28407A] text-scale-sm font-medium text-[#C8D7F2] hover:text-white cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-[#94A3B8]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#38BDF8]" />
            )}
            <span className="hidden sm:inline">{muted ? '소리 꺼짐' : '효과음'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-8 py-6 md:py-9 flex flex-col justify-center print:p-0 print:block">
        {screen === 'intro' && (
          <IntroHub
            selectedMode={selectedMode}
            onSelectMode={(m) => {
              soundFx.playClick();
              setSelectedMode(m);
            }}
            onStart={() => startAdventure(selectedMode)}
          />
        )}

        {screen === 'playing' && deck[currentIndex] && (
          <GameStage
            deck={deck}
            currentIndex={currentIndex}
            records={records}
            combo={combo}
            xp={xp}
            onCompleteQuest={handleCompleteQuest}
            onExit={() => setScreen('intro')}
          />
        )}

        {screen === 'result' && (
          <ResultReport
            mode={selectedMode}
            records={records}
            xp={xp}
            bestCombo={bestCombo}
            onReplay={() => startAdventure(selectedMode)}
            onChangeMode={() => setScreen('intro')}
          />
        )}
      </main>
    </div>
  );
}
