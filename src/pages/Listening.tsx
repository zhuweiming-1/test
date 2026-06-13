import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, Pause, SkipForward } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockListeningExercises } from '@/data/mockData';

export default function Listening() {
  const navigate = useNavigate();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const exercise = mockListeningExercises[currentExerciseIndex];
  const question = exercise?.questions[currentQuestionIndex];

  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying);
    setTimeout(() => setIsPlaying(false), 5000);
  };

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setShowResult(false);

    if (currentQuestionIndex < exercise.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else if (currentExerciseIndex < mockListeningExercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentQuestionIndex(0);
    }
  };

  if (!exercise || !question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-white/80 mb-4">练习完成！</p>
          <p className="text-xl text-white/60 mb-8">得分：{score}</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3 bg-accent text-primary font-semibold rounded-xl"
          >
            返回工作台
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* 返回按钮 */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </motion.button>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-display font-bold mb-4 gradient-text">
            听力训练
          </h1>
          <p className="text-xl text-white/70">
            {exercise.title}
          </p>
        </motion.div>

        {/* 音频播放器 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8 mb-8 border border-white/10"
        >
          <div className="flex items-center justify-center gap-6 mb-6">
            <button
              onClick={handlePlayAudio}
              className="w-20 h-20 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center glow-button"
            >
              {isPlaying ? (
                <Pause className="w-10 h-10 text-primary" />
              ) : (
                <Play className="w-10 h-10 text-primary ml-1" />
              )}
            </button>
          </div>

          {/* 波形图 */}
          <div className="flex items-center justify-center gap-1 h-16 mb-6">
            {Array.from({ length: 40 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isPlaying
                    ? [20, Math.random() * 60 + 20, 20]
                    : 20
                }}
                transition={{
                  duration: 0.3,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.02
                }}
                className="w-1.5 bg-gradient-to-t from-accent to-accent-light rounded-full"
                style={{ height: '20px' }}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setShowTranscript(!showTranscript)}
              className="px-6 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all"
            >
              {showTranscript ? '隐藏原文' : '显示原文'}
            </button>
          </div>

          {showTranscript && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 p-4 bg-white/5 rounded-xl"
            >
              <p className="text-white/80 leading-relaxed">{exercise.transcript}</p>
            </motion.div>
          )}
        </motion.div>

        {/* 问题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-8 border border-white/10 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">问题 {currentQuestionIndex + 1}</h3>
            <span className="text-white/60">
              {currentQuestionIndex + 1} / {exercise.questions.length}
            </span>
          </div>

          <p className="text-xl mb-8">{question.question}</p>

          <div className="space-y-4">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showCorrect = showResult && isCorrect;
              const showWrong = showResult && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => !showResult && handleAnswer(index)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-xl text-left transition-all ${
                    showCorrect
                      ? 'bg-green-500/20 border-2 border-green-500'
                      : showWrong
                      ? 'bg-red-500/20 border-2 border-red-500'
                      : isSelected
                      ? 'bg-accent/20 border-2 border-accent'
                      : 'bg-white/5 border-2 border-white/10 hover:border-white/30'
                  }`}
                >
                  <span className="text-lg">{option}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 下一题按钮 */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center"
          >
            <button
              onClick={handleNext}
              className="px-12 py-4 bg-gradient-to-r from-accent to-accent-light text-primary font-bold text-lg rounded-xl glow-button"
            >
              下一题
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
