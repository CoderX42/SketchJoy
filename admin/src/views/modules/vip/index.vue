<template>
  <div class="vip-management">
    <el-card class="search-card">
      <el-form :model="queryForm" inline>
        <el-form-item>
          <el-button type="primary" @click="handleCreate">
            <el-icon><Plus /></el-icon> 新增套餐
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column prop="id" label="ID" width="220" />
        <el-table-column prop="name" label="套餐名称" />
        <el-table-column prop="type" label="类型">
          <template #default="{ row }">
            <el-tag>{{ getTypeName(row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="price" label="价格(元)" />
        <el-table-column prop="validDays" label="有效期(天)" />
        <el-table-column prop="dailyFreeCount" label="每日免费次数" />
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.enabled ? 'success' : 'info'">{{ row.enabled ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="queryForm.page"
          v-model:page-size="queryForm.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @change="fetchList"
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form ref="formRef" :model="formData" label-width="100px">
        <el-form-item label="套餐名称" prop="name"><el-input v-model="formData.name" /></el-form-item>
        <el-form-item label="类型" prop="type">
          <el-select v-model="formData.type">
            <el-option label="月卡" value="monthly" />
            <el-option label="季卡" value="quarterly" />
            <el-option label="年卡" value="yearly" />
          </el-select>
        </el-form-item>
        <el-form-item label="价格(元)" prop="price"><el-input-number v-model="formData.price" :min="0" :precision="2" /></el-form-item>
        <el-form-item label="有效期(天)" prop="validDays"><el-input-number v-model="formData.validDays" :min="1" /></el-form-item>
        <el-form-item label="每日免费次数" prop="dailyFreeCount"><el-input-number v-model="formData.dailyFreeCount" :min="0" /></el-form-item>
        <el-form-item label="启用" prop="enabled"><el-switch v-model="formData.enabled" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { vipApi } from '@/api/modules/vip'
import type { VipPackageVO } from '@/types/vip-package'

const loading = ref(false)
const list = ref<VipPackageVO[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const dialogTitle = ref('新增套餐')
const formRef = ref()

const queryForm = reactive({ page: 1, pageSize: 20 })
const formData = reactive({ id: '', name: '', type: 'monthly' as any, price: 19, validDays: 30, dailyFreeCount: 3, enabled: true })

const getTypeName = (type: string) => ({ monthly: '月卡', quarterly: '季卡', yearly: '年卡' }[type] || type)

const fetchList = async () => {
  loading.value = true
  try {
    const data = await vipApi.listPackages(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch { ElMessage.error('获取套餐列表失败') }
  finally { loading.value = false }
}

const handleCreate = () => { dialogTitle.value = '新增套餐'; Object.assign(formData, { id: '', name: '', type: 'monthly', price: 19, validDays: 30, dailyFreeCount: 3, enabled: true }); dialogVisible.value = true }
const handleEdit = (row: VipPackageVO) => { dialogTitle.value = '编辑套餐'; Object.assign(formData, row); dialogVisible.value = true }
const handleDelete = async (row: VipPackageVO) => { try { await vipApi.deletePackage(row.id); ElMessage.success('删除成功'); fetchList() } catch { ElMessage.error('删除失败') } }
const handleSubmit = async () => { try { if (formData.id) { await vipApi.updatePackage(formData.id, formData) } else { await vipApi.createPackage(formData) }; ElMessage.success('保存成功'); dialogVisible.value = false; fetchList() } catch { ElMessage.error('保存失败') } }

onMounted(() => {
  list.value = [
    { id: '1', name: '月卡', type: 'monthly', price: 19, validDays: 30, dailyFreeCount: 3, enabled: true, createdAt: '2024-01-01' },
    { id: '2', name: '季卡', type: 'quarterly', price: 49, validDays: 90, dailyFreeCount: 5, enabled: true, createdAt: '2024-01-02' },
    { id: '3', name: '年卡', type: 'yearly', price: 169, validDays: 365, dailyFreeCount: 10, enabled: true, createdAt: '2024-01-03' },
  ]
  total.value = 3
})
</script>

<style scoped>
.vip-management { padding: 0; }
.search-card { margin-bottom: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>