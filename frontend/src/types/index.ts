export type UserRole = 'ADMIN' | 'EDITOR';
export type PostStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type CategoryType = 'POST' | 'DOCUMENT';

export interface User {
  id: string;
  email: string;
  fullName: string;
  position?: string | null;
  role: UserRole;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: CategoryType;
  description?: string | null;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  thumbnailUrl?: string | null;
  status: PostStatus;
  isFeatured: boolean;
  publishedAt?: string | null;
  createdAt: string;
  category: Pick<Category, 'id' | 'name' | 'slug'>;
  author: Pick<User, 'id' | 'fullName' | 'position'>;
}

export interface DocumentItem {
  id: string;
  title: string;
  documentCode?: string | null;
  summary?: string | null;
  fileUrl: string;
  fileName: string;
  issuingBody?: string | null;
  issuedAt?: string | null;
  createdAt: string;
  category: Pick<Category, 'id' | 'name' | 'slug'>;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
