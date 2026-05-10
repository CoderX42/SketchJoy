<template>
  <div class="gallery-management">
    <!-- 搜索 -->
    <el-card class="search-card">
      <el-form :model="queryForm" inline>
        <el-form-item label="作品状态">
          <el-select v-model="queryForm.status" placeholder="全部" clearable>
            <el-option label="待审核" value="pending" />
            <el-option label="已通过" value="approved" />
            <el-option label="已拒绝" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item label="热门标签">
          <el-select v-model="queryForm.isHot" placeholder="全部" clearable>
            <el-option label="热门" :value="true" />
            <el-option label="非热门" :value="false" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="queryForm.keyword" placeholder="搜索标题/描述" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 表格 -->
    <el-card>
      <template #header>
        <div class="table-header">
          <span>画廊作品管理</span>
          <el-button type="primary" @click="handleExport">
            <el-icon><Download /></el-icon> 导出
          </el-button>
        </div>
      </template>

      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column prop="id" label="作品ID" width="220" />
        <el-table-column label="封面" width="100">
          <template #default="{ row }">
            <el-image :src="row.coverImageUrl" fit="cover" style="width: 60px; height: 60px" :preview-src-list="[row.coverImageUrl]" />
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" />
        <el-table-column label="作者" width="120">
          <template #default="{ row }">
            <div class="user-cell">
              <el-avatar :src="row.user?.avatarUrl" :size="24" />
              <span>{{ row.user?.nickname || '-' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="likeCount" label="点赞" width="80" sortable />
        <el-table-column prop="viewCount" label="浏览" width="80" sortable />
        <el-table-column prop="commentCount" label="评论" width="80" sortable />
        <el-table-column label="热门" width="80">
          <template #default="{ row }">
            <el-tag :type="row.isHot ? 'danger' : 'info'">{{ row.isHot ? '是' : '否' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="发布时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
            <el-button v-if="row.status === 'pending'" link type="success" @click="handleApprove(row)">通过</el-button>
            <el-button v-if="row.status === 'pending'" link type="danger" @click="handleReject(row)">拒绝</el-button>
            <el-button link :type="row.isHot ? 'warning' : 'success'" @click="handleToggleHot(row)">
              {{ row.isHot ? '取消热门' : '设为热门' }}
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
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import { galleryApi } from '@/api/modules/gallery'
import type { GalleryPostVO } from '@/types/gallery'

const loading = ref(false)
const list = ref<GalleryPostVO[]>([])
const total = ref(0)

const queryForm = reactive({
  page: 1,
  pageSize: 20,
  status: '',
  isHot: undefined,
  keyword: '',
})

const getStatusType = (status: string) => {
  const map: Record<string, string> = { pending: 'warning', approved: 'success', rejected: 'danger' }
  return map[status] || 'info'
}

const getStatusText = (status: string) => {
  const map: Record<string, string> = { pending: '待审核', approved: '已通过', rejected: '已拒绝' }
  return map[status] || status
}

const fetchList = async () => {
  loading.value = true
  try {
    const data = await galleryApi.list(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch {
    ElMessage.error('获取作品列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => { queryForm.page = 1; fetchList() }
const handleReset = () => { queryForm.status = ''; queryForm.isHot = undefined; queryForm.keyword = ''; handleSearch() }
const handleView = (row: GalleryPostVO) => ElMessage.info('查看作品: ' + row.id)
const handleApprove = async (row: GalleryPostVO) => {
  try { await ElMessageBox.confirm('确认通过该作品？', '提示'); await galleryApi.approve(row.id); ElMessage.success('已通过'); fetchList() }
  catch { /* cancelled */ }
}
const handleReject = async (row: GalleryPostVO) => {
  try { await ElMessageBox.confirm('确认拒绝该作品？', '提示'); await galleryApi.reject(row.id); ElMessage.success('已拒绝'); fetchList() }
  catch { /* cancelled */ }
}
const handleToggleHot = async (row: GalleryPostVO) => {
  try { await galleryApi.toggleHot(row.id); ElMessage.success(row.isHot ? '已取消热门' : '已设为热门'); fetchList() }
  catch { ElMessage.error('操作失败') }
}
const handleExport = () => ElMessage.info('导出功能')

onMounted(() => {
  list.value = [
    { id: '1', userId: '1', user: { id: '1', nickname: '张三', avatarUrl: '' }, cupStickerId: '', title: '示例作品1', description: '', tags: [], coverImageUrl: 'https://picsum.photos/60/60', likeCount: 123, viewCount: 456, commentCount: 10, isHot: true, status: 'pending', createdAt: '2024-01-01', publishedAt: '' },
  ]
  total.value = 1
})
</script>

<style scoped>
.gallery-management { padding: 0; }
.search-card { margin-bottom: 16px; }
.table-header { display: flex; justify-content: space-between; align-items: center; }
.user-cell { display: flex; align-items: center; gap: 8px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>