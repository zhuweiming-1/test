import { create } from 'zustand';
import { Post, Comment } from '@/types';
import { mockPosts } from '@/data/mockData';

interface CommunityState {
  posts: Post[];
  createPost: (post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'comments'>) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id' | 'createdAt' | 'likes'>) => void;
}

export const useCommunityStore = create<CommunityState>((set) => ({
  posts: mockPosts,

  createPost: (postData) => {
    const newPost: Post = {
      ...postData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: []
    };
    set((state) => ({ posts: [newPost, ...state.posts] }));
  },

  likePost: (postId: string) => {
    set((state) => ({
      posts: state.posts.map(p =>
        p.id === postId ? { ...p, likes: p.likes + 1 } : p
      )
    }));
  },

  addComment: (postId: string, commentData) => {
    const newComment: Comment = {
      ...commentData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      likes: 0
    };
    set((state) => ({
      posts: state.posts.map(p =>
        p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p
      )
    }));
  }
}));
