import React, { useState, useEffect } from 'react';
import { WordItem, GameMode, AppState, QuizQuestion } from './types';
import { VOCABULARY } from './constants';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { UnitSelect } from './components/UnitSelect';
import { Rabbit } from './components/Rabbit';
import { playWordPronunciation, generateEncouragement } from './services/gemini';
import { playCorrectSound, playWrongSound, playClickSound } from './services/sound';
import { Volume2, Star, Trophy, ArrowRight, Home, RefreshCw, Download } from 'lucide-react';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.MENU);
  const [gameMode, setGameMode] = useState<GameMode>(GameMode.ENG_TO_CN);
  const [selectedUnits, setSelectedUnits] = useState<number[]>([1]);
  
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [isAnswering, setIsAnswering] = useState(false); // Processing an answer
  const [showingResult, setShowingResult] = useState(false); // Show result of current question

  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = () => {
    playClickSound();
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        setDeferredPrompt(null);
      });
    }
  };

  const handleToggleUnit = (unit: number) => {
    playClickSound();
    if (selectedUnits.includes(unit)) {
      if (selectedUnits.length > 1) {
        setSelectedUnits(selectedUnits.filter(u => u !== unit));
      }
    } else {
      setSelectedUnits([...selectedUnits, unit]);
    }
  };

  const startGame = (mode: GameMode) => {
    playClickSound();
    setGameMode(mode);
    const filteredWords = VOCABULARY.filter(w => selectedUnits.includes(w.unit));
    
    // Create Questions
    const newQuestions: QuizQuestion[] = filteredWords.map(target => {
      // Pick 3 distractors
      const otherWords = VOCABULARY.filter(w => w.id !== target.id);
      const shuffledOthers = [...otherWords].sort(() => 0.5 - Math.random());
      const distractors = shuffledOthers.slice(0, 3);
      
      const options = [...distractors, target].sort(() => 0.5 - Math.random());
      
      return {
        targetWord: target,
        options,
      };
    }).sort(() => 0.5 - Math.random()); // Shuffle question order

    if (newQuestions.length === 0) {
      alert("所选单元没有找到单词！");
      return;
    }

    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAppState(AppState.PLAYING);
    setShowingResult(false);
    setFeedbackMessage("");
  };

  const handleAnswer = async (selectedOption: WordItem) => {
    if (showingResult) return;
    
    setIsAnswering(true);
    setShowingResult(true);
    
    const currentQ = questions[currentQuestionIndex];
    const isCorrect = selectedOption.id === currentQ.targetWord.id;
    
    // Update question state
    const updatedQuestions = [...questions];
    updatedQuestions[currentQuestionIndex].userAnswer = selectedOption;
    updatedQuestions[currentQuestionIndex].isCorrect = isCorrect;
    setQuestions(updatedQuestions);

    if (isCorrect) {
      setScore(s => s + 1);
      playCorrectSound();
    } else {
      playWrongSound();
    }

    // AI Feedback
    const msg = await generateEncouragement(isCorrect, currentQ.targetWord.english);
    setFeedbackMessage(msg);
    setIsAnswering(false);
  };

  const nextQuestion = () => {
    playClickSound();
    setFeedbackMessage("");
    setShowingResult(false);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setAppState(AppState.SUMMARY);
    }
  };

  const handleSpeak = (e: React.MouseEvent, word: string) => {
    e.stopPropagation();
    playClickSound();
    playWordPronunciation(word);
  };

  const goHome = () => {
    playClickSound();
    setAppState(AppState.MENU);
  };

  // Render Functions
  
  const renderMenu = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-md mx-auto w-full">
      <div className="mb-2 text-center animate-bounce">
        <h1 className="text-5xl font-black text-pink-500 drop-shadow-md tracking-wider">单词</h1>
        <h1 className="text-5xl font-black text-sky-400 drop-shadow-md tracking-wider">乐园</h1>
      </div>

      <div className="relative w-full flex justify-center -mb-8 z-10">
        <Rabbit emotion="neutral" className="w-32 h-32 drop-shadow-lg" />
      </div>

      <Card className="w-full mb-8 pt-10" color="white">
        <h3 className="text-center text-gray-500 font-bold mb-4 uppercase tracking-widest text-sm">选择单元</h3>
        <UnitSelect selectedUnits={selectedUnits} onToggleUnit={handleToggleUnit} />
      </Card>

      <div className="flex flex-col gap-4 w-full">
        <Button 
          variant="primary" 
          size="lg" 
          onClick={() => startGame(GameMode.ENG_TO_CN)}
          className="w-full flex items-center justify-between shadow-lg shadow-sky-200"
        >
          <span>🇬🇧 英语 ➜ 🇨🇳 中文</span>
          <ArrowRight className="w-6 h-6" />
        </Button>
        <Button 
          variant="secondary" 
          size="lg" 
          onClick={() => startGame(GameMode.CN_TO_ENG)}
          className="w-full flex items-center justify-between shadow-lg shadow-pink-200"
        >
           <span>🇨🇳 中文 ➜ 🇬🇧 英语</span>
           <ArrowRight className="w-6 h-6" />
        </Button>
        
        {deferredPrompt && (
          <Button 
            variant="success" 
            size="md" 
            onClick={handleInstallClick}
            className="w-full flex items-center justify-center gap-2 mt-4 opacity-90 hover:opacity-100"
          >
             <Download className="w-5 h-5" />
             <span>安装到电脑/手机</span>
          </Button>
        )}
      </div>
    </div>
  );

  const renderGame = () => {
    if (questions.length === 0) return <div>加载中...</div>;
    const currentQ = questions[currentQuestionIndex];
    const targetWord = currentQ.targetWord;
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    
    // Determine rabbit emotion
    let rabbitEmotion: 'neutral' | 'happy' | 'sad' | 'thinking' = 'thinking';
    if (showingResult) {
      rabbitEmotion = currentQ.isCorrect ? 'happy' : 'sad';
    }

    return (
      <div className="min-h-screen flex flex-col p-4 max-w-lg mx-auto w-full relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 mt-4">
          <button onClick={goHome} className="p-2 rounded-full hover:bg-black/5 text-gray-500">
            <Home className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="font-bold text-gray-700">{score}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-gray-200 rounded-full mb-4 overflow-hidden">
          <div 
            className="h-full bg-green-400 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Area with Rabbit */}
        <div className="flex-1 flex flex-col items-center">
          
          <div className="relative w-full flex justify-center -mb-6 z-10 pointer-events-none">
             <Rabbit emotion={rabbitEmotion} className="w-24 h-24 drop-shadow-sm transition-all duration-300" />
          </div>

          <Card className="w-full mb-6 flex flex-col items-center justify-center min-h-[180px] relative pt-8" color="blue">
            <span className="absolute top-4 left-4 text-xs font-bold text-blue-300 uppercase">
              问题 {currentQuestionIndex + 1}/{questions.length}
            </span>
            
            <h2 className="text-4xl font-black text-gray-800 text-center mb-4 leading-tight">
              {gameMode === GameMode.ENG_TO_CN ? targetWord.english : targetWord.chinese}
            </h2>
            
            {(gameMode === GameMode.ENG_TO_CN || showingResult) && (
              <button 
                onClick={(e) => handleSpeak(e, targetWord.english)}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm text-sky-500 font-bold hover:bg-sky-50 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
                听发音
              </button>
            )}
          </Card>

          {/* Feedback Overlay Area */}
          <div className={`w-full mb-4 transition-all duration-300 ${showingResult ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none h-0 overflow-hidden'}`}>
             {showingResult && (
               <div className={`p-4 rounded-xl text-center border-2 ${currentQ.isCorrect ? 'bg-green-100 border-green-200 text-green-700' : 'bg-red-100 border-red-200 text-red-700'}`}>
                  <p className="font-bold text-lg mb-1">{currentQ.isCorrect ? '太棒了！答对了！🎉' : '哎呀！答错了。'}</p>
                  {feedbackMessage && <p className="text-sm italic opacity-80">{feedbackMessage}</p>}
                  {!currentQ.isCorrect && (
                     <p className="mt-2 text-sm bg-white/50 inline-block px-3 py-1 rounded-lg">
                       正确答案： <span className="font-bold">{gameMode === GameMode.ENG_TO_CN ? targetWord.chinese : targetWord.english}</span>
                     </p>
                  )}
               </div>
             )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-4 w-full">
            {currentQ.options.map((opt) => {
              // Explicitly typed variant
              let btnVariant: 'primary' | 'secondary' | 'success' | 'danger' | 'white' = 'white';
              let extraClass = "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 shadow-sm"; 

              if (showingResult) {
                if (opt.id === targetWord.id) {
                  btnVariant = 'success';
                  extraClass = "shadow-green-200 transform scale-105";
                } else if (opt.id === currentQ.userAnswer?.id) {
                   btnVariant = 'danger';
                   extraClass = "opacity-80";
                } else {
                  extraClass = "opacity-40 bg-gray-100 border-transparent cursor-not-allowed grayscale";
                }
              }

              return (
                <Button
                  key={opt.id}
                  disabled={showingResult}
                  variant={btnVariant}
                  className={`w-full min-h-[80px] text-lg leading-tight transition-all duration-300 ${extraClass}`}
                  onClick={() => handleAnswer(opt)}
                >
                  {gameMode === GameMode.ENG_TO_CN ? opt.chinese : opt.english}
                </Button>
              );
            })}
          </div>

          {/* Next Button */}
          {showingResult && !isAnswering && (
             <div className="mt-6 w-full animate-bounce">
                <Button variant="primary" className="w-full shadow-lg shadow-sky-200" onClick={nextQuestion}>
                   下一题 <ArrowRight className="inline ml-2" />
                </Button>
             </div>
          )}
        </div>
      </div>
    );
  };

  const renderSummary = () => {
    const percentage = Math.round((score / questions.length) * 100);
    let message = "继续加油！";
    if (percentage > 80) message = "超级明星！🌟";
    else if (percentage > 50) message = "做得很好！👍";

    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 max-w-md mx-auto w-full text-center">
        
        <Rabbit emotion="happy" className="w-40 h-40 mb-4 animate-[bounce_1s_infinite]" />

        <div className="bg-yellow-100 p-8 rounded-[3rem] w-full border-4 border-yellow-200 mb-8 shadow-xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle,_#ffffff_0%,_transparent_60%)] opacity-50" />
           <div className="relative z-10">
            <Trophy className="w-20 h-20 mx-auto text-yellow-500 drop-shadow-sm mb-4" />
            <h2 className="text-3xl font-black text-gray-800 mb-2">挑战完成！</h2>
            <p className="text-gray-500 font-bold uppercase tracking-wider mb-6">你的得分</p>
            <div className="text-6xl font-black text-sky-500 mb-2">{score} / {questions.length}</div>
            <p className="text-xl font-bold text-pink-500">{message}</p>
           </div>
        </div>

        <div className="grid gap-4 w-full">
           <Button variant="primary" onClick={() => startGame(gameMode)} className="flex items-center justify-center gap-2 shadow-md">
             <RefreshCw className="w-5 h-5" /> 再玩一次
           </Button>
           <Button variant="secondary" onClick={goHome} className="flex items-center justify-center gap-2 shadow-md">
             <Home className="w-5 h-5" /> 返回主菜单
           </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]">
      {appState === AppState.MENU && renderMenu()}
      {appState === AppState.PLAYING && renderGame()}
      {appState === AppState.SUMMARY && renderSummary()}
    </div>
  );
}