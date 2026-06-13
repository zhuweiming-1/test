import { create } from 'zustand';
import { Course, LearningProgress, DailyStat } from '@/types';
import { mockCourses } from '@/data/mockData';

interface LearningState {
  courses: Course[];
  currentLanguage: string;
  currentCourse: Course | null;
  progress: Record<string, LearningProgress>;
  selectLanguage: (lang: string) => void;
  startCourse: (courseId: string) => void;
  completeLesson: (lessonId: string, score: number) => void;
  updateStudyTime: (minutes: number) => void;
  getDailyStats: () => DailyStat[];
}

export const useLearningStore = create<LearningState>((set, get) => ({
  courses: mockCourses,
  currentLanguage: 'en',
  currentCourse: null,
  progress: {},

  selectLanguage: (lang: string) => {
    set({ currentLanguage: lang });
  },

  startCourse: (courseId: string) => {
    const course = get().courses.find(c => c.id === courseId);
    if (course) {
      set({ currentCourse: course });
    }
  },

  completeLesson: (lessonId: string, score: number) => {
    const { currentCourse, progress } = get();
    if (!currentCourse) return;

    const courseId = currentCourse.id;
    const existingProgress = progress[courseId] || {
      userId: '1',
      courseId,
      completedLessons: [],
      currentLessonId: '',
      totalStudyTime: 0,
      lastStudyDate: new Date().toISOString(),
      streak: 0,
      dailyStats: []
    };

    const updatedProgress = {
      ...existingProgress,
      completedLessons: [...new Set([...existingProgress.completedLessons, lessonId])],
      lastStudyDate: new Date().toISOString()
    };

    set({ progress: { ...progress, [courseId]: updatedProgress } });
  },

  updateStudyTime: (minutes: number) => {
    const { currentCourse, progress } = get();
    if (!currentCourse) return;

    const courseId = currentCourse.id;
    const existingProgress = progress[courseId];
    if (!existingProgress) return;

    const today = new Date().toISOString().split('T')[0];
    const dailyStats = [...existingProgress.dailyStats];
    const todayStat = dailyStats.find(s => s.date === today);

    if (todayStat) {
      todayStat.studyMinutes += minutes;
    } else {
      dailyStats.push({
        date: today,
        studyMinutes: minutes,
        xpEarned: 0,
        lessonsCompleted: 0
      });
    }

    set({
      progress: {
        ...progress,
        [courseId]: {
          ...existingProgress,
          totalStudyTime: existingProgress.totalStudyTime + minutes * 60,
          dailyStats
        }
      }
    });
  },

  getDailyStats: () => {
    const { currentCourse, progress } = get();
    if (!currentCourse) return [];
    return progress[currentCourse.id]?.dailyStats || [];
  }
}));
