import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mic, Play, Pause } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockSpeakingExercises } from '@/data/mockData';

export default function Speaking() {
  const navigate = useNavigate();
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const exercise = mockSpeakingExercises[0];
  const currentSentence = exercise?.sentences[currentSentenceIndex];

  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying);
    // 模拟播放音频
    setTimeout(() => setIsPlaying(false), 2000);
  };

  const handleRecord = () => {
    setIsRecording(!isRecording);
    
    if (!isRecording) {
      // 模拟录音并评分
      setTimeout(() => {
        setIsRecording(false);
        const randomScore = Math.floor(Math.random() * 30) + 70; // 70-100
        setScore(randomScore);
      }, 3000);
    }
  };

  const handleNext = () => {
    setScore(null);
    if (currentSentenceIndex < exercise.sentences.length - 1) {
      setCurrentSentenceIndex(currentSentenceIndex + 1);
    }
  };

  if (!currentSentence) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-white/80 mb-8">练习完成！</p>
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
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-display font-bold mb-4 gradient-text">
            口语跟读
          </h1>
          <p className="text-xl text-white/70">
            {currentSentenceIndex + 1} / {exercise.sentences.length}
          </p>
        </motion.div>

        {/* 句子展示 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-3xl p-12 mb-8 border border-white/10"
        >
          <div className="text-center mb-8">
            <p className="text-4xl font-bold mb-6">{currentSentence.text}</p>
            <p className="text-xl text-white/70">{currentSentence.translation}</p>
          </div>

          {/* 波形图模拟 */}
          <div className="flex items-center justify-center gap-1 h-24 mb-8">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isRecording || isPlaying
                    ? [20, Math.random() * 80 + 20, 20]
                    : 20
                }}
                transition={{
                  duration: 0.5,
                  repeat: isRecording || isPlaying ? Infinity : 0,
                  delay: i * 0.05
                }}
                className="w-2 bg-gradient-to-t from-accent to-accent-light rounded-full"
                style={{ height: '20px' }}
              />
            ))}
          </div>

          {/* 控制按钮 */}
          <div className="flex justify-center gap-6">
            <button
              onClick={handlePlayAudio}
              className="flex items-center gap-2 px-8 py-4 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-xl hover:bg-blue-500/30 transition-all"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              <span>播放原音</span>
            </button>

            <button
              onClick={handleRecord}
              disabled={isRecording}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl transition-all ${
                isRecording
                  ? 'bg-red-500/20 border border-red-500/30 text-red-400 animate-pulse'
                  : 'bg-accent/20 border border-accent/30 text-accent hover:bg-accent/30'
              }`}
            >
              <Mic className="w-6 h-6" />
              <span>{isRecording ? '录音中...' : '开始录音'}</span>
            </button>
          </div>
        </motion.div>

        {/* 评分结果 */}
        {score !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-8 mb-8 border border-white/10 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">发音评分</h3>
            <div className="relative w-48 h-48 mx-auto mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="16"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#gradient)"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${score * 5.53} 553`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0c040" />
                    <stop offset="100%" stopColor="#f5d060" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div>
                  <div className="text-5xl font-bold text-accent">{score}</div>
                  <div className="text-white/60">分</div>
                </div>
              </div>
            </div>
            <p className="text-lg text-white/80 mb-6">
              {score >= 90 ? '太棒了！发音非常标准！' :
               score >= 80 ? '很好！继续保持！' :
               '不错，多加练习会更好！'}
            </p>
            <button
              onClick={handleNext}
              className="px-12 py-4 bg-gradient-to-r from-accent to-accent-light text-primary font-bold text-lg rounded-xl glow-button"
            >
              下一句
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
