<template>
  <div class="stats-card">
    <div class="icon" :style="{ background: gradient }">
      <slot name="icon" />
    </div>
    <div class="info">
      <div class="value">{{ value }}</div>
      <div class="label">{{ label }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  value: number | string
  label: string
  gradient?: string
}>()
</script>

<style scoped>
.stats-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #fff;
}

.info {
  flex: 1;
}

.value {
  font-size: 28px;
  font-weight: bold;
  color: #333;
}

.label {
  font-size: 14px;
  color: #999;
  margin-top: 4px;
}
</style>