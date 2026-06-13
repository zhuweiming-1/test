import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Users, Clock, BookOpen, Play, Lock } from 'lucide-react';
import { useLearningStore } from '@/stores/learningStore';
import { useUserStore } from '@/stores/userStore';

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { courses, startCourse } = useLearningStore();
  const { isAuthenticated } = useUserStore();

  const course = courses.find(c => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-white/60">课程不存在</p>
      </div>
    );
  }

  const handleStartCourse = () => {
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }
    startCourse(course.id);
    navigate('/dashboard');
  };

  const totalLessons = course.units.reduce((acc, u) => acc + u.lessons.length, 0);
  const totalDuration = course.units.reduce((acc, u) => 
    acc + u.lessons.reduce((sum, l) => sum + l.duration, 0), 0
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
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

        {/* 课程头部 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl overflow-hidden border border-white/10 mb-8"
        >
          <div className="relative h-64 md:h-96">
            <img
              src={course.coverImage}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  course.language === 'en' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  course.language === 'ja' ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30' :
                  'bg-green-500/20 text-green-400 border border-green-500/30'
                }`}>
                  {course.language === 'en' ? '🇬🇧 英语' :
                   course.language === 'ja' ? '🇯🇵 日语' :
                   '🇰🇷 韩语'}
                </span>
                <span className="px-3 py-1 bg-accent text-primary text-sm font-bold rounded-full">
                  {course.level}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                {course.title}
              </h1>
              <p className="text-xl text-white/80 mb-6">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-white/70">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{course.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{course.studentCount.toLocaleString()} 学员</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  <span>{totalLessons} 节课</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{totalDuration} 分钟</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <button
              onClick={handleStartCourse}
              className="w-full glow-button py-4 bg-gradient-to-r from-accent to-accent-light text-primary font-bold text-lg rounded-xl shadow-2xl"
            >
              {isAuthenticated ? '开始学习' : '登录后开始学习'}
            </button>
          </div>
        </motion.div>

        {/* 课程大纲 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8 border border-white/10"
        >
          <h2 className="text-3xl font-bold mb-8">课程大纲</h2>

          <div className="space-y-6">
            {course.units.map((unit, unitIndex) => (
              <div key={unit.id} className="border border-white/10 rounded-xl overflow-hidden">
                <div className="bg-white/5 p-6 border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-1">
                        单元 {unitIndex + 1}: {unit.title}
                      </h3>
                      <p className="text-white/60 text-sm">
                        {unit.lessons.length} 节课
                      </p>
                    </div>
                    {!unit.unlocked && (
                      <Lock className="w-6 h-6 text-white/40" />
                    )}
                  </div>
                </div>

                <div className="divide-y divide-white/5">
                  {unit.lessons.map((lesson, lessonIndex) => (
                    <div
                      key={lesson.id}
                      className="p-4 hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            lesson.completed
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-white/5 text-white/40'
                          }`}>
                            {lesson.completed ? (
                              <span className="text-lg">✓</span>
                            ) : (
                              <Play className="w-5 h-5" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">
                              {unitIndex + 1}.{lessonIndex + 1} {lesson.title}
                            </h4>
                            <div className="flex items-center gap-3 text-sm text-white/60">
                              <span className="capitalize">{
                                lesson.type === 'vocabulary' ? '单词' :
                                lesson.type === 'grammar' ? '语法' :
                                lesson.type === 'speaking' ? '口语' :
                                '听力'
                              }</span>
                              <span>·</span>
                              <span>{lesson.duration} 分钟</span>
                            </div>
                          </div>
                        </div>

                        {lesson.score !== undefined && (
                          <div className="text-right">
                            <div className="text-sm text-white/60">得分</div>
                            <div className="text-lg font-bold text-accent">{lesson.score}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
