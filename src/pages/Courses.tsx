import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearningStore } from '@/stores/learningStore';

export default function Courses() {
  const { courses, currentLanguage, selectLanguage } = useLearningStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const filteredCourses = courses.filter(course => {
    const matchesLanguage = currentLanguage === 'all' || course.language === currentLanguage;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLanguage && matchesLevel && matchesSearch;
  });

  const languages = [
    { code: 'all', name: '全部语言' },
    { code: 'en', name: '英语' },
    { code: 'ja', name: '日语' },
    { code: 'ko', name: '韩语' }
  ];

  const levels = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-display font-bold mb-4 gradient-text">
            课程中心
          </h1>
          <p className="text-xl text-white/70">
            探索适合你的学习课程
          </p>
        </motion.div>

        {/* 筛选栏 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-8 border border-white/10"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* 搜索框 */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
              <input
                type="text"
                placeholder="搜索课程..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-accent/50 transition-all"
              />
            </div>

            {/* 语言筛选 */}
            <div className="flex gap-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => selectLanguage(lang.code)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    currentLanguage === lang.code
                      ? 'bg-accent text-primary font-semibold'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>

            {/* 级别筛选 */}
            <div className="flex gap-2 flex-wrap">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedLevel === level
                      ? 'bg-accent text-primary font-semibold'
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  {level === 'all' ? '全部' : level}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 课程列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link to={`/courses/${course.id}`} className="card-hover block">
                <div className="glass rounded-2xl overflow-hidden border border-white/10 hover:border-accent/50 group">
                  {/* 课程封面 */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.coverImage}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-accent text-primary text-sm font-bold rounded-full">
                      {course.level}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          course.language === 'en' ? 'bg-blue-500/20 text-blue-400' :
                          course.language === 'ja' ? 'bg-pink-500/20 text-pink-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {course.language === 'en' ? '🇬🇧 英语' :
                           course.language === 'ja' ? '🇯🇵 日语' :
                           '🇰🇷 韩语'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 课程信息 */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-4 line-clamp-2">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-white/60">
                        <Users className="w-4 h-4" />
                        <span>{course.studentCount.toLocaleString()} 学员</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="text-sm text-white/60">
                        {course.units.length} 个单元 · {course.units.reduce((acc, u) => acc + u.lessons.length, 0)} 节课
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-white/60">没有找到匹配的课程</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
