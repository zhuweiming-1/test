import { create } from 'zustand';
import { Achievement } from '@/types';
import { mockAchievements } from '@/data/mockData';

interface AchievementState {
  achievements: Achievement[];
  unlockedAchievements: string[];
  checkAndUnlock: (type: string, value: number) => void;
}

export const useAchievementStore = create<AchievementState>((set, get) => ({
  achievements: mockAchievements,
  unlockedAchievements: [],

  checkAndUnlock: (type: string, value: number) => {
    const { achievements, unlockedAchievements } = get();
    const newlyUnlocked: string[] = [];

    achievements.forEach(ach => {
      if (!unlockedAchievements.includes(ach.id)) {
        if (ach.condition.type === type && value >= ach.condition.value) {
          newlyUnlocked.push(ach.id);
        }
      }
    });

    if (newlyUnlocked.length > 0) {
      set({
        unlockedAchievements: [...unlockedAchievements, ...newlyUnlocked],
        achievements: achievements.map(ach =>
          newlyUnlocked.includes(ach.id)
            ? { ...ach, unlocked: true, unlockedDate: new Date().toISOString() }
            : ach
        )
      });
    }
  }
}));
