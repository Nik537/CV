'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { useDemoStore } from '@/lib/stores/useDemoStore';
import { getPosts, getUserById } from '@/lib/data/loadData';
import Link from 'next/link';

export default function PostsFeed() {
  const { posts: storePosts, likedPosts, toggleLike, addComment } = useDemoStore();
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [currentUserId] = useState('user-1'); // Mock current user

  // Initialize posts from data
  useEffect(() => {
    if (storePosts.length === 0) {
      const initialPosts = getPosts();
      useDemoStore.setState({ posts: initialPosts });
    }
  }, [storePosts.length]);

  const handleCommentSubmit = (postId: string) => {
    const content = commentInputs[postId]?.trim();
    if (!content) return;

    const currentUser = getUserById(currentUserId);
    if (!currentUser) return;

    addComment(postId, {
      userId: currentUser.id,
      userName: currentUser.name,
      content,
    });

    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const displayPosts = storePosts.length > 0 ? storePosts : getPosts();

  return (
    <div className="space-y-6">
      {displayPosts.map((post) => {
        const isLiked = likedPosts.has(post.id);

        return (
          <div key={post.id} className="bg-white rounded-lg shadow-sm p-6">
            {/* Post Header */}
            <div className="flex items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                {post.userName.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="ml-3 flex-1">
                <Link
                  href={`/profile/${post.userId}`}
                  className="font-semibold text-gray-900 hover:text-blue-600"
                >
                  {post.userName}
                </Link>
                <p className="text-sm text-gray-500">{post.userCompany}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}
                </p>
              </div>
            </div>

            {/* Post Content */}
            <p className="text-gray-800 mb-4 whitespace-pre-wrap">{post.content}</p>

            {/* Post Actions */}
            <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
              <button
                onClick={() => toggleLike(post.id)}
                className={`flex items-center space-x-2 ${
                  isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                } transition-colors`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                <MessageCircle className="h-5 w-5" />
                <span className="text-sm font-medium">{post.comments.length}</span>
              </button>
            </div>

            {/* Comments */}
            {post.comments.length > 0 && (
              <div className="mt-4 space-y-3 pt-4 border-t border-gray-100">
                {post.comments.map((comment) => (
                  <div key={comment.id} className="flex items-start">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-400 flex items-center justify-center text-white text-xs font-semibold">
                      {comment.userName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="bg-gray-50 rounded-lg px-3 py-2">
                        <p className="font-semibold text-sm text-gray-900">
                          {comment.userName}
                        </p>
                        <p className="text-sm text-gray-800">{comment.content}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 ml-3">
                        {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Comment Input */}
            <div className="mt-4 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Write a comment..."
                value={commentInputs[post.id] || ''}
                onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleCommentSubmit(post.id);
                  }
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => handleCommentSubmit(post.id)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
