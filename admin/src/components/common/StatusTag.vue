<template>
  <div class="status-tag">
    <el-tag :type="type" :size="size">{{ text }}</el-tag>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  text: string
  type?: 'success' | 'warning' | 'danger' | 'info'
  size?: 'large' | 'default' | 'small'
}>()
</script>