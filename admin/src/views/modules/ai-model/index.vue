<template>
  <div class="ai-model-list">
    <el-card class="search-card">
      <el-form :model="queryForm" inline>
        <el-form-item>
          <el-button type="primary" @click="handleCreate">
            <el-icon><Plus /></el-icon> 新增模型
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column prop="id" label="ID" width="220" />
        <el-table-column prop="name" label="名称" />
        <el-table-column prop="code" label="编码" />
        <el-table-column prop="provider" label="Provider" />
        <el-table-column prop="pointsCost" label="积分消耗" width="100" />
        <el-table-column label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.enabled ? 'success' : 'info'">{{ row.enabled ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link :type="row.enabled ? 'warning' : 'success'" @click="handleToggle(row)">
              {{ row.enabled ? '禁用' : '启用' }}
            </el-button>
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
        <el-form-item label="模型编码" prop="code"><el-input v-model="formData.code" /></el-form-item>
        <el-form-item label="名称" prop="name"><el-input v-model="formData.name" /></el-form-item>
        <el-form-item label="描述" prop="description"><el-input v-model="formData.description" type="textarea" /></el-form-item>
        <el-form-item label="Provider" prop="provider">
          <el-select v-model="formData.provider">
            <el-option label="通义万相" value="wanxiang" />
            <el-option label="Stable Diffusion" value="stable_diffusion" />
            <el-option label="Midjourney" value="midjourney" />
          </el-select>
        </el-form-item>
        <el-form-item label="积分消耗" prop="pointsCost"><el-input-number v-model="formData.pointsCost" :min="1" /></el-form-item>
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
import { aiModelApi } from '@/api/modules/ai-model'
import type { AIModelVO } from '@/types/ai-model'

const loading = ref(false)
const list = ref<AIModelVO[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const dialogTitle = ref('新增模型')
const formRef = ref()

const queryForm = reactive({ page: 1, pageSize: 20 })
const formData = reactive({ id: '', code: '', name: '', description: '', provider: 'wanxiang', pointsCost: 1, enabled: true })

const fetchList = async () => {
  loading.value = true
  try {
    const data = await aiModelApi.list(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch { ElMessage.error('获取模型列表失败') }
  finally { loading.value = false }
}

const handleCreate = () => { dialogTitle.value = '新增模型'; Object.assign(formData, { id: '', code: '', name: '', description: '', provider: 'wanxiang', pointsCost: 1, enabled: true }); dialogVisible.value = true }
const handleEdit = (row: AIModelVO) => { dialogTitle.value = '编辑模型'; Object.assign(formData, row); dialogVisible.value = true }
const handleToggle = async (row: AIModelVO) => { try { await aiModelApi.update(row.id, { enabled: !row.enabled }); ElMessage.success(row.enabled ? '已禁用' : '已启用'); fetchList() } catch { ElMessage.error('操作失败') } }
const handleSubmit = async () => { try { if (formData.id) { await aiModelApi.update(formData.id, formData) } else { await aiModelApi.create(formData) }; ElMessage.success('保存成功'); dialogVisible.value = false; fetchList() } catch { ElMessage.error('保存失败') } }

onMounted(() => {
  list.value = [
    { id: '1', code: 'tongyi_sketch', name: '通义素描', description: '通义万相素描模型', provider: 'wanxiang', pointsCost: 1, enabled: true, createdAt: '2024-01-01' },
    { id: '2', code: 'sd_sketch', name: 'SD素描', description: 'Stable Diffusion素描模型', provider: 'stable_diffusion', pointsCost: 2, enabled: true, createdAt: '2024-01-02' },
  ]
  total.value = 2
})
</script>

<style scoped>
.ai-model-list { padding: 0; }
.search-card { margin-bottom: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>