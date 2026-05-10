<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stats-row">
      <el-col :span="6">
        <div class="stats-card">
          <div class="stats-icon users">
            <el-icon><User /></el-icon>
          </div>
          <div class="stats-info">
            <div class="stats-value">{{ stats.totalUsers }}</div>
            <div class="stats-label">用户总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stats-card">
          <div class="stats-icon posts">
            <el-icon><Picture /></el-icon>
          </div>
          <div class="stats-info">
            <div class="stats-value">{{ stats.totalPosts }}</div>
            <div class="stats-label">作品总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stats-card">
          <div class="stats-icon orders">
            <el-icon><Document /></el-icon>
          </div>
          <div class="stats-info">
            <div class="stats-value">{{ stats.totalOrders }}</div>
            <div class="stats-label">订单总数</div>
          </div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stats-card">
          <div class="stats-icon points">
            <el-icon><Coin /></el-icon>
          </div>
          <div class="stats-info">
            <div class="stats-value">{{ stats.totalPoints }}</div>
            <div class="stats-label">积分消耗</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 待审核提示 -->
    <el-card v-if="stats.pendingPosts > 0" class="alert-card">
      <div class="alert-content">
        <el-icon class="alert-icon"><Warning /></el-icon>
        <span>当前有 <strong>{{ stats.pendingPosts }}</strong> 个作品待审核</span>
        <el-button type="primary" size="small" @click="$router.push('/gallery?status=pending')">
          去审核
        </el-button>
      </div>
    </el-card>

    <!-- 图表 -->
    <el-row :gutter="16" class="chart-row">
      <el-col :span="16">
        <el-card>
          <template #header>
            <span>日新增趋势</span>
          </template>
          <div ref="chartRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header>
            <span>热门作品 TOP 5</span>
          </template>
          <div class="hot-list">
            <div v-for="(item, index) in hotPosts" :key="index" class="hot-item">
              <span class="hot-rank" :class="{ top: index < 3 }">{{ index + 1 }}</span>
              <el-image :src="item.coverImageUrl" class="hot-cover" fit="cover" />
              <div class="hot-info">
                <div class="hot-title">{{ item.title }}</div>
                <div class="hot-likes">{{ item.likeCount }} 赞</div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import * as echarts from 'echarts'
import { User, Picture, Document, Coin, Warning } from '@element-plus/icons-vue'

const chartRef = ref()
const stats = reactive({
  totalUsers: 0,
  totalPosts: 0,
  totalOrders: 0,
  totalPoints: 0,
  pendingPosts: 0,
})

const hotPosts = ref([
  { title: '示例作品1', coverImageUrl: 'https://picsum.photos/60/60', likeCount: 1234 },
  { title: '示例作品2', coverImageUrl: 'https://picsum.photos/60/60', likeCount: 987 },
  { title: '示例作品3', coverImageUrl: 'https://picsum.photos/60/60', likeCount: 654 },
  { title: '示例作品4', coverImageUrl: 'https://picsum.photos/60/60', likeCount: 321 },
  { title: '示例作品5', coverImageUrl: 'https://picsum.photos/60/60', likeCount: 210 },
])

onMounted(() => {
  stats.totalUsers = 1234
  stats.totalPosts = 5678
  stats.totalOrders = 890
  stats.totalPoints = 12345
  stats.pendingPosts = 12

  const chart = echarts.init(chartRef.value)
  chart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['用户', '作品'] },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    },
    yAxis: [{ type: 'value' }, { type: 'value' }],
    series: [
      { name: '用户', type: 'line', data: [120, 132, 101, 134, 90, 230, 210] },
      { name: '作品', type: 'line', data: [320, 282, 391, 434, 290, 430, 310] },
    ],
  })
})
</script>

<style scoped>
.dashboard {
  padding: 0;
}

.stats-row {
  margin-bottom: 16px;
}

.stats-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.stats-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #fff;
}

.stats-icon.users { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.stats-icon.posts { background: linear-gradient(135deg, #4A90E2 0%, #357ABD 100%); }
.stats-icon.orders { background: linear-gradient(135deg, #FF6B6B 0%, #E05555 100%); }
.stats-icon.points { background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%); }

.stats-value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.stats-label {
  font-size: 14px;
  color: #999;
}

.alert-card {
  margin-bottom: 16px;
  border: 1px solid #FFD700;
  background: #FFFBF0;
}

.alert-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.alert-icon {
  color: #FFD700;
  font-size: 20px;
}

.chart-row {
  margin-bottom: 16px;
}

.chart-container {
  height: 300px;
}

.hot-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hot-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hot-rank {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #eee;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.hot-rank.top {
  background: #FF6B6B;
  color: #fff;
}

.hot-cover {
  width: 48px;
  height: 48px;
  border-radius: 8px;
}

.hot-title {
  font-size: 14px;
  color: #333;
}

.hot-likes {
  font-size: 12px;
  color: #999;
}
</style>