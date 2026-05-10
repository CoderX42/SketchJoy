import request from '@/utils/request'
import type { UserVO, UserQueryDTO } from '@/types/user'

export const userApi = {
  list: (params: UserQueryDTO) =>
    request.get<{ list: UserVO[]; pagination: { page: number; pageSize: number; total: number } }>('/users', { params }),

  profile: () =>
    request.get<UserVO>('/users/profile'),

  update: (id: string, data: any) =>
    request.patch<UserVO>(`/users/${id}`, data),
}