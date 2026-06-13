import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Home, User, Trophy, MessageCircle } from 'lucide-react';
import { useUserStore } from '@/stores/userStore';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { isAuthenticated } = useUserStore();

  const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/courses', label: '课程', icon: BookOpen },
    { path: '/dashboard', label: '学习', icon: BookOpen },
    { path: '/progress', label: '进度', icon: Trophy },
    { path: '/community', label: '社区', icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-dark via-primary to-primary-light">
      <div className="particles"></div>
      
      {/* 导航栏 */}
      <nav className="glass sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-display font-bold gradient-text">LinguaVerse</span>
            </Link>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-accent/20 text-accent'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
                >
                  <User className="w-5 h-5" />
                  <span>个人中心</span>
                </Link>
              ) : (
                <Link
                  to="/auth/login"
                  className="glow-button px-6 py-2 bg-gradient-to-r from-accent to-accent-light text-primary font-semibold rounded-full"
                >
                  登录
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* 主内容 */}
      <main className="relative z-10">
        {children}
      </main>

      {/* 页脚 */}
      <footer className="glass border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-white/60">
            <p>&copy; 2024 LinguaVerse. 让语言学习更有趣。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
