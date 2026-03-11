<template>
  <el-card shadow="hover" class="stat-card">
    <div class="label">{{ metric.label }}</div>
    <div class="value">{{ metric.value }}</div>
    <el-tag size="small" :type="tagType">{{ metric.trend }}</el-tag>
  </el-card>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import type { StatMetric } from '@/types';
const props = defineProps<{ metric: StatMetric }>();
const tagType = computed(() => props.metric.status === 'danger' ? 'danger' : props.metric.status === 'warning' ? 'warning' : 'success');
</script>
<style scoped>.stat-card{min-height:120px}.label{color:#64748b}.value{font-size:28px;font-weight:700;margin:12px 0}</style>
