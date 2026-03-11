<template>
  <el-scrollbar height="280px" class="log-panel">
    <div v-for="(log, i) in logs" :key="i" class="line">
      <span class="time">[{{ log.time }}]</span>
      <el-tag size="small" :type="log.level==='WARN'?'warning':log.level==='SUCCESS'?'success':'info'">{{ log.level }}</el-tag>
      <span>{{ log.message }}</span>
    </div>
  </el-scrollbar>
</template>
<script setup lang="ts">
import type { TrainingLog } from '@/types';
defineProps<{ logs: TrainingLog[] }>();
</script>
<style scoped>.line{display:flex;gap:8px;align-items:center;padding:4px 0;font-size:12px}.time{color:#94a3b8}</style>
