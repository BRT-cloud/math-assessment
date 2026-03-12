import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, ArrowRight, RefreshCcw, Star, AlertCircle, CheckCircle2, Trophy, Play, Lightbulb } from 'lucide-react';

type Question = {
  level: number;
  description: string;
  text: string;
  answer: string;
};

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateQuestion = (level: number): Question => {
  let text = '';
  let answer = '';
  let description = '';

  switch (level) {
    case 1: {
      description = '1~9까지의 수 세기';
      const count = rand(1, 9);
      const apples = Array(count).fill('🍎').join('');
      text = `사과가 모두 몇 개인가요?\n${apples}`;
      answer = count.toString();
      break;
    }
    case 2: {
      description = '수 크기 비교하기';
      const a = rand(1, 10);
      let b = rand(1, 10);
      while (a === b) b = rand(1, 10);
      text = `다음 중 더 큰 수는 무엇인가요?\n[ ${a}, ${b} ]`;
      answer = Math.max(a, b).toString();
      break;
    }
    case 3: {
      description = '받아올림이 없는 한 자리 수 덧셈';
      const a = rand(1, 8);
      const b = rand(1, 9 - a);
      text = `${a} + ${b} = ?`;
      answer = (a + b).toString();
      break;
    }
    case 4: {
      description = '받아내림이 없는 한 자리 수 뺄셈';
      const a = rand(2, 9);
      const b = rand(1, a - 1);
      text = `${a} - ${b} = ?`;
      answer = (a - b).toString();
      break;
    }
    case 5: {
      description = '받아올림이 있는 한 자리 수 덧셈';
      const a = rand(5, 9);
      const b = rand(11 - a, 9);
      text = `${a} + ${b} = ?`;
      answer = (a + b).toString();
      break;
    }
    case 6: {
      description = '받아내림이 있는 십몇 - 몇';
      const a = rand(11, 18);
      const b = rand(a - 9, 9);
      text = `${a} - ${b} = ?`;
      answer = (a - b).toString();
      break;
    }
    case 7: {
      description = '받아올림이 없는 두 자리 수 덧셈';
      const a1 = rand(1, 8);
      const a2 = rand(1, 8);
      const b1 = rand(1, 9 - a1);
      const b2 = rand(1, 9 - a2);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      text = `${a} + ${b} = ?`;
      answer = (a + b).toString();
      break;
    }
    case 8: {
      description = '받아내림이 없는 두 자리 수 뺄셈';
      const a1 = rand(2, 9);
      const a2 = rand(2, 9);
      const b1 = rand(1, a1 - 1);
      const b2 = rand(1, a2 - 1);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      text = `${a} - ${b} = ?`;
      answer = (a - b).toString();
      break;
    }
    case 9: {
      description = '받아올림이 있는 두 자리 수 덧셈';
      const a1 = rand(1, 7);
      const a2 = rand(5, 9);
      const b1 = rand(1, 8 - a1);
      const b2 = rand(11 - a2, 9);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      text = `${a} + ${b} = ?`;
      answer = (a + b).toString();
      break;
    }
    case 10: {
      description = '받아내림이 있는 두 자리 수 뺄셈';
      const a1 = rand(3, 9);
      const a2 = rand(1, 8);
      const b1 = rand(1, a1 - 2);
      const b2 = rand(a2 + 1, 9);
      const a = a1 * 10 + a2;
      const b = b1 * 10 + b2;
      text = `${a} - ${b} = ?`;
      answer = (a - b).toString();
      break;
    }
    case 11: {
      description = '세 자리 수 덧셈';
      const a = rand(100, 800);
      const b = rand(100, 999 - a);
      text = `${a} + ${b} = ?`;
      answer = (a + b).toString();
      break;
    }
    case 12: {
      description = '세 자리 수 뺄셈';
      const a = rand(300, 999);
      const b = rand(100, a - 100);
      text = `${a} - ${b} = ?`;
      answer = (a - b).toString();
      break;
    }
    case 13: {
      description = '구구단 (2~5단)';
      const a = rand(2, 5);
      const b = rand(2, 9);
      text = `${a} × ${b} = ?`;
      answer = (a * b).toString();
      break;
    }
    case 14: {
      description = '구구단 (6~9단)';
      const a = rand(6, 9);
      const b = rand(2, 9);
      text = `${a} × ${b} = ?`;
      answer = (a * b).toString();
      break;
    }
    case 15: {
      description = '나머지가 없는 나눗셈';
      const b = rand(2, 9);
      const ans = rand(2, 9);
      const a = b * ans;
      text = `${a} ÷ ${b} = ?`;
      answer = ans.toString();
      break;
    }
    case 16: {
      description = '두 자리 수 × 한 자리 수';
      const a = rand(11, 99);
      const b = rand(2, 9);
      text = `${a} × ${b} = ?`;
      answer = (a * b).toString();
      break;
    }
    case 17: {
      description = '두 자리 수 ÷ 한 자리 수 (나머지 없음)';
      const b = rand(2, 9);
      const ans = rand(11, 49);
      const a = b * ans;
      text = `${a} ÷ ${b} = ?`;
      answer = ans.toString();
      break;
    }
    case 18: {
      description = '나눗셈의 나머지 구하기';
      const b = rand(3, 9);
      const ans = rand(2, 9);
      const rem = rand(1, b - 1);
      const a = b * ans + rem;
      text = `${a} ÷ ${b} 의 나머지는 얼마인가요?`;
      answer = rem.toString();
      break;
    }
    case 19: {
      description = '두 자리 수 × 두 자리 수';
      const a = rand(11, 99);
      const b = rand(11, 99);
      text = `${a} × ${b} = ?`;
      answer = (a * b).toString();
      break;
    }
    case 20: {
      description = '세 자리 수 ÷ 한 자리 수';
      const b = rand(2, 9);
      const ans = rand(50, 150);
      const a = b * ans;
      text = `${a} ÷ ${b} = ?`;
      answer = ans.toString();
      break;
    }
    case 21: {
      description = '분모가 같은 분수의 덧셈/뺄셈';
      const isAdd = Math.random() > 0.5;
      const den = rand(4, 9);
      if (isAdd) {
        const num1 = rand(1, den - 2);
        const num2 = rand(1, den - num1 - 1);
        text = `${num1}/${den} + ${num2}/${den} = ?/${den}\n?에 들어갈 숫자는?`;
        answer = (num1 + num2).toString();
      } else {
        const num1 = rand(3, den - 1);
        const num2 = rand(1, num1 - 1);
        text = `${num1}/${den} - ${num2}/${den} = ?/${den}\n?에 들어갈 숫자는?`;
        answer = (num1 - num2).toString();
      }
      break;
    }
    case 22: {
      description = '소수의 덧셈/뺄셈';
      const isAdd = Math.random() > 0.5;
      if (isAdd) {
        const a = rand(11, 50) / 10;
        const b = rand(11, 50) / 10;
        text = `${a.toFixed(1)} + ${b.toFixed(1)} = ?`;
        answer = (a + b).toFixed(1).toString();
      } else {
        const a = rand(50, 99) / 10;
        const b = rand(11, a * 10 - 10) / 10;
        text = `${a.toFixed(1)} - ${b.toFixed(1)} = ?`;
        answer = (a - b).toFixed(1).toString();
      }
      break;
    }
    case 23: {
      description = '덧셈과 뺄셈의 혼합 계산';
      const a = rand(20, 50);
      const b = rand(10, 30);
      const c = rand(5, 20);
      text = `${a} - ${b} + ${c} = ?`;
      answer = (a - b + c).toString();
      break;
    }
    case 24: {
      description = '곱셈과 나눗셈의 혼합 계산';
      const a = rand(2, 9);
      const b = rand(2, 9);
      const c = rand(2, 9);
      const start = a * b * c;
      text = `${start} ÷ ${a} ÷ ${b} = ?`;
      answer = c.toString();
      break;
    }
    case 25: {
      description = '사칙연산 혼합 계산';
      const a = rand(10, 30);
      const b = rand(2, 9);
      const c = rand(2, 9);
      text = `${a} + ${b} × ${c} = ?`;
      answer = (a + b * c).toString();
      break;
    }
    case 26: {
      description = '괄호가 있는 혼합 계산';
      const a = rand(10, 30);
      const b = rand(2, 9);
      const c = rand(2, 9);
      text = `(${a} - ${b}) × ${c} = ?`;
      answer = ((a - b) * c).toString();
      break;
    }
    case 27: {
      description = '문장제 문제 (덧셈/뺄셈)';
      const a = rand(15, 30);
      const b = rand(5, 12);
      text = `철수는 사탕을 ${a}개 가지고 있었습니다. 동생에게 ${b}개를 주었습니다. 철수에게 남은 사탕은 몇 개인가요?`;
      answer = (a - b).toString();
      break;
    }
    case 28: {
      description = '문장제 문제 (곱셈/나눗셈)';
      const a = rand(5, 12);
      const b = rand(4, 9);
      text = `한 상자에 과자가 ${a}개씩 들어있습니다. ${b}상자에 들어있는 과자는 모두 몇 개인가요?`;
      answer = (a * b).toString();
      break;
    }
    case 29: {
      description = '문장제 문제 (혼합 계산)';
      const a = rand(20, 40);
      const b = rand(3, 6);
      const c = rand(2, 5);
      const total = a * b;
      text = `구슬이 ${total}개 있습니다. ${b}명에게 똑같이 나누어 주었습니다. 그 중 한 명이 구슬을 ${c}개 잃어버렸습니다. 이 사람이 지금 가지고 있는 구슬은 몇 개인가요?`;
      answer = (a - c).toString();
      break;
    }
    case 30: {
      description = '문장제 문제 (분수/소수)';
      const a = rand(15, 35) / 10;
      const b = rand(5, 12) / 10;
      text = `주스가 ${a.toFixed(1)}리터 있습니다. 친구와 함께 ${b.toFixed(1)}리터를 마셨습니다. 남은 주스는 몇 리터인가요?`;
      answer = (a - b).toFixed(1).toString();
      break;
    }
    default:
      text = '알 수 없는 단계입니다.';
      answer = '0';
  }

  return { level, description, text, answer };
};

const getAnalysis = (passedCount: number) => {
  if (passedCount === 30) return "완벽합니다! 30단계의 모든 과정을 마스터했습니다. 최고의 수학 실력입니다!";
  if (passedCount >= 25) return "매우 훌륭한 수학 실력을 가지고 있습니다! 틀린 문제의 개념만 조금 더 복습하면 완벽해질 거예요.";
  if (passedCount >= 20) return "사칙연산의 기본기가 탄탄합니다. 혼합 계산이나 문장제 문제 등 복잡한 문제를 더 연습해보세요.";
  if (passedCount >= 10) return "기초적인 연산은 잘 이해하고 있습니다. 두 자리 수 이상의 계산과 구구단을 집중적으로 연습해보세요.";
  return "수학의 기초를 다지고 있는 단계입니다. 수 세기와 덧셈, 뺄셈부터 차근차근 연습해보세요!";
};

const getStudyFeedback = (failedLevels: number[]) => {
  if (failedLevels.length === 0) return ["현재 완벽한 상태입니다! 다음 단계의 수학을 선행학습해도 좋습니다."];
  
  const feedbacks = new Set<string>();
  
  failedLevels.forEach(level => {
    if (level <= 2) feedbacks.add("수 세기와 숫자의 크기 비교 등 수의 기초 개념을 복습해보세요.");
    else if (level <= 6) feedbacks.add("받아올림과 받아내림이 있는 한 자리 수 덧셈/뺄셈을 반복 연습하여 계산 속도를 높여보세요.");
    else if (level <= 12) feedbacks.add("두 자리 수 이상의 덧셈과 뺄셈에서 자릿수를 맞추어 계산하는 연습이 필요합니다.");
    else if (level <= 14) feedbacks.add("구구단을 2단부터 9단까지 빠르고 정확하게 외울 수 있도록 암기해보세요.");
    else if (level <= 20) feedbacks.add("세로셈을 이용한 두 자리 수 이상의 곱셈과 나눗셈(나머지 포함) 원리를 다시 확인해보세요.");
    else if (level <= 22) feedbacks.add("분모가 같은 분수의 연산과 소수의 자릿수를 맞추어 계산하는 방법을 복습해보세요.");
    else if (level <= 26) feedbacks.add("괄호가 있거나 곱셈/나눗셈이 섞여 있는 혼합 계산의 올바른 계산 순서를 익혀보세요.");
    else if (level <= 30) feedbacks.add("긴 문장으로 된 문제에서 구하려는 것이 무엇인지 파악하고 알맞은 식을 세우는 연습을 해보세요.");
  });

  return Array.from(feedbacks);
};

type TestStatus = 'intro' | 'testing' | 'result';

export default function App() {
  const [status, setStatus] = useState<TestStatus>('intro');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [question, setQuestion] = useState<Question | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [failedLevels, setFailedLevels] = useState<number[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status === 'testing' && !feedback) {
      inputRef.current?.focus();
    }
  }, [question, status, feedback]);

  const startGame = () => {
    setStatus('testing');
    setCurrentLevel(1);
    setFailedLevels([]);
    setAttempts(0);
    setFeedback(null);
    setInputValue('');
    setQuestion(generateQuestion(1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question || !inputValue.trim() || feedback) return;

    if (inputValue.trim() === question.answer) {
      setFeedback('correct');
      setTimeout(() => {
        if (currentLevel === 30) {
          setStatus('result');
        } else {
          const nextLevel = currentLevel + 1;
          setCurrentLevel(nextLevel);
          setAttempts(0);
          setInputValue('');
          setQuestion(generateQuestion(nextLevel));
          setFeedback(null);
        }
      }, 1200);
    } else {
      setFeedback('incorrect');
      if (attempts === 0) {
        setAttempts(1);
        setTimeout(() => {
          setInputValue('');
          setQuestion(generateQuestion(currentLevel));
          setFeedback(null);
        }, 1500);
      } else {
        setFailedLevels(prev => [...prev, currentLevel]);
        setTimeout(() => {
          if (currentLevel === 30) {
            setStatus('result');
          } else {
            const nextLevel = currentLevel + 1;
            setCurrentLevel(nextLevel);
            setAttempts(0);
            setInputValue('');
            setQuestion(generateQuestion(nextLevel));
            setFeedback(null);
          }
        }, 1500);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4] text-[#161616] font-sans flex flex-col">
      {/* Header */}
      <header className="bg-[#161616] px-6 py-4 flex items-center gap-3">
        <Calculator className="w-6 h-6 text-white" />
        <h1 className="text-lg font-medium text-white tracking-wide">
          수학 사칙연산 진단평가
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {status === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl w-full space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-light text-[#161616] leading-tight">
                  나의 수학 실력은<br />어느 정도일까?
                </h2>
                <p className="text-lg text-[#525252]">
                  단순 수세기부터 혼합계산, 문장제 문제까지<br />
                  총 30단계의 문제를 풀며 진단해보세요.
                </p>
              </div>

              <div className="bg-white p-6 border border-[#e0e0e0] space-y-4">
                <h3 className="font-semibold text-[#161616] flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#0f62fe]" />
                  진단평가 규칙
                </h3>
                <ul className="space-y-2 text-[#525252] list-disc list-inside">
                  <li>총 30단계의 문제가 순서대로 출제됩니다.</li>
                  <li>정답을 맞히면 다음 단계로 넘어갑니다.</li>
                  <li>각 단계마다 한 번의 재도전 기회가 주어집니다.</li>
                  <li>두 번 연속 틀리면 오답으로 기록되고 다음 단계로 넘어갑니다.</li>
                </ul>
              </div>

              <button
                onClick={startGame}
                className="group flex items-center justify-between w-full max-w-xs px-6 py-4 bg-[#0f62fe] text-white font-medium hover:bg-[#0353e9] transition-colors"
              >
                진단 시작하기
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {status === 'testing' && question && (
            <motion.div
              key="testing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl w-full flex flex-col"
            >
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between text-sm font-medium text-[#525252] mb-2">
                  <span>진행도</span>
                  <span>{currentLevel} / 30 단계</span>
                </div>
                <div className="w-full bg-[#e0e0e0] h-1">
                  <div
                    className="bg-[#0f62fe] h-full transition-all duration-300 ease-out"
                    style={{ width: `${(currentLevel / 30) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Card */}
              <div className="relative bg-white p-8 md:p-12 border border-[#e0e0e0]">
                <AnimatePresence>
                  {feedback === 'correct' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm z-10 border-[4px] border-[#24a148]"
                    >
                      <CheckCircle2 className="w-16 h-16 text-[#24a148] mb-4" />
                      <h2 className="text-2xl font-medium text-[#24a148]">정답입니다!</h2>
                    </motion.div>
                  )}
                  {feedback === 'incorrect' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm z-10 border-[4px] border-[#da1e28]"
                    >
                      <AlertCircle className="w-16 h-16 text-[#da1e28] mb-4" />
                      <h2 className="text-2xl font-medium text-[#da1e28]">아쉽네요!</h2>
                      <p className="text-[#525252] mt-2">
                        {attempts === 0 ? '비슷한 문제로 다시 도전해보세요.' : '다음 단계로 넘어갑니다.'}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col items-start">
                  <span className="px-3 py-1 bg-[#e5f0ff] text-[#0f62fe] text-sm font-medium mb-8">
                    Level {currentLevel} : {question.description}
                  </span>
                  
                  <div className="text-3xl md:text-4xl font-light text-[#161616] whitespace-pre-wrap leading-tight mb-12 w-full">
                    {question.text}
                  </div>

                  <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
                    <input
                      ref={inputRef}
                      type="text"
                      inputMode="decimal"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      disabled={feedback !== null}
                      placeholder="정답 입력"
                      className="w-full text-2xl py-4 px-4 bg-[#f4f4f4] border-b-2 border-[#8d8d8d] focus:border-[#0f62fe] focus:outline-none transition-colors disabled:opacity-50"
                      autoComplete="off"
                    />
                    <button
                      type="submit"
                      disabled={!inputValue.trim() || feedback !== null}
                      className="flex items-center justify-between w-full px-6 py-4 bg-[#0f62fe] text-white font-medium hover:bg-[#0353e9] transition-colors disabled:bg-[#c6c6c6] disabled:text-[#8d8d8d] disabled:cursor-not-allowed"
                    >
                      확인 <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}

          {status === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl w-full space-y-8"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-light text-[#161616]">진단 완료</h2>
                <p className="text-xl text-[#525252]">
                  총 30단계 중 <span className="font-semibold text-[#0f62fe]">{30 - failedLevels.length}개</span>의 단계를 통과했습니다.
                </p>
              </div>

              {failedLevels.length > 0 && (
                <div className="bg-[#fff1f1] p-6 border-l-4 border-[#da1e28]">
                  <h3 className="font-semibold text-[#da1e28] mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    취약한 단계 (오답)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {failedLevels.map(lvl => (
                      <span key={lvl} className="px-3 py-1 bg-white text-[#da1e28] border border-[#da1e28] text-sm font-medium">
                        {lvl}단계
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-white p-6 border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#161616] mb-3">진단 결과 분석</h3>
                <p className="text-[#525252] leading-relaxed">
                  {getAnalysis(30 - failedLevels.length)}
                </p>
              </div>

              {failedLevels.length > 0 && (
                <div className="bg-[#e5f0ff] p-6 border-l-4 border-[#0f62fe]">
                  <h3 className="font-semibold text-[#0f62fe] mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    추천 학습 방향
                  </h3>
                  <ul className="space-y-2 text-[#161616] list-disc list-inside">
                    {getStudyFeedback(failedLevels).map((feedback, idx) => (
                      <li key={idx} className="leading-relaxed text-[#525252]">{feedback}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                onClick={startGame}
                className="group flex items-center justify-between w-full max-w-xs px-6 py-4 bg-[#161616] text-white font-medium hover:bg-[#4d4d4d] transition-colors"
              >
                다시 진단하기
                <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
