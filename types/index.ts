export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin';
}

export interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  authorId: string
  publishedAt: Date
  updatedAt: Date
  status: 'draft' | 'published'
  category?: string
  tags?: string[]
}

export interface NavigationItem {
  name: string
  href: string
  icon?: string
  children?: NavigationItem[]
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}