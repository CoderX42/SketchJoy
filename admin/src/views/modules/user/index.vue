<template>
  <div class="user-list">
    <!-- 搜索 -->
    <el-card class="search-card">
      <el-form :model="queryForm" inline>
        <el-form-item label="用户名">
          <el-input v-model="queryForm.keyword" placeholder="搜索用户名" clearable />
        </el-form-item>
        <el-form-item label="会员等级">
          <el-select v-model="queryForm.vipLevel" placeholder="全部" clearable>
            <el-option label="普通用户" value="none" />
            <el-option label="月卡" value="monthly" />
            <el-option label="季卡" value="quarterly" />
            <el-option label="年卡" value="yearly" />
          </el-select>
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
          <span>用户列表</span>
          <el-button type="primary" @click="handleExport">
            <el-icon><Download /></el-icon> 导出
          </el-button>
        </div>
      </template>

      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column prop="id" label="用户ID" width="220" />
        <el-table-column prop="nickname" label="昵称" />
        <el-table-column prop="avatarUrl" label="头像" width="80">
          <template #default="{ row }">
            <el-avatar :src="row.avatarUrl" :size="40" />
          </template>
        </el-table-column>
        <el-table-column prop="points" label="积分余额" width="120">
          <template #default="{ row }">
            <span class="points">{{ row.points }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="vipLevel" label="会员等级" width="100">
          <template #default="{ row }">
            <el-tag :type="getVipType(row.vipLevel)">
              {{ getVipName(row.vipLevel) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalInvites" label="邀请数" width="80" />
        <el-table-column prop="createdAt" label="注册时间" width="180" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="queryForm.page"
          v-model:page-size="queryForm.pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next"
          @change="fetchList"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import { userApi } from '@/api/modules/user'
import type { UserVO } from '@/types/user'

const loading = ref(false)
const list = ref<UserVO[]>([])
const total = ref(0)

const queryForm = reactive({
  page: 1,
  pageSize: 20,
  keyword: '',
  vipLevel: '',
})

const getVipType = (level: string) => {
  const map: Record<string, string> = {
    none: 'info',
    monthly: 'success',
    quarterly: 'warning',
    yearly: 'danger',
  }
  return map[level] || 'info'
}

const getVipName = (level: string) => {
  const map: Record<string, string> = {
    none: '普通',
    monthly: '月卡',
    quarterly: '季卡',
    yearly: '年卡',
  }
  return map[level] || level
}

const fetchList = async () => {
  loading.value = true
  try {
    const data = await userApi.list(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch {
    ElMessage.error('获取用户列表失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  queryForm.page = 1
  fetchList()
}

const handleReset = () => {
  queryForm.keyword = ''
  queryForm.vipLevel = ''
  handleSearch()
}

const handleView = (row: UserVO) => {
  ElMessage.info('查看用户: ' + row.id)
}

const handleExport = () => {
  ElMessage.info('导出功能')
}

onMounted(() => {
  list.value = [
    { id: '1', openid: '', nickname: '张三', avatarUrl: '', points: 100, vipLevel: 'monthly', role: 'user', totalInvites: 5, createdAt: '2024-01-01' },
    { id: '2', openid: '', nickname: '李四', avatarUrl: '', points: 50, vipLevel: 'none', role: 'user', totalInvites: 2, createdAt: '2024-01-02' },
  ]
  total.value = 2
})
</script>

<style scoped>
.user-list {
  padding: 0;
}

.search-card {
  margin-bottom: 16px;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.points {
  color: #4A90E2;
  font-weight: bold;
}

.pagination {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>