import type { Category, CategoryType } from '@/types';
import { apiRequest } from './api-client';

export const categoriesService = {
  getCategories(type?: CategoryType) {
    const qs = type ? `?type=${type}` : '';
    return apiRequest<Category[]>(`/categories${qs}`);
  },
};
