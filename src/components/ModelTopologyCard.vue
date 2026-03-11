<template>
  <el-card>
    <template #header>{{ title }}</template>
    <div class="nodes">
      <el-tag v-for="(n,i) in nodes" :key="i" type="info">{{ n }}</el-tag>
    </div>
  </el-card>
</template>
<script setup lang="ts">defineProps<{ title: string; nodes: string[] }>();</script>
<style scoped>.nodes{display:flex;flex-wrap:wrap;gap:8px}</style>
