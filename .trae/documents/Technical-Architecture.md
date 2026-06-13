## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        UI["React 组件"]
        Router["React Router"]
        State["Zustand 状态管理"]
        Hooks["自定义 Hooks"]
    end
    
    subgraph DataLayer["数据层"]
        LocalStorage["LocalStorage 持久化"]
        MockAPI["Mock 数据服务"]
        AudioAPI["音频处理 API"]
        SpeechAPI["语音识别 API"]
    end
    
    subgraph External["外部服务（可选）"]
        Backend["后端 API（未来扩展）"]
        Database["数据库（未来扩展）"]
    end
    
    UI --> Router
    Router --> State
    State --> Hooks
    Hooks --> LocalStorage
    Hooks --> MockAPI
    Hooks --> AudioAPI
    Hooks --> SpeechAPI
    
    MockAPI -.->|"未来扩展"| Backend
    Backend -.->|"未来扩展"| Database
```

## 2. 技术说明

- **前端框架**：React 18.3 + TypeScript 5.4
- **构建工具**：Vite 5.4
- **样式方案**：Tailwind CSS 3.4 + CSS Modules（特殊组件）
- **路由管理**：React Router 6.26
- **状态管理**：Zustand 4.5（轻量级状态管理）
- **动画库**：Framer Motion 11.3（页面过渡和交互动画）
- **图表库**：Recharts 2.12（学习数据可视化）
- **图标库**：Lucide React 0.400
- **字体**：Google Fonts（Playfair Display + Noto Sans 多语言字体）
- **数据持久化**：LocalStorage（用户数据、学习进度、偏好设置）
- **语音功能**：Web Speech API（语音识别）+ Web Audio API（音频处理）
- **后端服务**：无（使用 Mock 数据，未来可扩展 Express 后端）
- **数据库**：无（LocalStorage 存储，未来可扩展 PostgreSQL）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页（Landing Page） |
| `/courses` | 课程中心（课程列表） |
| `/courses/:id` | 课程详情 |
| `/dashboard` | 学习工作台（仪表盘） |
| `/learn/vocabulary` | 单词记忆模块 |
| `/learn/grammar` | 语法练习模块 |
| `/learn/speaking` | 口语跟读模块 |
| `/learn/listening` | 听力训练模块 |
| `/progress` | 学习进度与成就 |
| `/community` | 社区交流 |
| `/profile` | 个人中心 |
| `/auth/login` | 登录页 |
| `/auth/register` | 注册页 |
| `/assessment` | 水平测试页 |

## 4. 数据类型定义

```typescript
// 用户类型
interface User {
  id: string;
  email: string;
  nickname: string;
  avatar: string;
  learningLanguages: string[]; // ['en', 'ja', 'ko']
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  joinDate: string;
  streak: number; // 连续学习天数
  totalXP: number; // 总经验值
  achievements: string[]; // 已解锁成就ID
}

// 课程类型
interface Course {
  id: string;
  language: 'en' | 'ja' | 'ko';
  title: string;
  description: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category: string; // 'daily', 'business', 'travel', 'exam'
  coverImage: string;
  units: Unit[];
  rating: number;
  studentCount: number;
}

// 单元类型
interface Unit {
  id: string;
  title: string;
  lessons: Lesson[];
  unlocked: boolean;
}

// 课时类型
interface Lesson {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  duration: number; // 分钟
  completed: boolean;
  score?: number; // 0-100
}

// 单词类型
interface Word {
  id: string;
  language: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
  audioUrl: string;
  mastery: 'new' | 'learning' | 'mastered';
  nextReviewDate: string;
}

// 学习进度类型
interface LearningProgress {
  userId: string;
  courseId: string;
  completedLessons: string[];
  currentLessonId: string;
  totalStudyTime: number; // 秒
  lastStudyDate: string;
  streak: number;
  dailyStats: DailyStat[];
}

// 每日统计
interface DailyStat {
  date: string; // YYYY-MM-DD
  studyMinutes: number;
  xpEarned: number;
  lessonsCompleted: number;
}

// 成就类型
interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: {
    type: 'streak' | 'xp' | 'lessons' | 'words' | 'perfect';
    value: number;
  };
  unlocked: boolean;
  unlockedDate?: string;
}

// 社区帖子类型
interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  language: string;
  category: string;
  title: string;
  content: string;
  createdAt: string;
  likes: number;
  comments: Comment[];
}

// 评论类型
interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
  likes: number;
}
```

## 5. 状态管理架构

使用 Zustand 进行全局状态管理，分为多个 store：

```typescript
// 用户状态
interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  register: (userData: Partial<User>) => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

// 学习状态
interface LearningStore {
  currentLanguage: string;
  currentCourse: Course | null;
  progress: Record<string, LearningProgress>;
  selectLanguage: (lang: string) => void;
  startCourse: (courseId: string) => void;
  completeLesson: (lessonId: string, score: number) => void;
  updateStudyTime: (minutes: number) => void;
}

// 单词状态
interface VocabularyStore {
  words: Word[];
  currentDeck: Word[];
  addWord: (word: Word) => void;
  updateMastery: (wordId: string, mastery: Word['mastery']) => void;
  getWordsForReview: () => Word[];
}

// 成就状态
interface AchievementStore {
  achievements: Achievement[];
  unlockedAchievements: string[];
  checkAndUnlock: (type: string, value: number) => void;
}

// 社区状态
interface CommunityStore {
  posts: Post[];
  createPost: (post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'comments'>) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id' | 'createdAt' | 'likes'>) => void;
}
```

## 6. 核心功能实现方案

### 6.1 语音识别与发音评分

使用 Web Speech API 实现语音识别：

```typescript
// 语音识别 Hook
const useSpeechRecognition = () => {
  const startRecording = () => {
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = currentLanguage;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const confidence = event.results[0][0].confidence;
      // 计算发音评分
      const score = calculatePronunciationScore(transcript, targetText);
    };
    recognition.start();
  };
};
```

### 6.2 间隔重复算法（单词记忆）

使用 SM-2 算法实现智能复习：

```typescript
// 间隔重复算法
const calculateNextReview = (word: Word, quality: number) => {
  // quality: 0-5 评分（0=完全不记得，5=完美）
  if (quality < 3) {
    word.repetitions = 0;
  } else {
    if (word.repetitions === 0) word.interval = 1;
    else if (word.repetitions === 1) word.interval = 6;
    else word.interval = Math.round(word.interval * word.easeFactor);
    word.repetitions++;
  }
  
  word.easeFactor = Math.max(1.3, word.easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  word.nextReviewDate = addDays(new Date(), word.interval).toISOString();
};
```

### 6.3 数据持久化

使用 LocalStorage 存储用户数据：

```typescript
// 持久化中间件
const persistMiddleware = (config: StateCreator) => (set, get, api) =>
  config(
    (args) => {
      set(args);
      // 保存到 LocalStorage
      localStorage.setItem('linguaverse_state', JSON.stringify(get()));
    },
    get,
    api
  );
```

### 6.4 Mock 数据服务

创建完整的 Mock 数据用于演示：

```typescript
// Mock 课程数据
const mockCourses: Course[] = [
  {
    id: 'en-a1-daily',
    language: 'en',
    title: '英语入门：日常会话',
    level: 'A1',
    units: [
      {
        id: 'unit-1',
        title: '问候与介绍',
        lessons: [
          { id: 'l1', title: '基本问候', type: 'vocabulary', duration: 10 },
          { id: 'l2', title: '自我介绍', type: 'speaking', duration: 15 },
        ]
      }
    ]
  },
  // ... 更多课程
];
```

## 7. 性能优化策略

- **代码分割**：使用 React.lazy + Suspense 按路由分割代码
- **图片优化**：使用 WebP 格式，懒加载非首屏图片
- **组件优化**：使用 React.memo 优化纯组件渲染
- **状态优化**：Zustand selector 精确订阅，避免不必要的重渲染
- **动画优化**：使用 CSS transform 和 opacity，避免触发重排
- **字体优化**：字体预加载，使用 font-display: swap

## 8. 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- 移动端：iOS Safari 14+, Chrome Mobile 90+

语音识别功能需要浏览器支持 Web Speech API（Chrome、Edge、Safari 支持）。
