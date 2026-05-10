export interface PointPackageVO {
  id: string
  name: string
  points: number
  price: number
  giftPoints: number
  enabled: boolean
  sort: number
  createdAt: string
}

export interface CreatePointPackageDTO {
  name: string
  points: number
  price: number
  giftPoints?: number
  enabled?: boolean
  sort?: number
}

export interface UpdatePointPackageDTO extends Partial<CreatePointPackageDTO> {}