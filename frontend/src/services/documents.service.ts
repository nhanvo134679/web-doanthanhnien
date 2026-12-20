import type { DocumentItem, PaginatedResponse } from '@/types';
import { apiRequest } from './api-client';

export interface CreateDocumentPayload {
  title: string;
  documentCode?: string;
  summary?: string;
  fileUrl: string;
  fileName: string;
  issuingBody?: string;
  issuedAt?: string;
  categoryId: string;
}

export type UpdateDocumentPayload = Partial<CreateDocumentPayload>;

export const documentsService = {
  getDocuments(params?: { page?: number; limit?: number; search?: string; categorySlug?: string }) {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set('page', String(params.page));
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.search) searchParams.set('search', params.search);
    if (params?.categorySlug) searchParams.set('categorySlug', params.categorySlug);
    const qs = searchParams.toString();
    return apiRequest<PaginatedResponse<DocumentItem>>(`/documents${qs ? `?${qs}` : ''}`);
  },

  createDocument(payload: CreateDocumentPayload) {
    return apiRequest<DocumentItem>('/documents', {
      method: 'POST',
      auth: true,
      body: payload,
    });
  },

  updateDocument(id: string, payload: UpdateDocumentPayload) {
    return apiRequest<DocumentItem>(`/documents/${id}`, {
      method: 'PATCH',
      auth: true,
      body: payload,
    });
  },

  deleteDocument(id: string) {
    return apiRequest<{ deleted: boolean; id: string }>(`/documents/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};
