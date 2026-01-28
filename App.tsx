
import React, { useState, useMemo } from 'react';
import { 
  Terminal, 
  ChevronRight, 
  Sparkles, 
  RefreshCcw, 
  BrainCircuit, 
  Layout, 
  Zap, 
  ArrowRight,
  TrendingUp,
  User,
  Activity,
  ArrowLeft
} from 'lucide-react';
import { QUESTIONS, RESULTS } from './constants.ts';
import { TrendType } from './types.ts';
import { getFutureForecast } from './geminiService.ts';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentRound, setCurrentRound] = useState(0);
  const [selections, setSelections] = useState<{ round: number; choice: 'A' | 'B' | 'C'; text: string }[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiForecast, setAiForecast] = useState<string | null>(null);

  const handleStart = () => {
    setGameState('quiz');
    setCurrentRound(0);
    setSelections([]);
    setAiForecast(null);
  };

  const handleSelect = (choice: 'A' | 'B' | 'C', text: string) => {
    const newSelections = [...selections, { round: currentRound + 1, choice, text }];
    setSelections(newSelections);

    if (currentRound < QUESTIONS.length - 1) {
      setCurrentRound(prev => prev + 1);
    } else {
      finalizeResult(newSelections);
    }
  };

  const finalizeResult = async (finalSelections: typeof selections) => {
    setIsAnalyzing(true);
    setGameState('result');

    const counts = finalSelections.reduce((acc, curr) => {
      acc[curr.choice] = (acc[curr.choice] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    let winningChoice: 'A' | 'B' | 'C' = 'A';
    if ((counts['B'] || 0) >= (counts['A'] || 0) && (counts['B'] || 0) >= (counts['C'] || 0)) {
      winningChoice = 'B';
    } else if ((counts['C'] || 0) >= (counts['A'] || 0) && (counts['C'] || 0) >= (counts['B'] || 0)) {
      winningChoice = 'C';
    } else {
      winningChoice = 'A';
    }

    const typeMap = {
      'A': TrendType.STABILITY,
      'B': TrendType.AI_FUTURE,
      'C': TrendType.EXPERIENCE_CREATOR
    };

    const finalType = typeMap[winningChoice];
    
    try {
      const forecast = await getFutureForecast(RESULTS[finalType].title, finalSelections);
      setAiForecast(forecast || "미래 예측 데이터를 생성할 수 없습니다.");
    } catch (err) {
      console.error("Forecast Error:", err);
      setAiForecast("예측 데이터를 생성하는 중 오류가 발생했습니다.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resultType = useMemo(() => {
    if (gameState !== 'result' || selections.length === 0) return null;
    const counts = selections.reduce((acc, curr) => {
      acc[curr.choice] = (acc[curr.choice] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    if ((counts['B'] || 0) >= (counts['A'] || 0) && (counts['B'] || 0) >= (counts['C'] || 0)) return TrendType.AI_FUTURE;
    if ((counts['C'] || 0) >= (counts['A'] || 0) && (counts['C'] || 0) >= (counts['B'] || 0)) return TrendType.EXPERIENCE_CREATOR;
    return TrendType.STABILITY;
  }, [gameState, selections]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#020617] text-slate-100 relative overflow-x-hidden">
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px]"></div>
      </div>

      <main className="w-full max-w-2xl relative z-10 py-8">
        {gameState === 'intro' && (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="inline-block p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 mb-4 animate-float">
              <Sparkles className="w-12 h-12 text-sky-400" />
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400">
              2026 TREND<br/>QUEST
            </h1>
            <div className="glass-panel p-8 rounded-3xl space-y-6">
              <p className="text-xl text-slate-300 font-medium leading-relaxed">
                당신은 2026년을 살아가는 트렌드 기획자입니다.<br/>
                8가지의 미래 시나리오 속에서 당신의 선택을 통해<br/>
                당신만의 트렌드 성향을 분석합니다.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <Terminal className="w-5 h-5 mb-2 text-sky-400" />
                  <span>8개 라운드</span>
                </div>
                <div className="flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <BrainCircuit className="w-5 h-5 mb-2 text-indigo-400" />
                  <span>AI 분석</span>
                </div>
                <div className="flex flex-col items-center p-4 rounded-xl bg-white/5 border border-white/10">
                  <TrendingUp className="w-5 h-5 mb-2 text-purple-400" />
                  <span>미래 리포트</span>
                </div>
              </div>

              <button 
                onClick={handleStart}
                className="group relative w-full py-5 rounded-2xl bg-sky-500 text-white font-bold text-xl transition-all hover:bg-sky-400 active:scale-[0.98] overflow-hidden shadow-lg shadow-sky-500/20"
              >
                <div className="relative z-10 flex items-center justify-center gap-2">
                  퀘스트 시작하기 <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </div>
        )}

        {gameState === 'quiz' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-4 mb-2">
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${((currentRound + 1) / QUESTIONS.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold text-sky-400 whitespace-nowrap">
                ROUND {currentRound + 1} / {QUESTIONS.length}
              </span>
            </div>

            <div className="glass-panel p-8 rounded-3xl space-y-8 min-h-[400px] flex flex-col justify-center border-t-4 border-t-sky-500">
              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold tracking-tight">
                  {QUESTIONS[currentRound].title}
                </h2>
                <p className="text-slate-400 text-lg">
                  {QUESTIONS[currentRound].description}
                </p>
              </div>

              <div className="space-y-4">
                {QUESTIONS[currentRound].options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleSelect(option.id, option.text)}
                    className="group w-full p-6 text-left rounded-2xl border border-white/10 bg-white/5 hover:bg-sky-500/10 hover:border-sky-500/50 transition-all duration-300 flex items-center gap-4"
                  >
                    <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800 group-hover:bg-sky-500 group-hover:text-white transition-colors font-bold text-lg">
                      {option.id}
                    </span>
                    <span className="text-lg font-medium group-hover:text-sky-100">{option.text}</span>
                    <ChevronRight className="ml-auto w-5 h-5 text-slate-600 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
            
            <button 
              onClick={() => {
                if(currentRound > 0) {
                  setCurrentRound(currentRound - 1);
                  setSelections(selections.slice(0, -1));
                } else {
                  setGameState('intro');
                }
              }}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> 이전으로 돌아가기
            </button>
          </div>
        )}

        {gameState === 'result' && resultType && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-panel p-8 rounded-3xl border-t-8 border-t-indigo-500">
              <div className="text-center space-y-4 mb-8">
                <span className="text-6xl block mb-2">{RESULTS[resultType].icon}</span>
                <h3 className="text-sm font-bold tracking-widest text-indigo-400 uppercase">Your Result</h3>
                <h2 className="text-4xl font-black tracking-tighter text-white">
                  {RESULTS[resultType].title}
                </h2>
                <p className="text-slate-300 leading-relaxed max-w-md mx-auto">
                  {RESULTS[resultType].description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="flex items-center gap-2 font-bold mb-4 text-sky-400">
                    <Activity className="w-4 h-4" /> 주요 성향
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-400">
                    {RESULTS[resultType].traits.map((trait, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                        {trait}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="flex items-center gap-2 font-bold mb-4 text-purple-400">
                    <User className="w-4 h-4" /> 추천 역할
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {RESULTS[resultType].roles}
                  </p>
                </div>
              </div>

              <div className="relative p-6 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 overflow-hidden min-h-[120px]">
                <div className="absolute top-0 right-0 p-3">
                  <Zap className="w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
                <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-indigo-400" />
                  AI 2026 미래 포캐스트
                </h4>
                
                {isAnalyzing ? (
                  <div className="py-8 flex flex-col items-center justify-center space-y-4">
                    <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                    <p className="text-indigo-300 font-medium animate-pulse">데이터 분석 중...</p>
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                    {aiForecast}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleStart}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-white/10 hover:bg-white/20 transition-all font-bold"
                >
                  <RefreshCcw className="w-5 h-5" /> 다시 테스트
                </button>
                <button 
                  onClick={() => window.print()}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all font-bold"
                >
                  <Layout className="w-5 h-5" /> 리포트 저장
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-12 text-slate-600 text-[10px] tracking-widest uppercase pb-12">
        Designed for the Future Planner · 2026 Trend Quest v1.0
      </footer>
    </div>
  );
};

export default App;
