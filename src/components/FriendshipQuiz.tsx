import React, { useState } from 'react';
import { HelpCircle, Sparkles, CheckCircle2, RefreshCw, Trophy, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FriendshipQuizProps {
  yourName: string;
  friendName: string;
}

export const FriendshipQuiz: React.FC<FriendshipQuizProps> = ({ yourName, friendName }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: `Who remembers the embarrassing childhood stories better?`,
      options: [yourName, friendName, 'Both of us equally!']
    },
    {
      question: `When rain starts falling, what do ${yourName} & ${friendName} do first?`,
      options: ['Make paper boats', 'Order hot chai/coffee', 'Dance in the rain']
    },
    {
      question: `What is the secret strength of ${yourName} & ${friendName}'s bond?`,
      options: ['Unconditional trust', 'Endless laughter & memes', 'Always having each other\'s back']
    },
    {
      question: `If ${yourName} calls ${friendName} at 2 AM, what happens?`,
      options: ['Answers on the first ring', 'Talks for 2 hours straight', 'Starts laughing immediately']
    },
    {
      question: `Will ${yourName} & ${friendName} stay best friends forever?`,
      options: ['YES! 100% Guaranteed ❤️', 'Without a single doubt!', 'Till the end of time!']
    }
  ];

  const handleAnswer = () => {
    setScore((prev) => prev + 20);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setShowResult(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 text-white relative overflow-hidden select-none border-t border-b border-white/10">
      
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl mx-auto flex flex-col items-center relative z-10 text-center">
        
        <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md shadow-lg">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          FRIENDSHIP QUIZ
        </div>

        <h2 className="text-4xl sm:text-6xl font-bold font-cartoon text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-purple-200 mb-3">
          How Well Do You Know Each Other?
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-lg mb-12">
          Take this quick fun quiz to unlock your official Friendship Score Card!
        </p>

        {!showResult ? (
          <div className="w-full bg-slate-900/90 border-2 border-white/20 p-8 sm:p-12 rounded-3xl shadow-2xl backdrop-blur-2xl text-left relative overflow-hidden">
            
            {/* Question Progress */}
            <div className="flex items-center justify-between text-xs font-bold font-cartoon text-amber-300 mb-6">
              <span>QUESTION {currentQuestion + 1} OF {questions.length}</span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-rose-400" /> Quiz Mode
              </span>
            </div>

            {/* Question Title */}
            <h3 className="text-xl sm:text-2xl font-bold font-cartoon text-white mb-8 leading-snug">
              {questions[currentQuestion].question}
            </h3>

            {/* Options */}
            <div className="flex flex-col gap-4">
              {questions[currentQuestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={handleAnswer}
                  className="w-full text-left px-6 py-4 rounded-2xl bg-white/10 hover:bg-gradient-to-r hover:from-amber-400/20 hover:to-rose-500/20 border border-white/15 hover:border-amber-400/50 text-sm sm:text-base font-semibold text-slate-100 hover:text-white transition-all cursor-pointer flex items-center justify-between group shadow-md"
                >
                  <span>{opt}</span>
                  <CheckCircle2 className="w-5 h-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

          </div>
        ) : (
          /* Quiz Score Result Badge */
          <div className="w-full bg-slate-900/95 border-4 border-amber-400 p-8 sm:p-12 rounded-3xl shadow-2xl backdrop-blur-2xl flex flex-col items-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 to-rose-500 flex items-center justify-center text-white mb-4 shadow-xl animate-bounce">
              <Trophy className="w-10 h-10" />
            </div>

            <h3 className="text-3xl sm:text-4xl font-bold font-cartoon text-amber-300 mb-2">
              100% PERFECT BOND!
            </h3>

            <p className="text-base sm:text-lg text-slate-200 max-w-md mb-6 leading-relaxed font-sans">
              Congratulations <strong className="text-amber-300">{yourName} & {friendName}</strong>! Your friendship score is off the charts. Yours is an unshakeable bond for a lifetime!
            </p>

            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-cartoon font-bold text-sm shadow-xl hover:scale-105 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
