import { uploadRequest } from './api-client';

export interface UploadedMedia {
  fileName: string;
  originalName: string;
  fileUrl: string;
  mimetype: string;
  size: number;
}

export const mediaService = {
  uploadFile(file: File): Promise<UploadedMedia> {
    const formData = new FormData();
    formData.append('file', file);
    return uploadRequest<UploadedMedia>('/media/upload', formData);
  },
};
