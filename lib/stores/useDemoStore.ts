'use client';

import { create } from 'zustand';
import { Post, Comment, DemoState } from '../types';

export const useDemoStore = create<DemoState>((set) => ({
  posts: [],
  likedPosts: new Set<string>(),

  toggleLike: (postId: string) =>
    set((state) => {
      const newLikedPosts = new Set(state.likedPosts);
      const updatedPosts = state.posts.map((post) => {
        if (post.id === postId) {
          if (newLikedPosts.has(postId)) {
            newLikedPosts.delete(postId);
            return { ...post, likes: Math.max(0, post.likes - 1) };
          } else {
            newLikedPosts.add(postId);
            return { ...post, likes: post.likes + 1 };
          }
        }
        return post;
      });

      return {
        likedPosts: newLikedPosts,
        posts: updatedPosts,
      };
    }),

  addComment: (postId: string, comment: Omit<Comment, 'id' | 'timestamp'>) =>
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id === postId) {
          const newComment: Comment = {
            ...comment,
            id: `comment-${postId}-${post.comments.length}`,
            timestamp: new Date(),
          };
          return {
            ...post,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      }),
    })),
}));
