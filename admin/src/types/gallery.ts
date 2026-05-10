export interface GalleryPostVO {
  id: string
  userId: string
  user?: {
    id: string
    nickname: string
    avatarUrl: string
  }
  cupStickerId: string
  title: string
  description: string
  tags: string[]
  coverImageUrl: string
  likeCount: number
  viewCount: number
  commentCount: number
  isHot: boolean
  status: GalleryStatus
  createdAt: string
  publishedAt: string
}

export enum GalleryStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface GalleryQueryDTO {
  page?: number
  pageSize?: number
  status?: GalleryStatus
  isHot?: boolean
  keyword?: string
}