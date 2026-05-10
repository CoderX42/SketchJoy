<template>
  <div class="order-list">
    <el-card class="search-card">
      <el-form :model="queryForm" inline>
        <el-form-item label="订单类型">
          <el-select v-model="queryForm.type" placeholder="全部" clearable>
            <el-option label="积分订单" value="point" />
            <el-option label="VIP订单" value="vip" />
          </el-select>
        </el-form-item>
        <el-form-item label="订单状态">
          <el-select v-model="queryForm.status" placeholder="全部" clearable>
            <el-option label="待支付" value="pending" />
            <el-option label="已支付" value="paid" />
            <el-option label="已取消" value="cancelled" />
            <el-option label="已退款" value="refunded" />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="queryForm.keyword" placeholder="搜索订单号/用户" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card>
      <el-table v-loading="loading" :data="list" stripe>
        <el-table-column prop="id" label="订单号" width="220" />
        <el-table-column label="用户" width="120">
          <template #default="{ row }">
            <div class="user-cell">
              <el-avatar :src="row.user?.avatarUrl" :size="24" />
              <span>{{ row.user?.nickname || '-' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型">
          <template #default="{ row }">
            <el-tag :type="row.type === 'point' ? 'success' : 'warning'">
              {{ row.type === 'point' ? '积分' : 'VIP' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="amount" label="金额(元)" />
        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="transactionId" label="交易号" />
        <el-table-column prop="createdAt" label="下单时间" width="180" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === 'paid'" link type="danger" @click="handleRefund(row)">退款</el-button>
            <el-button link type="primary" @click="handleView(row)">查看</el-button>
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
import { orderApi } from '@/api/modules/order'
import type { OrderVO } from '@/types/order'

const loading = ref(false)
const list = ref<OrderVO[]>([])
const total = ref(0)

const queryForm = reactive({ page: 1, pageSize: 20, type: '', status: '', keyword: '' })

const getStatusType = (status: string) => ({ pending: 'info', paid: 'success', cancelled: 'warning', refunded: 'danger' }[status] || 'info')
const getStatusText = (status: string) => ({ pending: '待支付', paid: '已支付', cancelled: '已取消', refunded: '已退款' }[status] || status)

const fetchList = async () => {
  loading.value = true
  try {
    const data = await orderApi.list(queryForm)
    list.value = data.list
    total.value = data.pagination.total
  } catch { ElMessage.error('获取订单列表失败') }
  finally { loading.value = false }
}

const handleSearch = () => { queryForm.page = 1; fetchList() }
const handleReset = () => { queryForm.type = ''; queryForm.status = ''; queryForm.keyword = ''; handleSearch() }
const handleView = (row: OrderVO) => ElMessage.info('查看订单: ' + row.id)
const handleRefund = async (row: OrderVO) => {
  try {
    await ElMessageBox.confirm('确认退款该订单？', '提示')
    await orderApi.refund(row.id)
    ElMessage.success('退款成功')
    fetchList()
  } catch { /* cancelled */ }
}

onMounted(() => {
  list.value = [
    { id: '1', userId: '1', user: { id: '1', nickname: '张三', avatarUrl: '' }, type: 'point', packageId: '', status: 'paid', amount: 10, paidAt: '2024-01-01', transactionId: 'TX001', createdAt: '2024-01-01 10:00:00' },
    { id: '2', userId: '2', user: { id: '2', nickname: '李四', avatarUrl: '' }, type: 'vip', packageId: '', status: 'pending', amount: 19, paidAt: '', transactionId: '', createdAt: '2024-01-02 11:00:00' },
  ]
  total.value = 2
})
</script>

<style scoped>
.order-list { padding: 0; }
.search-card { margin-bottom: 16px; }
.user-cell { display: flex; align-items: center; gap: 8px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>