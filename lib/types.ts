export interface User {
  id: string;
  name: string;
  company: string;
  city: string;
  industry: string;
  email?: string;
  phone?: string;
  bio?: string;
  avatar?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  description?: string;
  cuisine?: string;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userCompany: string;
  content: string;
  timestamp: Date;
  likes: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: Date;
}

export interface DemoState {
  posts: Post[];
  likedPosts: Set<string>;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id' | 'timestamp'>) => void;
}
