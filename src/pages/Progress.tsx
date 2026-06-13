import { motion } from 'framer-motion';
import { Trophy, Calendar, TrendingUp, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useUserStore } from '@/stores/userStore';
import { useAchievementStore } from '@/stores/achievementStore';

export default function Progress() {
  const { user } = useUserStore();
  const { achievements } = useAchievementStore();

  // 模拟学习数据
  const weeklyData = [
    { day: '周一', minutes: 45, xp: 120 },
    { day: '周二', minutes: 60, xp: 150 },
    { day: '周三', minutes: 30, xp: 80 },
    { day: '周四', minutes: 75, xp: 200 },
    { day: '周五', minutes: 50, xp: 130 },
    { day: '周六', minutes: 90, xp: 240 },
    { day: '周日', minutes: 40, xp: 100 }
  ];

  const stats = [
    {
      icon: TrendingUp,
      label: '总学习时长',
      value: '12.5 小时',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Calendar,
      label: '连续学习',
      value: `${user?.streak || 0} 天`,
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Award,
      label: '总经验值',
      value: user?.totalXP || 0,
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Trophy,
      label: '解锁成就',
      value: `${achievements.filter(a => a.unlocked).length} / ${achievements.length}`,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-display font-bold mb-4 gradient-text">
            学习进度
          </h1>
          <p className="text-xl text-white/70">
            追踪你的学习旅程
          </p>
        </motion.div>

        {/* 统计卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="glass rounded-2xl p-6 border border-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-white/60 mb-1">{stat.label}</div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* 学习趋势图 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-8 border border-white/10 mb-12"
        >
          <h2 className="text-3xl font-bold mb-8">本周学习趋势</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(26, 26, 78, 0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="minutes"
                  stroke="#f0c040"
                  strokeWidth={3}
                  dot={{ fill: '#f0c040', r: 6 }}
                  name="学习时长（分钟）"
                />
                <Line
                  type="monotone"
                  dataKey="xp"
                  stroke="#4a9eff"
                  strokeWidth={3}
                  dot={{ fill: '#4a9eff', r: 6 }}
                  name="经验值"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* 成就徽章 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-8 border border-white/10"
        >
          <h2 className="text-3xl font-bold mb-8">成就徽章</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                className={`relative rounded-2xl p-6 text-center border transition-all ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-accent/20 to-accent-light/20 border-accent/50'
                    : 'bg-white/5 border-white/10 opacity-50'
                }`}
              >
                <div className="text-5xl mb-3">{achievement.icon}</div>
                <h3 className="font-bold mb-2">{achievement.title}</h3>
                <p className="text-sm text-white/60">{achievement.description}</p>
                
                {achievement.unlocked && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                  >
                    <span className="text-xs">✓</span>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
