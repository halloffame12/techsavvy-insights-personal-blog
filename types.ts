export interface Comment {
  id: string;
  authorId: string;
  text: string;
  date: string;
}

export type UserRole = 'admin' | 'author';

export interface User {
  id: string;
  name: string;
  slug: string;
  avatarUrl: string;
  bio: string;
  social: {
    twitter: string;
    linkedin: string;
  };
  password?: string; // For mock auth
  bookmarks: string[]; // Array of post IDs
  role: UserRole;
  badges: string[];
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  coverImage: string;
  authorId: string;
  publishedDate: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string; // Markdown-like string content
  isFeatured?: boolean;
  isSponsored?: boolean;
  likes: number;
  comments: Comment[];
  status: 'published' | 'pending' | 'draft';
  views: number;
}

// A helper type for when a post object has had its author resolved
export interface PostWithAuthor extends Omit<Post, 'authorId'> {
  author: User;
  authorId: string;
}

export interface GeneratedIdea {
  title: string;
  description: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  type: 'banner' | 'sidebar' | 'inline';
  status: 'active' | 'inactive' | 'pending';
  startDate: string;
  endDate: string;
  clicks: number;
  impressions: number;
  createdBy: string; // User ID
  createdAt: string;
  updatedAt: string;
}