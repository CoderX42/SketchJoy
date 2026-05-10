export interface StickerVO {
  id: string
  name: string
  description: string
  imageUrl: string
  sort: number
  enabled: boolean
  createdAt: string
}

export interface CreateStickerDTO {
  name: string
  description?: string
  imageUrl: string
  sort?: number
  enabled?: boolean
}

export interface UpdateStickerDTO extends Partial<CreateStickerDTO> {}