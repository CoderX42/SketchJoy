export interface TemplateVO {
  id: string
  name: string
  code: string
  logoUrl: string
  backgroundUrl: string
  sort: number
  enabled: boolean
  createdAt: string
}

export interface CreateTemplateDTO {
  name: string
  code: string
  logoUrl?: string
  backgroundUrl: string
  sort?: number
  enabled?: boolean
}

export interface UpdateTemplateDTO extends Partial<CreateTemplateDTO> {}