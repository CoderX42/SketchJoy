import request from '@/utils/request'
import type { AIModelVO, CreateAIModelDTO, UpdateAIModelDTO } from '@/types/ai-model'

export const aiModelApi = {
  list: (params?: any) =>
    request.get<{ list: AIModelVO[]; pagination: { page: number; pageSize: number; total: number } }>('/ai-models', { params }),

  create: (data: CreateAIModelDTO) =>
    request.post<AIModelVO>('/ai-models', data),

  update: (id: string, data: UpdateAIModelDTO) =>
    request.put<AIModelVO>(`/ai-models/${id}`, data),

  delete: (id: string) =>
    request.delete(`/ai-models/${id}`),
}