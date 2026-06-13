import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, MessageSquare, Mic, Headphones, TrendingUp, Flame, Award } from 'lucide-react';
import { useUserStore } from '@/stores/userStore';
import { useLearningStore } from '@/stores/learningStore';

export default function Dashboard() {
  const { user } = useUserStore();
  const { currentCourse, progress } = useLearningStore();

  const modules = [
    {
      icon: BookOpen,
      title: '单词记忆',
      description: '智能闪卡系统，高效记忆单词',
      path: '/learn/vocabulary',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: MessageSquare,
      title: '语法练习',
      description: '交互式语法讲解与练习',
      path: '/learn/grammar',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Mic,
      title: '口语跟读',
      description: '语音识别，实时发音评分',
      path: '/learn/speaking',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Headphones,
      title: '听力训练',
      description: '分级听力材料，提升理解能力',
      path: '/learn/listening',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const todayProgress = progress[currentCourse?.id || '']?.dailyStats.find(
    stat => stat.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 欢迎区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-8 mb-8 border border-white/10"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-display font-bold mb-2">
                欢迎回来，{user?.nickname || '学习者'}
              </h1>
              <p className="text-xl text-white/70">
                今天也要继续加油哦！
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="flex items-center gap-2 text-orange-400 mb-1">
                  <Flame className="w-6 h-6" />
                  <span className="text-2xl font-bold">{user?.streak || 0}</span>
                </div>
                <div className="text-sm text-white/60">连续天数</div>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 text-accent mb-1">
                  <Award className="w-6 h-6" />
                  <span className="text-2xl font-bold">{user?.totalXP || 0}</span>
                </div>
                <div className="text-sm text-white/60">经验值</div>
              </div>
            </div>
          </div>

          {currentCourse && (
            <div className="bg-white/5 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold mb-1">当前课程</h3>
                  <p className="text-white/70">{currentCourse.title}</p>
                </div>
                <Link
                  to={`/courses/${currentCourse.id}`}
                  className="px-6 py-2 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-colors"
                >
                  继续学习
                </Link>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-accent to-accent-light h-2 rounded-full transition-all"
                  style={{ width: '30%' }}
                ></div>
              </div>
              <div className="text-sm text-white/60 mt-2">
                进度：30%
              </div>
            </div>
          )}
        </motion.div>

        {/* 今日统计 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="glass rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">
                  {todayProgress?.studyMinutes || 0}
                </div>
                <div className="text-white/60">今日学习（分钟）</div>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">
                  {todayProgress?.lessonsCompleted || 0}
                </div>
                <div className="text-white/60">完成课时</div>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">
                  {todayProgress?.xpEarned || 0}
                </div>
                <div className="text-white/60">获得经验</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 学习模块 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-6">互动学习模块</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((module, index) => {
              const Icon = module.icon;
              return (
                <Link
                  key={module.path}
                  to={module.path}
                  className="card-hover glass rounded-2xl p-8 border border-white/10 hover:border-accent/50 group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${module.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-white/70 mb-4">
                    {module.description}
                  </p>
                  <div className="flex items-center text-accent">
                    <span>开始学习</span>
                    <span className="ml-2">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
