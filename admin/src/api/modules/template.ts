import request from '@/utils/request'
import type { TemplateVO, CreateTemplateDTO, UpdateTemplateDTO } from '@/types/template'

export const templateApi = {
  list: (params?: any) =>
    request.get<{ list: TemplateVO[]; pagination: { page: number; pageSize: number; total: number } }>('/templates', { params }),

  create: (data: CreateTemplateDTO) =>
    request.post<TemplateVO>('/templates', data),

  update: (id: string, data: UpdateTemplateDTO) =>
    request.put<TemplateVO>(`/templates/${id}`, data),

  delete: (id: string) =>
    request.delete(`/templates/${id}`),
}