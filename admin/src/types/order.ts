export interface OrderVO {
  id: string
  userId: string
  user?: {
    id: string
    nickname: string
    avatarUrl: string
  }
  type: OrderType
  packageId: string
  status: OrderStatus
  amount: number
  paidAt: string
  transactionId: string
  createdAt: string
}

export enum OrderType {
  POINT = 'point',
  VIP = 'vip',
}

export enum OrderStatus {
  PENDING = 'pending',
  PAID = 'paid',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export interface OrderQueryDTO {
  page?: number
  pageSize?: number
  type?: OrderType
  status?: OrderStatus
  keyword?: string
}