import request from '@/utils/request'
import type { OrderVO, OrderQueryDTO } from '@/types/order'

export const orderApi = {
  list: (params: OrderQueryDTO) =>
    request.get<{ list: OrderVO[]; pagination: { page: number; pageSize: number; total: number } }>('/orders', { params }),

  refund: (id: string) =>
    request.post(`/orders/${id}/refund`),
}