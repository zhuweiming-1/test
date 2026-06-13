// 用户类型
export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar: string;
  learningLanguages: string[];
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  joinDate: string;
  streak: number;
  totalXP: number;
  achievements: string[];
}

// 课程类型
export interface Course {
  id: string;
  language: 'en' | 'ja' | 'ko';
  title: string;
  description: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category: string;
  coverImage: string;
  units: Unit[];
  rating: number;
  studentCount: number;
}

// 单元类型
export interface Unit {
  id: string;
  title: string;
  lessons: Lesson[];
  unlocked: boolean;
}

// 课时类型
export interface Lesson {
  id: string;
  title: string;
  type: 'vocabulary' | 'grammar' | 'speaking' | 'listening';
  duration: number;
  completed: boolean;
  score?: number;
}

// 单词类型
export interface Word {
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
  repetitions?: number;
  interval?: number;
  easeFactor?: number;
}

// 学习进度类型
export interface LearningProgress {
  userId: string;
  courseId: string;
  completedLessons: string[];
  currentLessonId: string;
  totalStudyTime: number;
  lastStudyDate: string;
  streak: number;
  dailyStats: DailyStat[];
}

// 每日统计
export interface DailyStat {
  date: string;
  studyMinutes: number;
  xpEarned: number;
  lessonsCompleted: number;
}

// 成就类型
export interface Achievement {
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
export interface Post {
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
export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
  likes: number;
}

// 语法练习类型
export interface GrammarExercise {
  id: string;
  title: string;
  explanation: string;
  questions: GrammarQuestion[];
}

export interface GrammarQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// 口语练习类型
export interface SpeakingExercise {
  id: string;
  title: string;
  sentences: SpeakingSentence[];
}

export interface SpeakingSentence {
  id: string;
  text: string;
  translation: string;
  audioUrl: string;
}

// 听力练习类型
export interface ListeningExercise {
  id: string;
  title: string;
  audioUrl: string;
  transcript: string;
  questions: ListeningQuestion[];
}

export interface ListeningQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}
