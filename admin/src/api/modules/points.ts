import request from '@/utils/request'
import type { PointPackageVO, CreatePointPackageDTO, UpdatePointPackageDTO } from '@/types/point-package'

export const pointApi = {
  listPackages: (params?: any) =>
    request.get<{ list: PointPackageVO[]; pagination: { page: number; pageSize: number; total: number } }>('/points/packages', { params }),

  createPackage: (data: CreatePointPackageDTO) =>
    request.post<PointPackageVO>('/points/packages', data),

  updatePackage: (id: string, data: UpdatePointPackageDTO) =>
    request.put<PointPackageVO>(`/points/packages/${id}`, data),

  deletePackage: (id: string) =>
    request.delete(`/points/packages/${id}`),

  listRecords: (params?: any) =>
    request.get<{ list: any[]; pagination: { page: number; pageSize: number; total: number } }>('/points/records', { params }),
}