import { create } from 'zustand';
import { Word } from '@/types';
import { mockWords } from '@/data/mockData';

interface VocabularyState {
  words: Word[];
  currentDeck: Word[];
  addWord: (word: Word) => void;
  updateMastery: (wordId: string, mastery: Word['mastery']) => void;
  getWordsForReview: () => Word[];
  setCurrentDeck: (words: Word[]) => void;
}

export const useVocabularyStore = create<VocabularyState>((set, get) => ({
  words: mockWords,
  currentDeck: [],

  addWord: (word: Word) => {
    set((state) => ({ words: [...state.words, word] }));
  },

  updateMastery: (wordId: string, mastery: Word['mastery']) => {
    set((state) => ({
      words: state.words.map(w =>
        w.id === wordId ? { ...w, mastery } : w
      )
    }));
  },

  getWordsForReview: () => {
    const today = new Date().toISOString();
    return get().words.filter(w =>
      w.mastery !== 'mastered' && w.nextReviewDate <= today
    );
  },

  setCurrentDeck: (words: Word[]) => {
    set({ currentDeck: words });
  }
}));
