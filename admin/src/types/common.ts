export interface PageResult<T> {
  list: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
  }
}

export interface PageQuery {
  page?: number
  pageSize?: number
}