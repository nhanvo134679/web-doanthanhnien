import type { PaginatedResponse, Post, PostStatus } from '@/types';
import { apiRequest } from './api-client';

export interface CreatePostPayload {
  title: string;
  summary: string;
  content: string;
  categoryId: string;
  thumbnailUrl?: string;
  status?: PostStatus;
  isFeatured?: boolean;
}

export type UpdatePostPayload = Partial<CreatePostPayload>;

export const postsService = {
  getPublicPosts(params?: { page?: number; limit?: number; search?: string; categorySlug?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.search) searchParams.set('search', params.search);
    if (params?.categorySlug) searchParams.set('categorySlug', params.categorySlug);
    const qs = searchParams.toString();
    return apiRequest<PaginatedResponse<Post>>(`/posts${qs ? `?${qs}` : ''}`);
  },

  getPostBySlug(slug: string) {
    return apiRequest<Post>(`/posts/${encodeURIComponent(slug)}`);
  },

  getAdminPosts(page = 1, limit = 20) {
    return apiRequest<PaginatedResponse<Post>>(`/posts/admin?page=${page}&limit=${limit}`, {
      auth: true,
    });
  },

  createPost(payload: CreatePostPayload) {
    return apiRequest<Post>('/posts', {
      method: 'POST',
      auth: true,
      body: payload,
    });
  },

  updatePost(id: string, payload: UpdatePostPayload) {
    return apiRequest<Post>(`/posts/${id}`, {
      method: 'PATCH',
      auth: true,
      body: payload,
    });
  },

  deletePost(id: string) {
    return apiRequest<{ deleted: boolean; id: string }>(`/posts/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};
