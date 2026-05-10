export interface AIModelVO {
  id: string
  code: string
  name: string
  description: string
  provider: AiModelProvider
  pointsCost: number
  enabled: boolean
  createdAt: string
}

export enum AiModelProvider {
  WANXIANG = 'wanxiang',
  STABLE_DIFFUSION = 'stable_diffusion',
  MIDJOURNEY = 'midjourney',
}

export interface CreateAIModelDTO {
  code: string
  name: string
  description?: string
  provider: AiModelProvider
  pointsCost: number
  enabled?: boolean
}

export interface UpdateAIModelDTO extends Partial<CreateAIModelDTO> {}