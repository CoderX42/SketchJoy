export interface UserVO {
  id: string
  openid: string
  nickname: string
  avatarUrl: string
  points: number
  vipLevel: VipLevel
  role: UserRole
  totalInvites: number
  createdAt: string
}

export enum VipLevel {
  NONE = 'none',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

export enum UserRole {
  USER = 'user',
  VIP = 'vip',
  ADMIN = 'admin',
}

export interface UserQueryDTO {
  page?: number
  pageSize?: number
  keyword?: string
  vipLevel?: VipLevel
}