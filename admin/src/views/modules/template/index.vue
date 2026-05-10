<template>
  <div class="template-list">
    <el-card class="search-card">
      <el-form :model="queryForm" inline>
        <el-form-item label="品牌">
          <el-select v-model="queryForm.brand" placeholder="全部品牌" clearable>
            <el-option label="霸王茶姬" value="bawang" />
            <el-option label="喜茶" value="xicha" />
            <el-option label="茶颜悦色" value="chayan" />
            <el-option label="茉莉奶白" value="molnai" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleCreate">
            <el-icon><Plus /></el-icon> 新增模板
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column prop="id" label="ID" width="220" />
        <el-table-column label="Logo" width="80">
          <template #default="{ row }">
            <el-image :src="row.logoUrl" fit="cover" style="width: 40px; height: 40px" />
          </template>
        </el-table-column>
        <el-table-column label="背景" width="100">
          <template #default="{ row }">
            <el-image :src="row.backgroundUrl" fit="cover" style="width: 60px; height: 60px" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称" />
        <el-table-column prop="code" label="编码" />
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
      <el-form ref="formRef" :model="formData" label-width="80px">
        <el-form-item label="名称" prop="name"><el-input v-model="formData.name" /></el-form-item>
        <el-form-item label="编码" prop="code"><el-input v-model="formData.code" /></el-form-item>
        <el-form-item label="Logo URL" prop="logoUrl"><el-input v-model="formData.logoUrl" /></el-form-item>
        <el-form-item label="背景URL" prop="backgroundUrl"><el-input v-model="formData.backgroundUrl" /></el-form-item>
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
import { templateApi } from '@/api/modules/template'
import type { TemplateVO } from '@/types/template'

const loading = ref(false)
const list = ref<TemplateVO[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const dialogTitle = ref('新增模板')
const formRef = ref()

const queryForm = reactive({ page: 1, pageSize: 20, brand: '' })
const formData = reactive({ id: '', name: '', code: '', logoUrl: '', backgroundUrl: '', sort: 0, enabled: true })

const fetchList = async () => {
  loading.value = true
  try {
    const data = await templateApi.list(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch { ElMessage.error('获取模板列表失败') }
  finally { loading.value = false }
}

const handleCreate = () => { dialogTitle.value = '新增模板'; Object.assign(formData, { id: '', name: '', code: '', logoUrl: '', backgroundUrl: '', sort: 0, enabled: true }); dialogVisible.value = true }
const handleEdit = (row: TemplateVO) => { dialogTitle.value = '编辑模板'; Object.assign(formData, row); dialogVisible.value = true }
const handleDelete = async (row: TemplateVO) => { try { await templateApi.delete(row.id); ElMessage.success('删除成功'); fetchList() } catch { ElMessage.error('删除失败') } }
const handleSubmit = async () => { try { if (formData.id) { await templateApi.update(formData.id, formData) } else { await templateApi.create(formData) }; ElMessage.success('保存成功'); dialogVisible.value = false; fetchList() } catch { ElMessage.error('保存失败') } }

onMounted(() => {
  list.value = [
    { id: '1', name: '霸王茶姬', code: 'bawang', logoUrl: 'https://picsum.photos/40/40', backgroundUrl: 'https://picsum.photos/60/60', sort: 1, enabled: true, createdAt: '2024-01-01' },
  ]
  total.value = 1
})
</script>

<style scoped>
.template-list { padding: 0; }
.search-card { margin-bottom: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>