import request from '@/utils/request'
import type { StickerVO, CreateStickerDTO, UpdateStickerDTO } from '@/types/sticker'

export const stickerApi = {
  list: (params?: any) =>
    request.get<{ list: StickerVO[]; pagination: { page: number; pageSize: number; total: number } }>('/stickers', { params }),

  create: (data: CreateStickerDTO) =>
    request.post<StickerVO>('/stickers', data),

  update: (id: string, data: UpdateStickerDTO) =>
    request.put<StickerVO>(`/stickers/${id}`, data),

  delete: (id: string) =>
    request.delete(`/stickers/${id}`),
}