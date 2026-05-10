export interface VipPackageVO {
  id: string
  type: VipPackageType
  name: string
  price: number
  validDays: number
  dailyFreeCount: number
  enabled: boolean
  createdAt: string
}

export enum VipPackageType {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  YEARLY = 'yearly',
}

export interface CreateVipPackageDTO {
  type: VipPackageType
  name: string
  price: number
  validDays: number
  dailyFreeCount?: number
  enabled?: boolean
}

export interface UpdateVipPackageDTO extends Partial<CreateVipPackageDTO> {}