import { motion } from 'framer-motion';
import { Globe, BookOpen, Users, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearningStore } from '@/stores/learningStore';

export default function Home() {
  const { selectLanguage } = useLearningStore();

  const languages = [
    {
      code: 'en',
      name: '英语',
      flag: '🇬🇧',
      color: 'from-blue-500 to-cyan-500',
      description: '全球通用语言，开启国际视野'
    },
    {
      code: 'ja',
      name: '日语',
      flag: '🇯🇵',
      color: 'from-pink-500 to-rose-500',
      description: '探索日本文化与动漫世界'
    },
    {
      code: 'ko',
      name: '韩语',
      flag: '🇰🇷',
      color: 'from-green-500 to-emerald-500',
      description: '感受韩流魅力与K-Culture'
    }
  ];

  const features = [
    {
      icon: Globe,
      title: '沉浸式学习',
      description: '融合文化元素的互动式学习体验'
    },
    {
      icon: BookOpen,
      title: '分级课程',
      description: '从入门到精通，科学的学习路径'
    },
    {
      icon: Users,
      title: '社区互动',
      description: '与全球学习者交流，共同进步'
    },
    {
      icon: Trophy,
      title: '成就激励',
      description: '游戏化学习，持续保持动力'
    }
  ];

  return (
    <div>
      {/* 英雄区 */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light animate-gradient"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-6">
              <span className="gradient-text">LinguaVerse</span>
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-4 font-light">
              沉浸式多语种学习平台
            </p>
            <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
              探索英语、日语、韩语的无限可能，开启你的语言学习之旅
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/auth/register"
                className="glow-button px-8 py-4 bg-gradient-to-r from-accent to-accent-light text-primary font-bold text-lg rounded-full shadow-2xl"
              >
                免费开始学习
              </Link>
              <Link
                to="/courses"
                className="px-8 py-4 bg-white/10 backdrop-blur-lg border border-white/20 text-white font-semibold text-lg rounded-full hover:bg-white/20 transition-all"
              >
                浏览课程
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 语言选择 */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              选择你的<span className="gradient-text">语言之旅</span>
            </h2>
            <p className="text-xl text-white/70">
              每种语言都是一扇通往新世界的门
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {languages.map((lang, index) => (
              <motion.div
                key={lang.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to="/courses"
                  onClick={() => selectLanguage(lang.code)}
                  className="card-hover block glass rounded-2xl p-8 border border-white/10 hover:border-accent/50 group"
                >
                  <div className="text-7xl mb-6">{lang.flag}</div>
                  <h3 className="text-3xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {lang.name}
                  </h3>
                  <p className="text-white/70 mb-6">{lang.description}</p>
                  <div className={`w-full h-1 bg-gradient-to-r ${lang.color} rounded-full`}></div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 特色功能 */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              为什么选择<span className="gradient-text"> LinguaVerse</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-2xl p-6 border border-white/10 hover:border-accent/50 transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-accent to-accent-light rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-white/70">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 border border-white/10"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              准备好开始了吗？
            </h2>
            <p className="text-xl text-white/80 mb-8">
              加入数万学习者，一起探索语言的奥秘
            </p>
            <Link
              to="/auth/register"
              className="glow-button inline-block px-12 py-4 bg-gradient-to-r from-accent to-accent-light text-primary font-bold text-lg rounded-full shadow-2xl"
            >
              立即注册
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
