<template>
  <div class="points-management">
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
        <el-table-column prop="points" label="积分数" />
        <el-table-column prop="price" label="价格(元)" />
        <el-table-column prop="giftPoints" label="赠送积分" />
        <el-table-column prop="sort" label="排序" width="80" />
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
        <el-form-item label="积分数" prop="points"><el-input-number v-model="formData.points" :min="1" /></el-form-item>
        <el-form-item label="价格(元)" prop="price"><el-input-number v-model="formData.price" :min="0" :precision="2" /></el-form-item>
        <el-form-item label="赠送积分" prop="giftPoints"><el-input-number v-model="formData.giftPoints" :min="0" /></el-form-item>
        <el-form-item label="排序" prop="sort"><el-input-number v-model="formData.sort" :min="0" /></el-form-item>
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
import { pointApi } from '@/api/modules/points'
import type { PointPackageVO } from '@/types/point-package'

const loading = ref(false)
const list = ref<PointPackageVO[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const dialogTitle = ref('新增套餐')
const formRef = ref()

const queryForm = reactive({ page: 1, pageSize: 20 })
const formData = reactive({ id: '', name: '', points: 100, price: 10, giftPoints: 0, sort: 0, enabled: true })

const fetchList = async () => {
  loading.value = true
  try {
    const data = await pointApi.listPackages(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch { ElMessage.error('获取套餐列表失败') }
  finally { loading.value = false }
}

const handleCreate = () => { dialogTitle.value = '新增套餐'; Object.assign(formData, { id: '', name: '', points: 100, price: 10, giftPoints: 0, sort: 0, enabled: true }); dialogVisible.value = true }
const handleEdit = (row: PointPackageVO) => { dialogTitle.value = '编辑套餐'; Object.assign(formData, row); dialogVisible.value = true }
const handleDelete = async (row: PointPackageVO) => { try { await pointApi.deletePackage(row.id); ElMessage.success('删除成功'); fetchList() } catch { ElMessage.error('删除失败') } }
const handleSubmit = async () => { try { if (formData.id) { await pointApi.updatePackage(formData.id, formData) } else { await pointApi.createPackage(formData) }; ElMessage.success('保存成功'); dialogVisible.value = false; fetchList() } catch { ElMessage.error('保存失败') } }

onMounted(() => {
  list.value = [
    { id: '1', name: '100积分', points: 100, price: 10, giftPoints: 0, enabled: true, sort: 1, createdAt: '2024-01-01' },
    { id: '2', name: '500积分', points: 500, price: 45, giftPoints: 50, enabled: true, sort: 2, createdAt: '2024-01-02' },
  ]
  total.value = 2
})
</script>

<style scoped>
.points-management { padding: 0; }
.search-card { margin-bottom: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>