import { apiRequest } from './apiClient';

export interface MediaAssetItem {
  _id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  folder: string;
  altText?: string;
  createdAt?: string;
}

export const mediaService = {
  list() {
    return apiRequest<{ items: MediaAssetItem[] }>('/admin/media');
  },
  upload(file: File, meta?: { folder?: string; altText?: string }) {
    const formData = new FormData();
    formData.append('file', file);
    if (meta?.folder) formData.append('folder', meta.folder);
    if (meta?.altText) formData.append('altText', meta.altText);
    return apiRequest<MediaAssetItem>('/admin/media', { method: 'POST', body: formData });
  },
  remove(id: string) {
    return apiRequest<{ deleted: boolean }>(`/admin/media/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
