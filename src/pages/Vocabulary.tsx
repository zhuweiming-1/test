import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, RotateCw, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useVocabularyStore } from '@/stores/vocabularyStore';

export default function Vocabulary() {
  const navigate = useNavigate();
  const { words, updateMastery } = useVocabularyStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentWord = words[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % words.length);
  };

  const handleMastery = (mastery: 'new' | 'learning' | 'mastered') => {
    updateMastery(currentWord.id, mastery);
    handleNext();
  };

  if (!currentWord) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-white/60">暂无单词可学习</p>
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
            单词记忆
          </h1>
          <p className="text-xl text-white/70">
            {currentIndex + 1} / {words.length}
          </p>
        </motion.div>

        {/* 闪卡 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative h-96 cursor-pointer perspective-1000"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* 正面 */}
              <div
                className="absolute w-full h-full glass rounded-3xl p-12 border border-white/10 flex flex-col items-center justify-center"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="text-7xl font-bold mb-6">{currentWord.word}</div>
                <div className="text-2xl text-white/60 mb-8">{currentWord.phonetic}</div>
                <div className="flex items-center gap-2 text-white/50">
                  <RotateCw className="w-5 h-5" />
                  <span>点击翻转</span>
                </div>
              </div>

              {/* 背面 */}
              <div
                className="absolute w-full h-full glass rounded-3xl p-12 border border-white/10 flex flex-col items-center justify-center"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                <div className="text-4xl font-bold mb-6">{currentWord.meaning}</div>
                <div className="text-xl text-white/80 mb-4 italic">
                  "{currentWord.example}"
                </div>
                <div className="text-lg text-white/60">
                  {currentWord.exampleTranslation}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* 操作按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-4"
        >
          <button
            onClick={() => handleMastery('new')}
            className="flex items-center gap-2 px-8 py-4 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl hover:bg-red-500/30 transition-all"
          >
            <X className="w-5 h-5" />
            <span>未掌握</span>
          </button>

          <button
            onClick={() => handleMastery('learning')}
            className="flex items-center gap-2 px-8 py-4 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 rounded-xl hover:bg-yellow-500/30 transition-all"
          >
            <RotateCw className="w-5 h-5" />
            <span>模糊</span>
          </button>

          <button
            onClick={() => handleMastery('mastered')}
            className="flex items-center gap-2 px-8 py-4 bg-green-500/20 border border-green-500/30 text-green-400 rounded-xl hover:bg-green-500/30 transition-all"
          >
            <Check className="w-5 h-5" />
            <span>已掌握</span>
          </button>
        </motion.div>

        {/* 进度指示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex justify-center gap-2"
        >
          {words.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-accent w-8'
                  : index < currentIndex
                  ? 'bg-accent/50'
                  : 'bg-white/20'
              }`}
            ></div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
