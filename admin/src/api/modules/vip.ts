import request from '@/utils/request'
import type { VipPackageVO, CreateVipPackageDTO, UpdateVipPackageDTO } from '@/types/vip-package'

export const vipApi = {
  listPackages: (params?: any) =>
    request.get<{ list: VipPackageVO[]; pagination: { page: number; pageSize: number; total: number } }>('/vip/packages', { params }),

  createPackage: (data: CreateVipPackageDTO) =>
    request.post<VipPackageVO>('/vip/packages', data),

  updatePackage: (id: string, data: UpdateVipPackageDTO) =>
    request.put<VipPackageVO>(`/vip/packages/${id}`, data),

  deletePackage: (id: string) =>
    request.delete(`/vip/packages/${id}`),
}