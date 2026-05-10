import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login.vue'),
    meta: { title: '登录' },
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/modules/dashboard/index.vue'),
        meta: { title: '仪表盘' },
      },
      {
        path: 'users',
        name: 'UserList',
        component: () => import('@/views/modules/user/index.vue'),
        meta: { title: '用户管理' },
      },
      {
        path: 'gallery',
        name: 'Gallery',
        component: () => import('@/views/modules/gallery/index.vue'),
        meta: { title: '画廊管理' },
      },
      {
        path: 'stickers',
        name: 'StickerList',
        component: () => import('@/views/modules/sticker/index.vue'),
        meta: { title: '贴纸管理' },
      },
      {
        path: 'templates',
        name: 'TemplateList',
        component: () => import('@/views/modules/template/index.vue'),
        meta: { title: '模板管理' },
      },
      {
        path: 'ai-models',
        name: 'AIModelList',
        component: () => import('@/views/modules/ai-model/index.vue'),
        meta: { title: 'AI模型管理' },
      },
      {
        path: 'points',
        name: 'Points',
        component: () => import('@/views/modules/points/index.vue'),
        meta: { title: '积分管理' },
      },
      {
        path: 'vip',
        name: 'VIP',
        component: () => import('@/views/modules/vip/index.vue'),
        meta: { title: '会员管理' },
      },
      {
        path: 'orders',
        name: 'OrderList',
        component: () => import('@/views/modules/order/index.vue'),
        meta: { title: '订单管理' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('admin_token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router