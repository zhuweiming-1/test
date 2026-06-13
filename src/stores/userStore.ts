import { create } from 'zustand';
import { User } from '@/types';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  register: (userData: Partial<User>) => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addXP: (amount: number) => void;
  incrementStreak: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuthenticated: false,

  login: (email: string, password: string) => {
    // 模拟登录
    const mockUser: User = {
      id: '1',
      email,
      nickname: '语言学习者',
      avatar: 'https://api.dicebear.com/avatars/1.svg',
      learningLanguages: ['en'],
      level: 'A1',
      joinDate: new Date().toISOString(),
      streak: 0,
      totalXP: 0,
      achievements: []
    };
    set({ user: mockUser, isAuthenticated: true });
  },

  register: (userData: Partial<User>) => {
    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email || '',
      nickname: userData.nickname || '新用户',
      avatar: userData.avatar || 'https://api.dicebear.com/avatars/1.svg',
      learningLanguages: userData.learningLanguages || ['en'],
      level: 'A1',
      joinDate: new Date().toISOString(),
      streak: 0,
      totalXP: 0,
      achievements: []
    };
    set({ user: newUser, isAuthenticated: true });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (updates: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null
    }));
  },

  addXP: (amount: number) => {
    set((state) => ({
      user: state.user ? { ...state.user, totalXP: state.user.totalXP + amount } : null
    }));
  },

  incrementStreak: () => {
    set((state) => ({
      user: state.user ? { ...state.user, streak: state.user.streak + 1 } : null
    }));
  }
}));
