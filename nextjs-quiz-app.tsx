import { useState, useEffect } from 'react';
import { Brain, Trophy, Clock, Star, Zap, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

export default function QuizChallengeApp() {
  const quizData = [
    {
      question: "What is the capital of Japan?",
      options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
      correct: 1,
      category: "Geography"
    },
    {
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
      correct: 2,
      category: "Art"
    },
    {
      question: "What is the largest planet in our solar system?",
      options: ["Mars", "Saturn", "Jupiter", "Neptune"],
      correct: 2,
      category: "Science"
    },
    {
      question: "In what year did World War II end?",
      options: ["1943", "1944", "1945", "1946"],
      correct: 2,
      category: "History"
    },
    {
      question: "What is the chemical symbol for gold?",
      options: ["Go", "Gd", "Au", "Ag"],
      correct: 2,
      category: "Science"
    },
    {
      question: "Which programming language is known as the 'language of the web'?",
      options: ["Python", "Java", "JavaScript", "C++"],
      correct: 2,
      category: "Technology"
    },
    {
      question: "What is the smallest country in the world?",
      options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
      correct: 1,
      category: "Geography"
    },
    {
      question: "Who wrote 'Romeo and Juliet'?",
      options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
      correct: 1,
      category: "Literature"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timer, setTimer] = useState(15);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (!isAnswered && !showResult && timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    } else if (timer === 0 && !isAnswered) {
      handleAnswer(null);
    }
  }, [timer, isAnswered, showResult]);

  const handleAnswer = (index) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    const isCorrect = index === quizData[currentQuestion].correct;
    
    if (isCorrect) {
      const timeBonus = Math.floor(timer / 3);
      setScore(score + 10 + timeBonus);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimer(15);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsAnswered(false);
    setTimer(15);
    setStreak(0);
  };

  const getScoreRating = () => {
    const percentage = (score / (quizData.length * 15)) * 100;
    if (percentage >= 90) return { text: "🌟 GENIUS!", color: "from-yellow-400 to-orange-500" };
    if (percentage >= 75) return { text: "🎉 EXCELLENT!", color: "from-green-400 to-emerald-500" };
    if (percentage >= 60) return { text: "👍 GOOD JOB!", color: "from-blue-400 to-cyan-500" };
    if (percentage >= 40) return { text: "📚 KEEP LEARNING!", color: "from-purple-400 to-pink-500" };
    return { text: "💪 TRY AGAIN!", color: "from-red-400 to-orange-500" };
  };

  if (showResult) {
    const rating = getScoreRating();
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzAtMS4xLS45LTItMi0yaC04Yy0xLjEgMC0yIC45LTIgMnY4YzAgMS4xLjkgMiAyIDJoOGMxLjEgMCAyLS45IDItMnYtOHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="max-w-2xl w-full relative z-10">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/20">
            <div className="text-center mb-8">
              <Trophy className="w-24 h-24 mx-auto mb-6 text-yellow-400 animate-bounce" />
              <h1 className="text-6xl font-black text-white mb-4 drop-shadow-lg">
                Quiz Complete!
              </h1>
              <div className={`text-4xl font-bold bg-gradient-to-r ${rating.color} bg-clip-text text-transparent mb-6`}>
                {rating.text}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-400/30">
                <Star className="w-8 h-8 mb-3 text-yellow-400" />
                <div className="text-white/70 text-sm mb-1">Your Score</div>
                <div className="text-4xl font-bold text-white">{score}</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-400/30">
                <Zap className="w-8 h-8 mb-3 text-orange-400" />
                <div className="text-white/70 text-sm mb-1">Best Streak</div>
                <div className="text-4xl font-bold text-white">{Math.max(streak, 0)}</div>
              </div>
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-6 border border-green-400/30">
                <Trophy className="w-8 h-8 mb-3 text-green-400" />
                <div className="text-white/70 text-sm mb-1">Correct</div>
                <div className="text-4xl font-bold text-white">{Math.floor(score / 10)}/{quizData.length}</div>
              </div>
              <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl p-6 border border-orange-400/30">
                <Brain className="w-8 h-8 mb-3 text-pink-400" />
                <div className="text-white/70 text-sm mb-1">Accuracy</div>
                <div className="text-4xl font-bold text-white">{Math.round((score / (quizData.length * 15)) * 100)}%</div>
              </div>
            </div>

            <button
              onClick={restartQuiz}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-2xl font-bold text-xl transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-3"
            >
              <RotateCcw size={24} />
              Play Again
            </button>

            <div className="text-center text-white/60 text-sm mt-6">
              Powered by Ameer Qureshi + Next.js
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = quizData[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzAtMS4xLS45LTItMi0yaC04Yy0xLjEgMC0yIC45LTIgMnY4YzAgMS4xLjkgMiAyIDJoOGMxLjEgMCAyLS45IDItMnYtOHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black text-white mb-3 drop-shadow-lg flex items-center justify-center gap-3">
            <Brain className="animate-pulse" size={48} />
            Quiz Challenge
          </h1>
          <p className="text-xl text-purple-200">
            Powered by <strong>Next.js & React</strong>. Isn't Ameer's quiz app awesome?
          </p>
        </div>

        <div className="flex justify-between items-center mb-6 gap-4">
          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-2xl px-6 py-3 border border-blue-400/30">
            <div className="flex items-center gap-2 text-white">
              <Star className="text-yellow-400" size={20} />
              <span className="font-bold text-2xl">{score}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl px-6 py-3 border border-purple-400/30">
            <div className="text-white font-bold">
              Question {currentQuestion + 1}/{quizData.length}
            </div>
          </div>

          <div className={`bg-gradient-to-r ${timer <= 5 ? 'from-red-500/30 to-orange-500/30 animate-pulse' : 'from-green-500/20 to-emerald-500/20'} backdrop-blur-lg rounded-2xl px-6 py-3 border ${timer <= 5 ? 'border-red-400/50' : 'border-green-400/30'}`}>
            <div className="flex items-center gap-2 text-white">
              <Clock size={20} />
              <span className="font-bold text-2xl">{timer}s</span>
            </div>
          </div>
        </div>

        {streak > 1 && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-bold animate-bounce">
              <Zap size={20} />
              {streak} Streak! 🔥
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20 mb-6">
          <div className="mb-6">
            <span className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold mb-4">
              {question.category}
            </span>
            <h2 className="text-3xl font-bold text-white leading-relaxed">
              {question.question}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {question.options.map((option, index) => {
              let buttonClass = "bg-white/10 hover:bg-white/20 border-white/30 text-white";
              
              if (isAnswered) {
                if (index === question.correct) {
                  buttonClass = "bg-gradient-to-r from-green-500 to-emerald-600 border-green-400 text-white scale-105";
                } else if (index === selectedAnswer) {
                  buttonClass = "bg-gradient-to-r from-red-500 to-pink-600 border-red-400 text-white";
                } else {
                  buttonClass = "bg-white/5 border-white/20 text-white/50";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={isAnswered}
                  className={`p-5 rounded-2xl border-2 font-semibold text-lg text-left transition-all duration-300 ${buttonClass} ${!isAnswered && 'hover:scale-102'}`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {isAnswered && index === question.correct && (
                      <Sparkles className="text-yellow-300" size={24} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {isAnswered && (
          <div className="text-center">
            <div className={`mb-4 text-2xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
              {isCorrect ? '✅ Correct! +' + (10 + Math.floor(timer / 3)) + ' points' : '❌ Wrong! The correct answer was: ' + question.options[question.correct]}
            </div>
            <button
              onClick={nextQuestion}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-xl transition-all shadow-lg hover:scale-105 inline-flex items-center gap-3"
            >
              {currentQuestion < quizData.length - 1 ? 'Next Question' : 'View Results'}
              <ArrowRight size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}