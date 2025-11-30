import React, { useState, useEffect, useCallback } from 'react';
import { GameMode, GameState, MathProblem } from './types';
import { generateProblem } from './services/mathService';
import { getMascotPraise } from './services/geminiService';
import { Mascot } from './components/Mascot';
import { Keypad } from './components/Keypad';
import { Trophy, Star, ArrowLeft, RefreshCcw } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<GameMode | null>(null);
  const [gameState, setGameState] = useState<GameState>({
    currentProblem: null,
    score: 0,
    streak: 0,
    isCorrect: null,
    mascotMessage: "Hi there! I'm Robo-Math! Ready to play?",
    isLoadingMessage: false,
  });
  const [inputValue, setInputValue] = useState("");

  const startGame = (selectedMode: GameMode) => {
    setMode(selectedMode);
    const firstProblem = generateProblem(selectedMode);
    setGameState({
      currentProblem: firstProblem,
      score: 0,
      streak: 0,
      isCorrect: null,
      mascotMessage: "Let's do this! Good luck!",
      isLoadingMessage: false,
    });
    setInputValue("");
  };

  const returnToMenu = () => {
    setMode(null);
    setGameState(prev => ({ ...prev, mascotMessage: "See you next time!" }));
  };

  const handleInput = (val: string) => {
    if (inputValue.length < 3) {
      setInputValue(prev => prev + val);
    }
  };

  const handleDelete = () => {
    setInputValue(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setInputValue("");
  };

  const submitAnswer = async () => {
    if (!gameState.currentProblem || inputValue === "") return;

    const userAnswer = parseInt(inputValue, 10);
    const correctAnswer = gameState.currentProblem.answer;

    if (userAnswer === correctAnswer) {
      // Correct Answer
      const newStreak = gameState.streak + 1;
      setGameState(prev => ({
        ...prev,
        score: prev.score + 10 + (newStreak * 2),
        streak: newStreak,
        isCorrect: true,
        mascotMessage: "Thinking of a praise...", // Temporary
        isLoadingMessage: true,
      }));

      // Fetch dynamic praise
      const praise = await getMascotPraise(newStreak);
      
      setGameState(prev => ({
        ...prev,
        isCorrect: true,
        mascotMessage: praise,
        isLoadingMessage: false,
      }));

      // Wait a bit before next problem
      setTimeout(() => {
        if (!mode) return;
        const nextProblem = generateProblem(mode);
        setGameState(prev => ({
          ...prev,
          currentProblem: nextProblem,
          isCorrect: null,
          // Keep the praise visible until they start typing or just leave it
        }));
        setInputValue("");
      }, 2500);

    } else {
      // Wrong Answer
      setGameState(prev => ({
        ...prev,
        streak: 0,
        isCorrect: false,
        mascotMessage: "Oops! Try again. You can do it!",
        isLoadingMessage: false,
      }));
      setInputValue("");
    }
  };

  // Menu Screen
  if (!mode) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-blue-100 to-purple-100">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-600 drop-shadow-sm mb-2">Math Whiz</h1>
          <p className="text-slate-500 text-lg">Fun Math Practice for Kids</p>
        </header>

        <Mascot message={gameState.mascotMessage} emotion="happy" />

        <div className="grid gap-6 mt-8 w-full max-w-md">
          <button
            onClick={() => startGame(GameMode.TwoNumbers)}
            className="group relative flex flex-col items-center p-6 bg-white rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all border-b-8 border-blue-200 active:border-b-0 active:translate-y-1"
          >
            <span className="text-3xl font-bold text-blue-500 mb-2">Level 1</span>
            <span className="text-slate-600">20以内的两个数 (5 + 12)</span>
            <Star className="absolute top-4 right-4 text-yellow-400" fill="currentColor" />
          </button>

          <button
            onClick={() => startGame(GameMode.ThreeNumbers)}
            className="group relative flex flex-col items-center p-6 bg-white rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all border-b-8 border-purple-200 active:border-b-0 active:translate-y-1"
          >
            <span className="text-3xl font-bold text-purple-500 mb-2">Level 2</span>
            <span className="text-slate-600">10以内的三个数 (3 + 5 - 2)</span>
            <div className="absolute top-4 right-4 flex gap-1">
              <Star className="text-yellow-400" fill="currentColor" size={20} />
              <Star className="text-yellow-400" fill="currentColor" size={20} />
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Game Screen
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-200 rounded-full opacity-50 blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-200 rounded-full opacity-50 blur-xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4 bg-white shadow-sm">
        <button onClick={returnToMenu} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
          <ArrowLeft className="text-slate-600" size={28} />
        </button>
        <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full">
          <Trophy className="text-yellow-600" size={20} fill="currentColor" />
          <span className="font-bold text-yellow-700 text-lg">{gameState.score}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-6 pb-4 px-4 gap-4">
        
        {/* Mascot Area */}
        <Mascot 
          message={gameState.mascotMessage} 
          emotion={gameState.isCorrect === true ? 'excited' : gameState.isCorrect === false ? 'sad' : 'neutral'} 
        />

        {/* Problem Display */}
        <div className="w-full max-w-sm mt-2 mb-6">
          <div className={`
            relative p-8 rounded-3xl bg-white shadow-lg text-center border-4 transition-all duration-300
            ${gameState.isCorrect === true ? 'border-green-400 bg-green-50 scale-105' : ''}
            ${gameState.isCorrect === false ? 'border-red-400 bg-red-50 animate-shake' : 'border-blue-100'}
          `}>
             <style>{`
                @keyframes shake {
                  0%, 100% { transform: translateX(0); }
                  25% { transform: translateX(-8px); }
                  75% { transform: translateX(8px); }
                }
                .animate-shake {
                  animation: shake 0.4s ease-in-out;
                }
             `}</style>
            
            {gameState.currentProblem && (
              <h2 className="text-5xl font-black text-slate-700 tracking-wider">
                {gameState.currentProblem.text.replace('=', '').replace('?', '')}
              </h2>
            )}
            
            <div className="mt-6 flex items-center justify-center gap-4">
              <span className="text-4xl text-slate-400 font-bold">=</span>
              <div className={`
                min-w-[80px] h-20 rounded-xl border-b-4 flex items-center justify-center text-4xl font-bold px-4
                ${gameState.isCorrect === true ? 'bg-green-200 border-green-400 text-green-800' : 'bg-slate-100 border-slate-300 text-slate-800'}
              `}>
                {inputValue || "?"}
              </div>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="mt-auto mb-4 w-full flex justify-center">
          <Keypad 
            onPress={handleInput} 
            onDelete={handleDelete} 
            onClear={handleClear} 
            onSubmit={submitAnswer}
            disabled={gameState.isCorrect === true}
          />
        </div>
      </div>
    </div>
  );
};

export default App;