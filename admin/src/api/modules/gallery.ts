import request from '@/utils/request'
import type { GalleryPostVO, GalleryQueryDTO } from '@/types/gallery'

export const galleryApi = {
  list: (params: GalleryQueryDTO) =>
    request.get<{ list: GalleryPostVO[]; pagination: { page: number; pageSize: number; total: number } }>('/gallery/posts', { params }),

  approve: (id: string) =>
    request.post(`/gallery/posts/${id}/approve`),

  reject: (id: string) =>
    request.post(`/gallery/posts/${id}/reject`),

  toggleHot: (id: string) =>
    request.post(`/gallery/posts/${id}/toggle-hot`),
}